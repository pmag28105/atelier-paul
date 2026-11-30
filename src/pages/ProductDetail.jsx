import { useState } from "react"
import { Link, useParams, useNavigate } from "react-router-dom"
import { products } from "../data/products"
import { useWishlistStore } from "../context/WishlistContext"
import { useCartStore } from "../context/CartContext"
import { formatPrice } from "../utils/format"
import { Button } from "../components/ui/Button"
import { ColorSwatch } from "../components/ui/ColorSwatch"
import { QuickViewModal } from "../components/ui/QuickViewModal"
import { Heart, ShoppingCart, ArrowLeft, Check } from "lucide-react"

export function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleWishlist, items: wishlistItems } = useWishlistStore()
  const { addItem } = useCartStore()

  const product = products?.find((p) => p.id === id)

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const [qty, setQty] = useState(1)
  const [selectedColor, setSelectedColor] = useState(null)

  const wishlist = wishlistItems?.find((item) => item.id === id)
  const isWishlisted = !!wishlist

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
    addItem({ ...product, color: selectedColor, quantity: qty })
  }

  return (
    <div className="min-h-screen bg-alabaster-50">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-espresso-600 hover:text-terracotta-600 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-alabaster-100 shadow-card">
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
            {product?.images?.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] rounded-lg overflow-hidden bg-alabaster-100"
                  >
                    <img src={img} alt={`${product.name} view ${idx + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-2">
                {product.category.replace(/-/g, " ")}
              </p>
              <h1 className="text-4xl md:text-5xl font-display font-semibold text-espresso-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4">
                <span className="text-4xl font-display font-bold text-espresso-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-espresso-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.rating && (
                  <div className="flex items-center gap-2 ml-auto">
                    <svg className="w-5 h-5 text-terracotta-500 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-espresso-700 font-medium">{product.rating}</span>
                    <span className="text-espresso-500 text-sm">({product.reviews} reviews)</span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-espresso-600 leading-relaxed text-lg">
              {product.description}
            </p>

            <div>
              <p className="text-sm font-sans font-medium text-espresso-700 mb-3">
                Color: {selectedColor?.name || "Default"}
              </p>
              <ColorSwatch
                colors={product.colors}
                selectedColor={selectedColor}
                onSelect={setSelectedColor}
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-alabaster-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-3 hover:bg-alabaster-100 transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 text-espresso-900 font-medium">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="p-3 hover:bg-alabaster-100 transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart — {formatPrice(product.price * qty)}
              </Button>

              <button
                onClick={() => toggleWishlist(product)}
                className="p-3 rounded-full border-2 border-alabaster-300 hover:border-terracotta-500 transition-colors"
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={isWishlisted}
              >
                <Heart
                  className={`w-6 h-6 ${isWishlisted ? "fill-current text-terracotta-600" : "text-espresso-700"}`}
                />
              </button>
            </div>

            {product.features && (
              <div className="border-t border-alabaster-200 pt-6">
                <h3 className="font-sans font-semibold text-espresso-900 mb-4">Craftsmanship & Features</h3>
                <ul className="space-y-2 text-espresso-600">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-terracotta-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specifications && (
              <div className="border-t border-alabaster-200 pt-6">
                <h3 className="font-sans font-semibold text-espresso-900 mb-4">Specifications</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="bg-white rounded-lg p-4 border border-alabaster-200">
                      <dt className="text-espresso-500 font-sans text-xs uppercase tracking-wide">{key}</dt>
                      <dd className="text-espresso-900 font-sans font-medium mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </div>
  )
}
