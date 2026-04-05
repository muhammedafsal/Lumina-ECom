'use client';

import { useState } from 'react';
import { ProductMetrics, AIInsight } from '@/types';
import Image from 'next/image';

interface ProductCardProps {
  product: ProductMetrics;
  insight?: AIInsight;
}

export default function ProductCard({ product, insight }: ProductCardProps) {
  const [savingAction, setSavingAction] = useState<string | null>(null);
  const [savedActions, setSavedActions] = useState<Set<string>>(new Set());

  const handleSaveAction = async (action: string) => {
    setSavingAction(action);
    
    try {
      const response = await fetch('/api/actions/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.productId,
          action,
        }),
      });

      if (response.ok) {
        setSavedActions(prev => new Set([...prev, action]));
      }
    } catch (error) {
      console.error('Failed to save action:', error);
    } finally {
      setSavingAction(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:scale-[1.01]">
      <div className="flex flex-col lg:flex-row">
        {/* Product Image */}
        <div className="lg:w-64 h-64 lg:h-auto bg-gradient-to-br from-gray-50 to-gray-100 flex-shrink-0 relative overflow-hidden">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.productTitle}
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-20 h-20 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 sm:p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                {product.productTitle}
              </h3>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 whitespace-nowrap flex-shrink-0">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Needs attention
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {product.price}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">{product.views.toLocaleString()}</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">People viewing</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">{product.addToCarts.toLocaleString()}</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">Added to cart</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1">{product.purchases.toLocaleString()}</div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">People buying</div>
            </div>
          </div>

          {/* AI Insight */}
          {insight && (
            <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl p-5 sm:p-6 border border-blue-100">
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-gray-800 leading-relaxed font-medium flex-1">
                  {insight.insight}
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
                  💡 Recommended Actions
                </p>
                {insight.actions.map((action, index) => {
                  const isSaved = savedActions.has(action);
                  const isSaving = savingAction === action;
                  
                  return (
                    <div key={index} className="group bg-white rounded-lg p-4 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs font-bold flex items-center justify-center">
                          {index + 1}
                        </span>
                        <p className="text-sm sm:text-base text-gray-700 flex-1 leading-relaxed">{action}</p>
                        <button
                          onClick={() => handleSaveAction(action)}
                          disabled={isSaved || isSaving}
                          className={`flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                            isSaved
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
                          } disabled:cursor-not-allowed opacity-0 group-hover:opacity-100`}
                        >
                          {isSaving ? (
                            <span className="flex items-center gap-1">
                              <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            </span>
                          ) : isSaved ? (
                            <span className="flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Saved
                            </span>
                          ) : (
                            'Save'
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
