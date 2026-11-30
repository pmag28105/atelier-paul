import { useState, useMemo } from "react"
import { useParams } from "react-router-dom"
import { ProductCard } from "../components/catalog/ProductCard"
import { products, categories } from "../data/products"
import { ChevronDown } from "lucide-react"

export function Shop() {
  const { category } = useParams()
  const [sortBy, setSortBy] = useState("featured")
  const [activeFilters, setActiveFilters] = useState([])

  const filteredProducts = useMemo(() => {
    let filtered = category && category !== "all"
      ? products.filter((p) => p.category === category)
      : [...products]

    if (activeFilters.includes("inStock")) {
      filtered = filtered.filter((p) => p.inStock)
    }

    if (activeFilters.includes("featured")) {
      filtered = filtered.filter((p) => p.featured)
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case "newest":
        filtered.reverse()
        break
      default:
        break
    }

    return filtered
  }, [category, sortBy, activeFilters])

  const toggleFilter = (filter) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    )
  }

  const currentCategory = categories.find((c) => c.key === category)

  return (
    <div className="min-h-screen bg-alabaster-50">
      {/* Hero */}
      <section className="bg-alabaster-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-display font-semibold text-espresso-900 mb-4">
            {currentCategory?.label || "All Products"}
          </h1>
          <p className="text-espresso-600 text-lg">
            Handcrafted modern furniture for every room
          </p>
        </div>
      </section>

      {/* Filters & Sort */}
      <section className="py-8 px-6 bg-alabaster-50 border-b border-alabaster-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "inStock", label: "In Stock" },
              { key: "featured", label: "Featured" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => toggleFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-sm font-sans font-medium transition-colors ${
                  activeFilters.includes(filter.key)
                    ? "bg-espressoDeep text-white"
                    : "bg-white border border-alabaster-300 text-espresso-700 hover:border-espressoDeep"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-sans text-espresso-600">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-alabaster-300 rounded-lg px-4 py-2 pr-10 text-sm font-sans text-espresso-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6 bg-alabaster-50">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-espresso-600 text-lg">No products found matching your filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}