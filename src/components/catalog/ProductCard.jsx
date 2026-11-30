import { Heart, Eye, ShoppingCart, Star } from "lucide-react"
import { useWishlistStore } from "../../context/WishlistContext"
import { useCartStore } from "../../context/CartContext"
import { formatPrice } from "../../utils/format"
import { QuickViewModal } from "../ui/QuickViewModal"
import { ColorSwatch } from "../ui/ColorSwatch"

export function ProductCard({ product }) {
  const { toggleWishlist, items: wishlistItems } = useWishlistStore()
  const { addItem } = useCartStore()
  const [showQuickView, setShowQuickView] = React.useState(false)
  const [selectedColor, setSelectedColor] = React.useState(product?.colors?.[0] || null)

  const isWishlisted = wishlistItems?.some((item) => item.id === product?.id)

  React.useEffect(() => {
    if (product?.colors?.length) {
      setSelectedColor(product.colors[0])
    }
  }, [product])

  const handleAddToCart = (e) => {
    e.stopPropagation()
    if (product) {
      addItem({ ...product, color: selectedColor, quantity: 1 })
    }
  }

  const handleWishlist = (e) => {
    e.stopPropagation()
    if (product) {
      toggleWishlist(product)
    }
  }

  return (
    <>
      <article
        className="card group relative overflow-hidden"
        onMouseEnter={() => setShowQuickView(true)}
        onMouseLeave={() => setShowQuickView(false)}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-alabaster-100">
          <img
            src={product?.image}
            alt={product?.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {product?.originalPrice && (
            <div className="absolute top-3 left-3 bg-terracotta-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
            </div>
          )}

          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowQuickView(true)
              }}
              className="flex-1 bg-white text-espresso-900 py-2 px-4 rounded-full text-sm font-medium shadow-card hover:bg-alabaster-100 transition-colors"
              aria-label={`Quick view ${product?.name}`}
            >
              Quick View
            </button>
            <button
              onClick={handleWishlist}
              className={`p-3 rounded-full bg-white shadow-card transition-all duration-200 ${
                isWishlisted
                  ? "text-terracotta-600"
                  : "text-espresso-700 hover:text-terracotta-600"
              }`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isWishlisted}
            >
              <Heart
                className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
              />
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display text-lg font-semibold text-espresso-900 truncate pr-2">
              {product?.name}
            </h3>
            {product?.rating && (
              <div className="flex items-center gap-1 flex-shrink-0">
                <Star className="w-4 h-4 fill-current text-terracotta-500" />
                <span className="text-sm font-medium text-espresso-700">
                  {product.rating}
                </span>
              </div>
            )}
          </div>

          <ColorSwatch
            colors={product?.colors?.slice(0, 3)}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-alabaster-200">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-espresso-900">
                {formatPrice(product?.price)}
              </span>
              {product?.originalPrice && (
                <span className="text-sm text-espresso-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className="p-2 bg-espressoDeep text-white rounded-full hover:bg-terracotta-600 transition-colors shadow-card"
              aria-label={`Add ${product?.name} to cart`}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>

      <QuickViewModal
        product={product}
        isOpen={showQuickView}
        onClose={() => setShowQuickView(false)}
      />
    </>
  )
}

import React from "react"