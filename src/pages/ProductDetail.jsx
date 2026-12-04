import { useState, useEffect, useMemo } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { products } from "../data/products"
import { useWishlistStore } from "../context/WishlistContext"
import { useCartStore } from "../context/CartContext"
import { formatPrice } from "../utils/format"
import { Button } from "../components/ui/Button"
import { ColorSwatch } from "../components/ui/ColorSwatch"
import { ProductCard } from "../components/catalog/ProductCard"
import {
  Heart,
  ShoppingCart,
  ArrowLeft,
  Check,
  Truck,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

export function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleWishlist, items: wishlistItems } = useWishlistStore()
  const { addItem } = useCartStore()

  const product = products?.find((p) => p.id === id || p.slug === id)

  const galleryImages = useMemo(() => {
    if (!product) return []
    const list = product.images?.length ? product.images : [product.image]
    return Array.from(new Set(list.filter(Boolean)))
  }, [product])

  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setActiveImage(0)
    setQty(1)
    setSelectedColor(product?.colors?.[0] || null)
    setSelectedSize(product?.sizes?.[0] || null)
  }, [product])

  const relatedProducts = useMemo(() => {
    if (!product) return []
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    )
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id
    )
    return [...sameCategory, ...others].slice(0, 4)
  }, [product])

  const isWishlisted = wishlistItems?.some((item) => item.id === product?.id)

  if (!product) {
    return (
      <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-lg">
          <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
            Not Found
          </p>
          <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
            This piece has left the workshop
          </h1>
          <p className="text-espresso-600 mb-8">
            The product you're looking for doesn't exist or may have been
            discontinued.
          </p>
          <Link to="/shop" className="btn-primary">
            <ArrowLeft className="w-5 h-5" />
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      ...product,
      color: selectedColor,
      size: selectedSize,
      quantity: qty,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : null
  return (
    <div className="min-h-screen bg-alabaster-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Breadcrumb / Back Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-espresso-600 hover:text-terracotta-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Collection</span>
          </button>

          <Link
            to={`/shop/${product.category}`}
            className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 hover:text-terracotta-700"
          >
            {product.category.replace(/-/g, " ")}
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Interactive Photo Gallery (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] max-h-[680px] w-full rounded-2xl overflow-hidden bg-alabaster-100 shadow-sm">
              <img
                src={galleryImages[activeImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {discountPercent && (
                <div className="absolute top-4 left-4 bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-md">
                  Save {discountPercent}%
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`relative aspect-[4/5] rounded-xl overflow-hidden bg-alabaster-100 border-2 transition-all ${
                      activeImage === idx
                        ? "border-espresso-900 ring-2 ring-espresso-900/20"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`View photo ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Configuration (Right 5 Columns) */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-2">
                {product.category.replace(/-/g, " ")}
              </p>
              <h1 className="text-3xl md:text-4xl font-display font-semibold text-espresso-900 leading-tight mb-4">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl font-display font-bold text-espresso-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-espresso-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.rating && (
                  <div className="flex items-center gap-1.5 ml-auto bg-white px-3 py-1 rounded-full border border-alabaster-200">
                    <svg
                      className="w-4 h-4 text-terracotta-500 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-espresso-900 text-sm font-semibold">
                      {product.rating}
                    </span>
                    <span className="text-espresso-500 text-xs">
                      ({product.reviews})
                    </span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-espresso-600 leading-relaxed text-base">
              {product.description}
            </p>

            {/* Finish / Color Swatches */}
            {product.colors?.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-espresso-700 mb-3">
                  Finish:{" "}
                  <span className="text-espresso-900">
                    {selectedColor?.name || product.colors[0].name}
                  </span>
                </p>
                <ColorSwatch
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onSelect={setSelectedColor}
                />
              </div>
            )}

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-espresso-700 mb-3">
                  Size:{" "}
                  <span className="text-espresso-900">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all ${
                        selectedSize === size
                          ? "bg-espresso-900 text-white border-espresso-900"
                          : "bg-white text-espresso-700 border-alabaster-300 hover:border-espresso-900"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center bg-white border border-alabaster-300 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3.5 py-3.5 hover:bg-alabaster-100 transition-colors text-espresso-900"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 text-espresso-900 font-semibold text-sm">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="px-3.5 py-3.5 hover:bg-alabaster-100 transition-colors text-espresso-900"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 rounded-xl"
              >
                {justAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart — {formatPrice(product.price * qty)}
                  </>
                )}
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="p-3.5 rounded-xl bg-white border border-alabaster-300 hover:border-terracotta-500 transition-colors"
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={isWishlisted}
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted
                      ? "fill-current text-terracotta-600"
                      : "text-espresso-700"
                  }`}
                />
              </button>
            </div>

            {/* Service Perks */}
            <div className="grid grid-cols-3 gap-3 bg-white rounded-xl p-4 border border-alabaster-200 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-terracotta-600" />
                <span className="text-[11px] font-medium text-espresso-700">
                  White-Glove Setup
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 border-x border-alabaster-200">
                <ShieldCheck className="w-4 h-4 text-terracotta-600" />
                <span className="text-[11px] font-medium text-espresso-700">
                  10-Year Warranty
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-terracotta-600" />
                <span className="text-[11px] font-medium text-espresso-700">
                  Built to Order
                </span>
              </div>
            </div>

            {/* Craftsmanship & Features */}
            {product.features && (
              <div className="border-t border-alabaster-200 pt-6">
                <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-espresso-900 mb-4">
            {/* Specifications */}
            {product.specifications && (
              <div className="border-t border-alabaster-200 pt-6">
                <h3 className="font-sans font-semibold text-sm uppercase tracking-wider text-espresso-900 mb-4">
                  Specifications
                </h3>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  {Object.entries(product.specifications).map(
                    ([key, value]) => (
                      <div
                        key={key}
                        className="bg-white rounded-xl p-3.5 border border-alabaster-200"
                      >
                        <dt className="text-espresso-500 font-sans text-[11px] uppercase tracking-wider">
                          {key}
                        </dt>
                        <dd className="text-espresso-900 font-sans font-medium mt-1">
                          {value}
                        </dd>
                      </div>
                    )
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>

        {/* Complete the Room Cross-Sell */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-alabaster-200">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-2">
                  Pair It With
                </p>
                <h2 className="text-2xl md:text-4xl font-display font-semibold text-espresso-900">
                  Complete the Room
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-sm font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
              >
                Shop All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
