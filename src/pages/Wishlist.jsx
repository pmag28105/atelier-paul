import { Link } from "react-router-dom"
import { useWishlistStore } from "../context/WishlistContext"
import { ProductCard } from "../components/catalog/ProductCard"
import { Heart } from "lucide-react"

export function Wishlist() {
  const { items } = useWishlistStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-lg">
          <Heart className="w-16 h-16 mx-auto text-alabaster-300 mb-6" />
          <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
            Your wishlist is empty
          </h1>
          <p className="text-espresso-600 mb-8">
            Save the pieces you love from the collection.
          </p>
          <Link to="/shop" className="btn-primary">
            Explore the Collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alabaster-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-espresso-900 mb-10">
          Your Wishlist
        </h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
