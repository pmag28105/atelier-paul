import { useState } from "react"
import { Link } from "react-router-dom"
import { ProductCard } from "../components/catalog/ProductCard"
import { products } from "../data/products"
import { ArrowRight } from "lucide-react"

export function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8)
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4)

  return (
    <div className="bg-alabaster-50">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1645874/pexels-photo-1645874.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
            alt="Atelier Paul modern furniture showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espressoDeep/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-semibold text-white mb-6 text-balance">
            Modern Furniture, Crafted in North Carolina
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Handcrafted solid wood furniture, architectural lighting, and decor
            designed for contemporary living.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="btn-primary">
              Shop the Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/design-services" className="btn-tertiary !text-white !border-white hover:!bg-white hover:!text-espressoDeep">
              Book Design Services
            </Link>
          </div>
        </div>
      </section>

      {/* Workshop / Craftsmanship section */}
      <section className="py-20 px-6 bg-alabaster-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
              Handcrafted in North Carolina
            </p>
            <h2 className="section-heading">
              The Atelier Paul Workshop
            </h2>
            <p className="text-espresso-600 max-w-2xl mx-auto leading-relaxed">
              Every piece begins in our Charlotte workshop, where master
              craftspeople select kiln-dried hardwoods, hand-finish each surface,
              and assemble with traditional joinery. From a single armchair to a
              complete primary suite, we build furniture meant to last generations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-card">
              <img
                src="https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Furniture craftsmanship in the Atelier Paul workshop"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-3">
                  Solid Hardwood
                </h3>
                <p className="text-espresso-600 text-sm leading-relaxed">
                  Kiln-dried oak, walnut, and maple selected for grain, stability,
                  and longevity.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-card">
              <img
                src="https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Hand-finishing furniture surfaces"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-3">
                  Hand-Finished
                </h3>
                <p className="text-espresso-600 text-sm leading-relaxed">
                  Low-VOC oils and waxes applied by hand for depth and durability.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-card">
              <img
                src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Interior styling at Atelier Paul"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-3">
                  Interior Styling
                </h3>
                <p className="text-espresso-600 text-sm leading-relaxed">
                  Our designers style complete rooms, from furniture to the final
                  accessory.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 bg-alabaster-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
                Curated Selection
              </p>
              <h2 className="section-heading !mb-0">
                Featured Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-terracotta-600 font-sans font-medium hover:text-terracotta-700 transition-colors inline-flex items-center gap-2"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-20 px-6 bg-alabaster-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
              Most Loved
            </p>
            <h2 className="section-heading">
              Bestsellers
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}