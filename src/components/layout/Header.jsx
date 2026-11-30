import { useState } from "react"
import { useWishlistStore } from "../../context/WishlistContext"
import { useCartStore } from "../../context/CartContext"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { siteConfig } from "../../config/siteConfig"
import { X, Menu, ShoppingCart, Heart } from "lucide-react"

const NAV_LINKS = [
  { label: "Living Room", href: "/shop/living-room" },
  { label: "Bedroom", href: "/shop/bedroom" },
  { label: "Dining & Tables", href: "/shop/dining-tables" },
  { label: "Office", href: "/shop/office" },
  { label: "Lighting", href: "/shop/lighting" },
  { label: "Rugs & Decor", href: "/shop/rugs-decor" },
  { label: "Design Services", href: "/design-services" },
]

export function Header({ onOpenCart }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { itemCount: cartCount } = useCartStore()
  const { wishlistCount } = useWishlistStore()

  const goToCart = () => {
    setMobileMenuOpen(false)
    if (onOpenCart) {
      onOpenCart(true)
    } else {
      navigate("/cart")
    }
  }

  const goToWishlist = () => {
    setMobileMenuOpen(false)
    navigate("/wishlist")
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-alabaster-50 border-b border-alabaster-200 shadow-soft">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-display font-semibold text-espresso-900 hover:text-terracotta-600 transition-colors"
            aria-label="Atelier Paul — Home"
          >
            Atelier Paul
          </Link>

          <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-espresso-900 font-sans font-medium text-sm transition-colors hover:text-terracotta-600 whitespace-nowrap"
                aria-label={link.label}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={goToWishlist}
              className="relative p-3 rounded-full hover:bg-alabaster-100 transition-colors"
              aria-label="View wishlist"
            >
              <Heart className="w-6 h-6 text-espresso-700 hover:text-terracotta-600 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-terracotta-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={goToCart}
              className="relative p-3 rounded-full hover:bg-alabaster-100 transition-colors"
              aria-label="View shopping cart"
            >
              <ShoppingCart className="w-6 h-6 text-espresso-700 hover:text-terracotta-600 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-terracotta-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-3 rounded-full hover:bg-alabaster-100 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6 text-espresso-700" />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-alabaster-50/90 backdrop-blur-sm animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            className="fixed inset-0 top-0 right-0 h-full w-64 z-50 bg-alabaster-100 shadow-elevated animate-slideInRight flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between p-6 border-b border-alabaster-200">
              <span className="font-display text-2xl font-semibold text-espresso-900">
                Atelier Paul
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 bg-alabaster-50 rounded-full hover:bg-alabaster-200 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-espresso-700" />
              </button>
            </div>

            <nav className="flex-1 py-8 px-6 flex flex-col gap-2 overflow-y-auto" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-display font-semibold text-espressoDeep py-3 border-b border-alabaster-200 transition-colors ${
                    location.pathname === link.href
                      ? "text-terracotta-600"
                      : "hover:text-terracotta-600"
                  }`}
                  aria-label={link.label}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="p-6 border-t border-alabaster-200">
              <p className="text-sm font-sans text-espresso-500 mb-2">
                {siteConfig.contact.phone}
              </p>
              <p className="text-sm font-sans text-espresso-500">
                {siteConfig.contact.email}
              </p>
            </div>
          </aside>
        </>
      )}
    </>
  )
}
