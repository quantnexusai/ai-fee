'use client'

import { useState } from 'react'
import { Package, Star, CheckCircle } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { Product } from '@/lib/types'

interface ProductCardProps {
  product: Product
  isDemo?: boolean
}

export default function ProductCard({ product, isDemo }: ProductCardProps) {
  const [purchased, setPurchased] = useState(false)

  const handlePurchase = () => {
    if (isDemo) {
      setPurchased(true)
      setTimeout(() => setPurchased(false), 3000)
    }
  }

  if (purchased) {
    return (
      <div className="card p-6 text-center">
        <CheckCircle className="h-8 w-8 text-sage-500 mx-auto mb-2" />
        <p className="font-body text-sm text-ink-700">
          {product.confirmation_text || 'Thank you for your purchase!'}
        </p>
      </div>
    )
  }

  return (
    <div className="card group">
      {/* Product image placeholder */}
      <div className="w-full h-40 bg-paper-200 flex items-center justify-center mb-4 -mt-6 -mx-6" style={{ width: 'calc(100% + 3rem)' }}>
        <Package className="h-10 w-10 text-paper-500" />
      </div>

      <h3 className="font-display text-lg text-ink-900 mb-1">{product.name}</h3>
      <p className="font-body text-sm text-ink-400 line-clamp-2 mb-4 leading-relaxed">
        {product.description}
      </p>

      {/* Reviews summary */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="flex items-center gap-1 mb-4">
          <Star className="h-3.5 w-3.5 text-terracotta-400 fill-current" />
          <span className="text-xs font-body text-ink-400">
            {(product.reviews.reduce((sum, r) => sum + r.rate, 0) / product.reviews.length).toFixed(1)}
            <span className="text-ink-300"> ({product.reviews.length})</span>
          </span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="badge-terracotta font-semibold">{formatCurrency(product.price)}</span>
        <button onClick={handlePurchase} className="btn-primary btn-sm">
          purchase
        </button>
      </div>
    </div>
  )
}
