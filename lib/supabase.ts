import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Helper functions for database operations

export async function getStoreByShop(shop: string) {
  const { data, error } = await supabase
    .from('stores')
    .select('*')
    .eq('shop', shop)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
  return data;
}

export async function createStore(shop: string, accessToken: string) {
  const { data, error } = await supabase
    .from('stores')
    .insert({ shop, access_token: accessToken })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateStore(shop: string, accessToken: string) {
  const { data, error } = await supabase
    .from('stores')
    .update({ access_token: accessToken, updated_at: new Date().toISOString() })
    .eq('shop', shop)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function upsertProducts(storeId: string, products: any[]) {
  const productsData = products.map(p => ({
    store_id: storeId,
    shopify_product_id: p.id,
    title: p.title,
    price: parseFloat(p.variants?.[0]?.price || '0'),
    image_url: p.image?.src,
    category: p.product_type,
    updated_at: new Date().toISOString(),
  }));

  const { data, error } = await supabase
    .from('products')
    .upsert(productsData, { onConflict: 'store_id,shopify_product_id' })
    .select();
  
  if (error) throw error;
  return data;
}

export async function upsertAnalytics(productId: string, analytics: {
  views: number;
  addToCarts: number;
  purchases: number;
  revenue: number;
  periodStart: string;
  periodEnd: string;
}) {
  const { data, error } = await supabase
    .from('analytics')
    .insert({
      product_id: productId,
      views: analytics.views,
      add_to_carts: analytics.addToCarts,
      purchases: analytics.purchases,
      revenue: analytics.revenue,
      period_start: analytics.periodStart,
      period_end: analytics.periodEnd,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getProductsWithAnalytics(storeId: string) {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      analytics (
        views,
        add_to_carts,
        purchases,
        revenue,
        period_start,
        period_end
      )
    `)
    .eq('store_id', storeId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function saveAIInsight(productId: string, insight: string, actions: string[], confidence: number) {
  const { data, error } = await supabase
    .from('ai_insights')
    .insert({
      product_id: productId,
      insight,
      actions,
      confidence,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getAIInsights(productIds: string[]) {
  const { data, error } = await supabase
    .from('ai_insights')
    .select('*')
    .in('product_id', productIds)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function saveAction(productId: string, action: string) {
  const { data, error } = await supabase
    .from('saved_actions')
    .insert({
      product_id: productId,
      action,
      status: 'pending',
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}
