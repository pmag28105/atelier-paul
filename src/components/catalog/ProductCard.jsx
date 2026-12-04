import React from "react"
import { Link } from "react-router-dom"
import { Heart, Plus, Check } from "lucide-react"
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
  const [justAdded, setJustAdded] = React.useState(false)

  const isWishlisted = wishlistItems?.some((item) => item.id === product?.id)

  // Support a secondary lifestyle photo on hover if available
  const secondaryImage = product?.hoverImage || product?.images?.[1] || null

  React.useEffect(() => {
    if (product?.colors?.length) {
      setSelectedColor(product.colors[0])
    }
  }, [product])

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!product) return

    addItem({ ...product, color: selectedColor, quantity: 1 })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1500)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (product) {
      toggleWishlist(product)
    }
  }

  const discountPercent =
    product?.originalPrice && product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null

  return (
    <>
      <article className="group flex flex-col">
        {/* Tall Editorial Image Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-alabaster-100">
          <Link
            to={`/product/${product?.slug || product?.id}`}
            className="block h-full w-full"
          >
            {/* Primary Studio Image */}
            <img
              src={product?.image}
              alt={product?.name}
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                secondaryImage
                  ? "group-hover:opacity-0"
                  : "group-hover:scale-105"
              }`}
              loading="lazy"
            />

            {/* Secondary Lifestyle Image (Crossfades in on hover) */}
            {secondaryImage && (
              <img
                src={secondaryImage}
                alt={`${product?.name} in room setting`}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                loading="lazy"
              />
            )}
          </Link>

          {/* Subtle Discount Badge */}
          {discountPercent && (
            <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-terracotta-600 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
              {discountPercent}% Off
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 rounded-full bg-white/90 p-2 backdrop-blur-sm transition-all duration-200 hover:bg-white ${
              isWishlisted
                ? "text-terracotta-600 opacity-100"
                : "text-espresso-700 opacity-0 group-hover:opacity-100"
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={isWishlisted}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
          </button>

          {/* Smooth Hover Action Bar */}
          <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setShowQuickView(true)
              }}
              className="flex-1 rounded-lg bg-white/95 py-2.5 px-3 text-xs font-medium text-espresso-900 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              Quick View
            </button>
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-espresso-900 py-2.5 px-3.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-terracotta-600"
              aria-label={`Add ${product?.name} to cart`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean, Minimal Product Details */}
        <div className="mt-3.5 flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-3">
            <Link
              to={`/product/${product?.slug || product?.id}`}
              className="font-display text-base font-medium text-espresso-900 transition-colors hover:text-terracotta-600 line-clamp-1"
            >
              {product?.name}
            </Link>

            <div className="flex flex-shrink-0 items-baseline gap-1.5">
              <span className="text-sm font-semibold text-espresso-900">
                {formatPrice(product?.price)}
              </span>
              {product?.originalPrice && (
                <span className="text-xs text-espresso-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Interactive Swatches */}
          {product?.colors?.length > 0 && (
            <div className="mt-0.5">
              <ColorSwatch
                colors={product.colors.slice(0, 4)}
                selectedColor={selectedColor}
                onSelect={setSelectedColor}
              />
            </div>
          )}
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
