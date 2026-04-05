import { NextRequest, NextResponse } from 'next/server';
import { saveAction } from '@/lib/supabase';
import { ApiResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, action } = body;

    if (!productId || !action) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Missing productId or action' },
        { status: 400 }
      );
    }

    // Save action to database
    const savedAction = await saveAction(productId, action);

    return NextResponse.json<ApiResponse<typeof savedAction>>(
      {
        success: true,
        data: savedAction,
        message: 'Action saved for later',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Save action error:', error);
    return NextResponse.json<ApiResponse<null>>(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to save action',
      },
      { status: 500 }
    );
  }
}
