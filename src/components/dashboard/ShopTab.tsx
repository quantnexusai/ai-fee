'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { demoProducts, demoReviews } from '@/lib/demo-data'
import { formatCurrency } from '@/lib/utils'
import { Plus, Edit3, Trash2, Package, Star, Loader2, X, Sparkles } from 'lucide-react'
import type { Product } from '@/lib/types'

export default function ShopTab() {
  const { profile, isDemo } = useAuth()
  const [products, setProducts] = useState<Product[]>(
    isDemo ? demoProducts.filter(p => p.user_id === profile?.id) : []
  )
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Form state
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [fileLink, setFileLink] = useState('')
  const [confirmText, setConfirmText] = useState('')
  const [saving, setSaving] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)

  const resetForm = () => {
    setName('')
    setDescription('')
    setPrice('')
    setFileLink('')
    setConfirmText('')
    setShowForm(false)
    setEditingId(null)
  }

  const handleEdit = (product: Product) => {
    setName(product.name)
    setDescription(product.description)
    setPrice(product.price.toString())
    setFileLink(product.product_file_link || '')
    setConfirmText(product.confirmation_text || '')
    setEditingId(product.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const handleAISuggest = async () => {
    setAiLoading(true)
    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Write a product description for: ${name}. Current description: ${description}`,
          context: 'product_description',
        }),
      })
      const data = await res.json()
      setDescription(data.response.replace(/^.*?:\s*\n\n"?|"?\s*$/g, ''))
    } catch {
      // Silently fail
    } finally {
      setAiLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(resolve => setTimeout(resolve, 500))

    if (editingId) {
      setProducts(prev => prev.map(p =>
        p.id === editingId
          ? { ...p, name, description, price: parseFloat(price), product_file_link: fileLink || null, confirmation_text: confirmText || null }
          : p
      ))
    } else {
      const newProduct: Product = {
        id: `product-new-${Date.now()}`,
        created_at: new Date().toISOString(),
        user_id: profile?.id || '',
        name,
        description,
        price: parseFloat(price),
        product_file_link: fileLink || null,
        image_url: null,
        confirmation_text: confirmText || null,
      }
      setProducts(prev => [newProduct, ...prev])
    }

    setSaving(false)
    resetForm()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-lg text-ink-900">
          Your Products ({products.length})
        </h3>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary btn-sm">
            <Plus className="h-4 w-4" /> add product
          </button>
        )}
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="card p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display text-base text-ink-900">
              {editingId ? 'Edit Product' : 'New Product'}
            </h4>
            <button onClick={resetForm} className="text-ink-300 hover:text-ink-600 transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="field-label">Product Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
                placeholder="e.g., Digital Art Pack"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="field-label mb-0">Description</label>
                {name && (
                  <button
                    onClick={handleAISuggest}
                    disabled={aiLoading}
                    className="flex items-center gap-1 text-xs text-sage-600 hover:text-sage-700 font-body transition-colors"
                  >
                    {aiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    ai suggest
                  </button>
                )}
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea"
                rows={3}
                placeholder="Describe what buyers will get..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="field-label">Price ($)</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="input"
                  placeholder="9.99"
                  required
                />
              </div>
              <div>
                <label className="field-label">File/Download Link</label>
                <input
                  type="url"
                  value={fileLink}
                  onChange={(e) => setFileLink(e.target.value)}
                  className="input"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <label className="field-label">Confirmation Message</label>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                className="input"
                placeholder="Thank you! Check your email for the download link."
              />
            </div>

            <div className="flex gap-3">
              <button onClick={handleSave} disabled={saving || !name || !price} className="btn-primary">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingId ? 'update product' : 'add product'}
              </button>
              <button onClick={resetForm} className="btn-ghost">cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Product list */}
      {products.length === 0 ? (
        <div className="text-center py-16">
          <Package className="h-10 w-10 text-paper-400 mx-auto mb-4" />
          <h3 className="font-display text-lg text-ink-900 mb-2">No products yet</h3>
          <p className="font-body text-sm text-ink-400">
            Start selling digital products to your supporters.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => {
            const reviews = isDemo ? demoReviews.filter(r => r.product_id === product.id) : []
            const avgRating = reviews.length > 0
              ? (reviews.reduce((sum, r) => sum + r.rate, 0) / reviews.length).toFixed(1)
              : null

            return (
              <div key={product.id} className="card flex items-center justify-between">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-14 h-14 bg-paper-200 flex items-center justify-center flex-shrink-0">
                    <Package className="h-6 w-6 text-paper-500" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-base text-ink-900">{product.name}</h4>
                    <p className="font-body text-sm text-ink-400 line-clamp-1">{product.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="badge-terracotta">{formatCurrency(product.price)}</span>
                      {avgRating && (
                        <span className="flex items-center gap-1 text-xs font-body text-ink-400">
                          <Star className="h-3 w-3 text-terracotta-400 fill-current" />
                          {avgRating} ({reviews.length})
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0 ml-4">
                  <button onClick={() => handleEdit(product)} className="btn-ghost btn-sm">
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="btn-ghost btn-sm text-red-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
