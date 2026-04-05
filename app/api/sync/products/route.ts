import { NextRequest, NextResponse } from 'next/server';
import { getStoreByShop, upsertProducts, upsertAnalytics } from '@/lib/supabase';
import { fetchProducts, fetchOrders, calculateAnalyticsFromOrders } from '@/lib/shopify';
import { ApiResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    // Get shop from cookie or request body
    const cookies = request.cookies;
    let shop = cookies.get('connected_shop')?.value;
    
    if (!shop) {
      const body = await request.json();
      shop = body.shop;
    }

    if (!shop) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'No shop specified' },
        { status: 400 }
      );
    }

    // Get store from database
    const store = await getStoreByShop(shop);
    if (!store) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Store not found. Please connect your store first.' },
        { status: 404 }
      );
    }

    // Fetch products from Shopify
    console.log(`Fetching products for shop: ${shop}`);
    const products = await fetchProducts(shop, store.access_token);
    console.log(`Fetched ${products.length} products`);

    // Fetch orders from Shopify (last 30 days)
    console.log('Fetching orders...');
    const orders = await fetchOrders(shop, store.access_token);
    console.log(`Fetched ${orders.length} orders`);

    // Calculate analytics from orders
    const analyticsData = calculateAnalyticsFromOrders(products, orders);

    // Upsert products to database
    const upsertedProducts = await upsertProducts(store.id, products);
    console.log(`Upserted ${upsertedProducts.length} products to database`);

    // Upsert analytics for each product
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    for (const product of upsertedProducts) {
      const analytics = analyticsData.find(
        a => a.productId === product.shopify_product_id
      );

      if (analytics) {
        await upsertAnalytics(product.id, {
          views: analytics.views,
          addToCarts: analytics.addToCarts,
          purchases: analytics.purchases,
          revenue: analytics.revenue,
          periodStart: thirtyDaysAgo.toISOString(),
          periodEnd: now.toISOString(),
        });
      }
    }

    return NextResponse.json<ApiResponse<{ productsCount: number; ordersCount: number }>>(
      {
        success: true,
        data: {
          productsCount: products.length,
          ordersCount: orders.length,
        },
        message: `Successfully synced ${products.length} products and ${orders.length} orders`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json<ApiResponse<null>>(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to sync products',
      },
      { status: 500 }
    );
  }
}
