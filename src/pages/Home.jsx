import { Link } from "react-router-dom"
import { ProductCard } from "../components/catalog/ProductCard"
import { products } from "../data/products"
import { ArrowRight, ShieldCheck, Truck, Sparkles } from "lucide-react"

const img = (id, width = 1200) =>
  `https://https://unsplash.com/photo-{id}?auto=format&fit=crop&w=${width}&q=85`

const ROOM_SHOWCASE = [
  {
    key: "bedroom",
    title: "Bedroom",
    subtitle: "Solid wood beds & serene essentials",
    image: img("1616594039964-ae9021a400a0", 1000),
    span: "md:col-span-2 md:row-span-2 min-h-[380px]",
  },
  {
    key: "living-room",
    title: "Living Room",
    subtitle: "Modular sofas & lounge chairs",
    image: img("1586023492125-27b2c045efd7", 900),
    span: "min-h-[220px]",
  },
  {
    key: "dining-tables",
    title: "Dining & Tables",
    subtitle: "Heirloom oak tables built for gathering",
    image: img("1617806118233-18e1de247200", 900),
    span: "min-h-[220px]",
  },
  {
    key: "lighting",
    title: "Lighting",
    subtitle: "Warm alabaster & brushed brass",
    image: img("1513506003901-1e6a229e2d15", 900),
    span: "min-h-[220px]",
  },
  {
    key: "rugs-decor",
    title: "Rugs & Decor",
    subtitle: "Hand-loomed wool & ceramic vessels",
    image: img("1615874959474-d609969a20ed", 900),
    span: "min-h-[220px]",
  },
]

const WORKSHOP_PILLARS = [
  {
    title: "Solid Hardwood",
    description:
      "Kiln-dried white oak, American walnut, and maple selected for rich grain, stability, and multi-generational longevity.",
    image: img("1611486212557-88be5ff6f941", 900),
  },
  {
    title: "Hand-Finished",
    description:
      "Low-VOC botanical oils and natural waxes applied by hand in our Charlotte studio for tactile warmth and durability.",
    image: img("1581539250439-c96689b516dd", 900),
  },
  {
    title: "Interior Styling",
    description:
      "Complimentary one-on-one spatial planning and material pairing—from a single anchor piece to a complete residence.",
    image: img("1600210492486-724fe5c67fb0", 900),
  },
]

export function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8)
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4)

  return (
    <div className="bg-alabaster-50">
      {/* Full-Bleed Editorial Hero */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-espresso-950">
        <div className="absolute inset-0">
          <img
            src={img("1618221195710-dd6b41faaea6", 2000)}
            alt="Atelier Paul modern furniture showroom"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/80 via-espresso-950/45 to-espresso-950/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-alabaster-200 mb-4">
              Handcrafted in North Carolina
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-semibold text-white leading-[1.08] mb-6">
              Quiet Luxury for Modern Living
            </h1>
            <p className="text-lg md:text-xl text-alabaster-100/90 mb-9 leading-relaxed">
              Architectural solid wood furniture, tactile upholstery, and warm
              lighting—crafted to order and delivered with complimentary
              white-glove setup.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-espresso-900 shadow-lg transition-all duration-300 hover:bg-alabaster-100 hover:-translate-y-0.5"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/design-services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/80 bg-white/10 backdrop-blur-sm px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-espresso-900"
              >
                Book Design Services
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Value Proposition Strip */}
      <section className="border-b border-alabaster-200 bg-white py-5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-espresso-800">
            <Truck className="w-5 h-5 text-terracotta-600 flex-shrink-0" />
            <span>Complimentary White-Glove In-Room Assembly</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-sm text-espresso-800">
            <ShieldCheck className="w-5 h-5 text-terracotta-600 flex-shrink-0" />
            <span>10-Year Structural Craftsmanship Warranty</span>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-3 text-sm text-espresso-800">
            <Sparkles className="w-5 h-5 text-terracotta-600 flex-shrink-0" />
            <span>Kiln-Dried Sustainably Harvested Hardwoods</span>
          </div>
        </div>
      </section>

      {/* Shop by Room Visual Grid */}
      <section className="py-20 px-6 bg-alabaster-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-2">
                Curated Spaces
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-espresso-900">
                Shop by Room
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
            >
              <span>Explore All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {ROOM_SHOWCASE.map((room) => (
              <Link
                key={room.key}
                to={`/shop/${room.key}`}
                className={`group relative overflow-hidden rounded-2xl bg-espresso-900 ${room.span}`}
              >
                <img
                  src={room.image}
                  alt={room.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">
                      {room.title}
                    </h3>
                    <p className="text-xs text-alabaster-200/90 mt-0.5">
                      {room.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-espresso-900">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="py-20 px-6 bg-white border-y border-alabaster-200/80">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-2">
                  Most Loved
                </p>
                <h2 className="text-3xl md:text-5xl font-display font-semibold text-espresso-900">
                  Signature Bestsellers
                </h2>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
              >
                <span>Shop All Bestsellers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {bestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Pieces */}
      <section className="py-20 px-6 bg-alabaster-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-2">
                Curated Selection
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-espresso-900">
                Featured Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Workshop / Craftsmanship Editorial Section */}
      <section className="py-20 px-6 bg-alabaster-100 border-t border-alabaster-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-xs mb-3">
              Handcrafted in North Carolina
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold text-espresso-900 mb-4">
              The Atelier Paul Workshop
            </h2>
            <p className="text-espresso-600 max-w-2xl mx-auto leading-relaxed">
              Every piece begins in our Charlotte workshop, where master
              craftspeople select kiln-dried hardwoods, hand-finish each surface,
              and assemble with traditional joinery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {WORKSHOP_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-alabaster-200/80 transition-all duration-300 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-alabaster-200">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl font-semibold text-espresso-900 mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-espresso-600 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
