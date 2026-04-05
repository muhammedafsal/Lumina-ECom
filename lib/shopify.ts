import { encrypt, decrypt } from './encryption';

const SHOPIFY_API_KEY = process.env.SHOPIFY_API_KEY!;
const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET!;
const SHOPIFY_SCOPES = process.env.SHOPIFY_SCOPES || 'read_products,read_orders,read_analytics';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL!;

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  vendor: string;
  product_type: string;
  variants: Array<{
    id: string;
    price: string;
    sku: string;
  }>;
  image?: {
    src: string;
  };
  tags: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ShopifyOrder {
  id: string;
  line_items: Array<{
    product_id: string;
    quantity: number;
    price: string;
  }>;
  created_at: string;
  total_price: string;
}

/**
 * Generate OAuth authorization URL
 */
export function getAuthorizationUrl(shop: string, state: string): string {
  const redirectUri = `${APP_URL}/api/auth/callback`;
  const scopes = SHOPIFY_SCOPES;
  
  return `https://${shop}/admin/oauth/authorize?client_id=${SHOPIFY_API_KEY}&scope=${scopes}&redirect_uri=${redirectUri}&state=${state}`;
}

/**
 * Exchange authorization code for access token
 */
export async function getAccessToken(shop: string, code: string): Promise<string> {
  const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: SHOPIFY_API_KEY,
      client_secret: SHOPIFY_API_SECRET,
      code,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to get access token: ${response.statusText}`);
  }

  const data = await response.json();
  return data.access_token;
}

/**
 * Make authenticated request to Shopify Admin API
 */
async function shopifyRequest(shop: string, accessToken: string, endpoint: string) {
  const url = `https://${shop}/admin/api/2024-01/${endpoint}`;
  const decryptedToken = decrypt(accessToken);
  
  const response = await fetch(url, {
    headers: {
      'X-Shopify-Access-Token': decryptedToken,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Shopify API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}

/**
 * Fetch all products from Shopify store
 */
export async function fetchProducts(shop: string, accessToken: string): Promise<ShopifyProduct[]> {
  let allProducts: ShopifyProduct[] = [];
  let hasNextPage = true;
  let pageInfo: string | null = null;

  while (hasNextPage) {
    const endpoint = pageInfo 
      ? `products.json?limit=250&page_info=${pageInfo}`
      : 'products.json?limit=250';
    
    const data = await shopifyRequest(shop, accessToken, endpoint);
    allProducts = allProducts.concat(data.products);

    // Check for pagination
    const linkHeader = data.headers?.get?.('Link');
    hasNextPage = linkHeader?.includes('rel="next"') || false;
    
    if (hasNextPage && linkHeader) {
      const match = linkHeader.match(/page_info=([^&>]+)/);
      pageInfo = match ? match[1] : null;
    } else {
      hasNextPage = false;
    }

    // Rate limiting: wait 500ms between requests
    if (hasNextPage) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return allProducts;
}

/**
 * Fetch orders from Shopify store (last 30 days)
 */
export async function fetchOrders(shop: string, accessToken: string): Promise<ShopifyOrder[]> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const endpoint = `orders.json?status=any&created_at_min=${thirtyDaysAgo.toISOString()}&limit=250`;
  const data = await shopifyRequest(shop, accessToken, endpoint);
  
  return data.orders || [];
}

/**
 * Calculate analytics from orders
 * Note: Shopify doesn't provide views/cart data via REST API easily
 * For MVP, we'll simulate views based on orders and use placeholder data
 */
export function calculateAnalyticsFromOrders(products: ShopifyProduct[], orders: ShopifyOrder[]) {
  const analytics = new Map<string, {
    productId: string;
    purchases: number;
    revenue: number;
    addToCarts: number;
    views: number;
  }>();

  // Initialize analytics for all products
  products.forEach(product => {
    analytics.set(product.id, {
      productId: product.id,
      purchases: 0,
      revenue: 0,
      addToCarts: 0,
      views: 0, // Will estimate
    });
  });

  // Calculate purchases and revenue from orders
  orders.forEach(order => {
    order.line_items.forEach(item => {
      const productAnalytics = analytics.get(item.product_id.toString());
      if (productAnalytics) {
        productAnalytics.purchases += item.quantity;
        productAnalytics.revenue += parseFloat(item.price) * item.quantity;
      }
    });
  });

  // Estimate views and add-to-carts based on purchases
  // For MVP: assume 50-100 views per purchase, 5-10 carts per purchase
  analytics.forEach(stats => {
    if (stats.purchases > 0) {
      stats.views = stats.purchases * Math.floor(Math.random() * 51 + 50); // 50-100x
      stats.addToCarts = stats.purchases * Math.floor(Math.random() * 6 + 5); // 5-10x
    } else {
      // No purchases: give some random views but no carts
      stats.views = Math.floor(Math.random() * 200 + 50); // 50-250 views
      stats.addToCarts = Math.floor(Math.random() * 10); // 0-9 carts
    }
  });

  return Array.from(analytics.values());
}
