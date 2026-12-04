import { useState, useMemo } from "react"
import { useParams, Link } from "react-router-dom"
import { ProductCard } from "../components/catalog/ProductCard"
import { products, categories } from "../data/products"
import { ChevronDown, ArrowRight, Sparkles, Check } from "lucide-react"

// Fallback hero imagery by category key (uses category.image if defined in products.js)
const CATEGORY_HERO_IMAGES = {
  all: "https://unsplash.com",
  bedroom: "https://unsplash.com",
  living: "https://unsplash.com",
  dining: "https://unsplash.com",
  decor: "https://unsplash.com",
  lighting: "https://unsplash.com",
  office: "https://unsplash.com",
}

export function Shop() {
  const { category } = useParams()
  const [sortBy, setSortBy] = useState("featured")
  const [activeFilters, setActiveFilters] = useState([])

  const isAllView = !category || category === "all"
  const isDefaultView = isAllView && activeFilters.length === 0 && sortBy === "featured"

  const filteredProducts = useMemo(() => {
    let filtered = !isAllView
      ? products.filter((p) => p.category === category)
      : [...products]

    if (activeFilters.includes("inStock")) {
      filtered = filtered.filter((p) => p.inStock)
    }

    if (activeFilters.includes("featured")) {
      filtered = filtered.filter((p) => p.featured)
    }

    if (activeFilters.includes("onSale")) {
      filtered = filtered.filter((p) => p.originalPrice && p.originalPrice > p.price)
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
  }, [category, isAllView, sortBy, activeFilters])

  // Group products by category for the Burrow-style editorial showcase on "All Products"
  const groupedSections = useMemo(() => {
    return categories
      .filter((cat) => cat.key !== "all")
      .map((cat) => ({
        ...cat,
        items: products.filter((p) => p.category === cat.key),
      }))
      .filter((group) => group.items.length > 0)
  }, [])

  const toggleFilter = (filter) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    )
  }

  const currentCategory = categories.find((c) => c.key === category)
  const heroImage =
    currentCategory?.image ||
    CATEGORY_HERO_IMAGES[category] ||
    CATEGORY_HERO_IMAGES.all

  return (
    <div className="min-h-screen bg-alabaster-50">
      {/* Full-Width Editorial Hero Banner */}
      <section className="relative h-[340px] md:h-[420px] w-full overflow-hidden bg-espresso-900">
        <img
          src={heroImage}
          alt={currentCategory?.label || "Atelier Paul Collection"}
          className="h-full w-full object-cover object-center opacity-75 transition-transform duration-1000 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/35 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-6 pb-12 flex flex-col justify-end">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-alabaster-200 mb-2">
            Atelier Paul Collection
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-semibold text-white mb-3">
            {currentCategory?.label || "Modern Furniture & Decor"}
          </h1>
          <p className="text-alabaster-100/90 text-base md:text-lg max-w-2xl">
            {currentCategory?.description ||
              "Warm architectural silhouettes, natural materials, and timeless pieces crafted for calm, modern living."}
          </p>
        </div>
      </section>

      {/* Quick-Jump Category Bar */}
      <nav
        aria-label="Furniture categories"
        className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-alabaster-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Link
            to="/shop"
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              isAllView
                ? "bg-espresso-900 text-white shadow-sm"
                : "bg-alabaster-100 text-espresso-700 hover:bg-alabaster-200"
            }`}
          >
            All Collections
          </Link>

          {categories
            .filter((cat) => cat.key !== "all")
            .map((cat) => {
              const active = category === cat.key
              return (
                <Link
                  key={cat.key}
                  to={`/shop/${cat.key}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    active
                      ? "bg-espresso-900 text-white shadow-sm"
                      : "bg-alabaster-100 text-espresso-700 hover:bg-alabaster-200"
                  }`}
                >
                  {cat.label}
                </Link>
              )
            })}
        </div>
      </nav>

      {/* Filter Pills & Sort Controls */}
      <section className="py-6 px-6 bg-alabaster-50 border-b border-alabaster-200/80">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: "inStock", label: "In Stock" },
              { key: "featured", label: "Bestsellers" },
              { key: "onSale", label: "On Sale" },
            ].map((filter) => {
              const isSelected = activeFilters.includes(filter.key)
              return (
                <button
                  key={filter.key}
                  onClick={() => toggleFilter(filter.key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-terracotta-600 text-white shadow-sm"
                      : "bg-white border border-alabaster-300 text-espresso-700 hover:border-espresso-900"
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {filter.label}
                </button>
              )
            })}

            {activeFilters.length > 0 && (
              <button
                onClick={() => setActiveFilters([])}
                className="text-xs text-espresso-500 hover:text-espresso-900 underline ml-2"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-espresso-500">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-xs text-espresso-600">Sort:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-alabaster-300 rounded-lg px-3.5 py-1.5 pr-9 text-xs font-medium text-espresso-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-espresso-500 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Showcase */}
      <main className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {isDefaultView && groupedSections.length > 0 ? (
            /* Curated Category Rows (Burrow-inspired layout) */
            <div className="space-y-16">
              {groupedSections.map((section) => (
                <section key={section.key} className="space-y-6">
                  <div className="flex items-end justify-between border-b border-alabaster-200 pb-4">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-display font-semibold text-espresso-900">
                        {section.label}
                      </h2>
                      {section.description && (
                        <p className="text-sm text-espresso-600 mt-1">
                          {section.description}
                        </p>
                      )}
                    </div>

                    <Link
                      to={`/shop/${section.key}`}
