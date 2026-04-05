import { NextRequest, NextResponse } from 'next/server';
import { getAccessToken } from '@/lib/shopify';
import { encrypt } from '@/lib/encryption';
import { getStoreByShop, createStore, updateStore } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  // Get stored state and shop from cookies
  const cookies = request.cookies;
  const storedState = cookies.get('shopify_oauth_state')?.value;
  const shop = cookies.get('shopify_shop')?.value;

  // Validate CSRF token
  if (!state || !storedState || state !== storedState) {
    return NextResponse.json(
      { error: 'Invalid state parameter' },
      { status: 400 }
    );
  }

  if (!code || !shop) {
    return NextResponse.json(
      { error: 'Missing required parameters' },
      { status: 400 }
    );
  }

  try {
    // Exchange code for access token
    const accessToken = await getAccessToken(shop, code);
    
    // Encrypt token before storing
    const encryptedToken = encrypt(accessToken);

    // Check if store exists, create or update
    const existingStore = await getStoreByShop(shop);
    
    if (existingStore) {
      await updateStore(shop, encryptedToken);
    } else {
      await createStore(shop, encryptedToken);
    }

    // Clear OAuth cookies
    const response = NextResponse.redirect(new URL('/dashboard', request.url));
    response.cookies.delete('shopify_oauth_state');
    response.cookies.delete('shopify_shop');
    
    // Set shop cookie for dashboard to use
    response.cookies.set('connected_shop', shop, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return response;
  } catch (error) {
    console.error('OAuth callback error:', error);
    return NextResponse.json(
      { error: 'Failed to complete OAuth flow' },
      { status: 500 }
    );
  }
}
