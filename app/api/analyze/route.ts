import { NextRequest, NextResponse } from 'next/server';
import { getStoreByShop, getProductsWithAnalytics, saveAIInsight } from '@/lib/supabase';
import { calculateProductMetrics, detectUnderperformers } from '@/lib/analytics';
import { generateInsightsBatch } from '@/lib/openai';
import { ApiResponse, UnderperformerResponse, ProductMetrics, AIInsight } from '@/types';

export async function GET(request: NextRequest) {
  try {
    // Get shop from cookie
    const shop = request.cookies.get('connected_shop')?.value;

    if (!shop) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'No shop connected' },
        { status: 400 }
      );
    }

    // Get store from database
    const store = await getStoreByShop(shop);
    if (!store) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Store not found' },
        { status: 404 }
      );
    }

    // Get products with analytics
    const products = await getProductsWithAnalytics(store.id);

    if (!products || products.length === 0) {
      return NextResponse.json<ApiResponse<UnderperformerResponse>>(
        {
          success: true,
          data: {
            products: [],
            insights: {},
            totalCount: 0,
          },
          message: 'No products found. Please sync your products first.',
        },
        { status: 200 }
      );
    }

    // Calculate metrics for all products
    const allMetrics: ProductMetrics[] = products.map(product => {
      // Get latest analytics
      const latestAnalytics = product.analytics?.[0] || {
        views: 0,
        add_to_carts: 0,
        purchases: 0,
      };

      return calculateProductMetrics(
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image_url: product.image_url,
        },
        {
          views: latestAnalytics.views,
          add_to_carts: latestAnalytics.add_to_carts,
          purchases: latestAnalytics.purchases,
        }
      );
    });

    // Detect underperformers
    const underperformers = detectUnderperformers(allMetrics);

    console.log(`Found ${underperformers.length} underperforming products`);

    // Generate AI insights for underperformers
    const aiInputs = underperformers.map(metric => ({
      productName: metric.productTitle,
      price: metric.price,
      views: metric.views,
      addToCarts: metric.addToCarts,
      purchases: metric.purchases,
      viewToPurchaseRatio: metric.viewToPurchaseRatio,
      category: products.find(p => p.id === metric.productId)?.category,
    }));

    const aiOutputs = await generateInsightsBatch(aiInputs);

    // Save insights to database and create insights map
    const insights: Record<string, AIInsight> = {};
    
    for (let i = 0; i < underperformers.length; i++) {
      const product = underperformers[i];
      const aiOutput = aiOutputs[i];

      // Save to database
      const savedInsight = await saveAIInsight(
        product.productId,
        aiOutput.insight,
        aiOutput.actions,
        0.85 // Confidence score
      );

      insights[product.productId] = {
        productId: product.productId,
        insight: aiOutput.insight,
        actions: aiOutput.actions,
        confidence: 0.85,
        generatedAt: new Date(savedInsight.created_at),
      };
    }

    return NextResponse.json<ApiResponse<UnderperformerResponse>>(
      {
        success: true,
        data: {
          products: underperformers,
          insights,
          totalCount: underperformers.length,
        },
        message: `Found ${underperformers.length} products that could sell better`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json<ApiResponse<null>>(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to analyze products',
      },
      { status: 500 }
    );
  }
}
