import { ProductMetrics } from '@/types';

export interface UnderperformerThresholds {
  minViews: number;
  maxPurchases: number;
  minViewToPurchaseRatio: number;
}

// Default thresholds - can be made configurable later
const DEFAULT_THRESHOLDS: UnderperformerThresholds = {
  minViews: 50,
  maxPurchases: 5,
  minViewToPurchaseRatio: 10, // If ratio is 10+, it's underperforming
};

/**
 * Calculate view-to-purchase ratio
 */
export function calculateViewToPurchaseRatio(views: number, purchases: number): number {
  if (purchases === 0) return views > 0 ? Infinity : 0;
  return views / purchases;
}

/**
 * Calculate cart abandonment rate
 */
export function calculateCartAbandonmentRate(addToCarts: number, purchases: number): number {
  if (addToCarts === 0) return 0;
  return ((addToCarts - purchases) / addToCarts) * 100;
}

/**
 * Calculate metrics for a product
 */
export function calculateProductMetrics(
  product: {
    id: string;
    title: string;
    price: number;
    image_url?: string;
  },
  analytics: {
    views: number;
    add_to_carts: number;
    purchases: number;
  }
): ProductMetrics {
  const viewToPurchaseRatio = calculateViewToPurchaseRatio(analytics.views, analytics.purchases);
  const cartAbandonmentRate = calculateCartAbandonmentRate(analytics.add_to_carts, analytics.purchases);

  return {
    productId: product.id,
    productTitle: product.title,
    price: `$${product.price.toFixed(2)}`,
    imageUrl: product.image_url,
    views: analytics.views,
    addToCarts: analytics.add_to_carts,
    purchases: analytics.purchases,
    viewToPurchaseRatio,
    cartAbandonmentRate,
    isUnderperformer: false, // Will be set by detection function
  };
}

/**
 * Detect underperforming products based on thresholds
 */
export function detectUnderperformers(
  metrics: ProductMetrics[],
  thresholds: UnderperformerThresholds = DEFAULT_THRESHOLDS
): ProductMetrics[] {
  return metrics
    .map(metric => ({
      ...metric,
      isUnderperformer:
        metric.views >= thresholds.minViews &&
        metric.purchases <= thresholds.maxPurchases &&
        metric.viewToPurchaseRatio >= thresholds.minViewToPurchaseRatio,
    }))
    .filter(metric => metric.isUnderperformer)
    .sort((a, b) => b.viewToPurchaseRatio - a.viewToPurchaseRatio); // Sort by worst performers first
}

/**
 * Get summary statistics
 */
export function getSummaryStats(metrics: ProductMetrics[]) {
  const totalProducts = metrics.length;
  const underperformers = metrics.filter(m => m.isUnderperformer).length;
  const totalViews = metrics.reduce((sum, m) => sum + m.views, 0);
  const totalPurchases = metrics.reduce((sum, m) => sum + m.purchases, 0);
  const avgViewToPurchaseRatio = totalPurchases > 0 ? totalViews / totalPurchases : 0;

  return {
    totalProducts,
    underperformers,
    totalViews,
    totalPurchases,
    avgViewToPurchaseRatio,
  };
}
