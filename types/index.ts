// Shopify Types
export interface ShopifyStore {
  id: string;
  shop: string;
  accessToken: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  vendor: string;
  productType: string;
  price: string;
  imageUrl?: string;
  tags: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

// Analytics Types
export interface ProductAnalytics {
  productId: string;
  views: number;
  addToCarts: number;
  purchases: number;
  revenue: number;
  period: string;
}

export interface ProductMetrics {
  productId: string;
  productTitle: string;
  price: string;
  imageUrl?: string;
  views: number;
  addToCarts: number;
  purchases: number;
  viewToPurchaseRatio: number;
  cartAbandonmentRate: number;
  isUnderperformer: boolean;
}

// AI Types
export interface AIInsight {
  productId: string;
  insight: string;
  actions: string[];
  confidence: number;
  generatedAt: Date;
}

export interface AIPromptInput {
  productName: string;
  price: string;
  views: number;
  addToCarts: number;
  purchases: number;
  viewToPurchaseRatio: number;
  category?: string;
}

export interface AIPromptOutput {
  insight: string;
  actions: string[];
}

// Database Types
export interface Database {
  stores: {
    id: string;
    shop: string;
    access_token: string;
    created_at: string;
    updated_at: string;
  };
  products: {
    id: string;
    store_id: string;
    shopify_product_id: string;
    title: string;
    price: string;
    image_url?: string;
    category?: string;
    created_at: string;
    updated_at: string;
  };
  analytics: {
    id: string;
    product_id: string;
    views: number;
    add_to_carts: number;
    purchases: number;
    revenue: number;
    period_start: string;
    period_end: string;
    created_at: string;
  };
  ai_insights: {
    id: string;
    product_id: string;
    insight: string;
    actions: string[];
    confidence: number;
    created_at: string;
  };
  saved_actions: {
    id: string;
    product_id: string;
    action: string;
    status: "pending" | "applied" | "dismissed";
    created_at: string;
    updated_at: string;
  };
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface UnderperformerResponse {
  products: ProductMetrics[];
  insights: Record<string, AIInsight>;
  totalCount: number;
}
