import { X, Minus, Plus, Heart, ShoppingCart } from "lucide-react"
import { useWishlistStore } from "../../context/WishlistContext"
import { useCartStore } from "../../context/CartContext"
import { ColorSwatch } from "./ColorSwatch"
import { formatPrice } from "../../utils/format"

export function QuickViewModal({ product, isOpen, onClose }) {
  if (!isOpen || !product) return null

  const { toggleWishlist, items: wishlistItems } = useWishlistStore()
  const { addItem } = useCartStore()
  const [qty, setQty] = React.useState(1)
  const [selectedColor, setSelectedColor] = React.useState(product.colors?.[0] || null)

  const isWishlisted = wishlistItems.some((item) => item.id === product.id)

  React.useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  React.useEffect(() => {
    if (product?.colors?.length) {
      setSelectedColor(product.colors[0])
    }
    setQty(1)
  }, [product])

  const handleAddToCart = () => {
    addItem({ ...product, color: selectedColor, quantity: qty })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espressoDeep/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-elevated animate-scaleIn max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full shadow-card hover:bg-white transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-5 h-5 text-espresso-700" />
        </button>

        <div className="grid lg:grid-cols-2 overflow-hidden">
          <div className="relative bg-alabaster-100 min-h-0">
            <img
              src={product?.image}
              alt={product?.name}
              className="w-full h-full object-cover"
            />
            {product?.originalPrice && (
              <div className="absolute top-4 left-4 bg-terracotta-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 lg:p-10 flex flex-col overflow-y-auto max-h-[90vh]">
            <h2 id="quickview-title" className="font-display text-3xl font-semibold text-espresso-900 mb-2">
              {product?.name}
            </h2>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-display font-bold text-espresso-900">
                {formatPrice(product?.price)}
              </span>
              {product?.originalPrice && (
                <span className="text-lg text-espresso-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-4">
              {product?.rating && (
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-terracotta-500 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-sm font-medium text-espresso-700">{product.rating}</span>
                  <span className="text-sm text-espresso-500">({product.reviews} reviews)</span>
                </div>
              )}
            </div>

            <p className="text-espresso-600 mb-6 leading-relaxed">{product?.description}</p>

            <div className="mb-6">
              <ColorSwatch
                colors={product?.colors}
                selectedColor={selectedColor}
                onSelect={setSelectedColor}
              />
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-espresso-700 w-24">Qty:</span>
              <div className="flex items-center border border-alabaster-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-3 hover:bg-alabaster-100 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4 text-espresso-700" />
                </button>
                <span className="px-4 text-espresso-900 font-medium">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="p-3 hover:bg-alabaster-100 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4 text-espresso-700" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1"
                size="default"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button
                variant="secondary"
                onClick={() => toggleWishlist(product)}
                className="flex-1"
                size="default"
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-current text-terracotta-600" : ""}`}
                />
                {isWishlisted ? "Saved" : "Save"}
              </Button>
            </div>

            <div className="border-t border-alabaster-200 pt-6">
              <h3 className="font-sans font-semibold text-espresso-900 mb-3">Features</h3>
              <ul className="space-y-2 text-espresso-600">
                {product?.features?.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-terracotta-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import React from "react"