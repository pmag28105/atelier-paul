import { useWishlistStore } from "../../context/WishlistContext"
import { useCartStore } from "../../context/CartContext"
import { siteConfig } from "../../config/siteConfig"
import { Link } from "react-router-dom"
import { useEffect } from "react"

export function Footer() {
  useEffect(() => {
    document.body.style.overflow = "auto"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  const { items: cartItems, itemCount: cartCount } = useCartStore()
  const { items: wishlistItems, wishlistCount } = useWishlistStore()

  return (
    <footer className="mt-auto py-16 border-t border-alabaster-200 bg-alabaster-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          <div className="md:col-span-2">
            <h3 className="font-display text-xl font-semibold text-espresso-900 mb-6">
              Atelier Paul
            </h3>
            <p className="text-espresso-600 text-sm leading-relaxed">
              Handcrafted modern furniture designed and built in our North Carolina
              workshop. Quality pieces for contemporary living.
            </p>
            <div className="flex gap-4 mt-6">
              <Link
                href="https://instagram.com/atelierpaul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-espresso-700 hover:text-terracotta-600 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.203 0 3.583.052 3.868.146 1.195.389 3.048 1.36 3.048 3.948 0 2.588-.727 4.757-2.062 6.552.568.344 1.206.572 2.018.572s1.45-.228 2.018-.572c1.335-1.795 2.062-4.005 2.062-6.552 0-2.59-.85-3.561-2.062-3.948-.017-1.177-.047-2.193-.146-3.948C15.583 2.163 14.232 2.163 12 2.163zM12 6.458a5.514 5.514 0 1 0 0 11 5.514 5.514 0 0 0 0-11z" />
                </svg>
                Instagram
              </Link>
              <Link
                href="https://pinterest.com/atelierpaul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-espresso-700 hover:text-terracotta-600 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.88 18.088c-.509.15-1.031.223-1.566.23-.535.006-.993-.043-1.424-.131-.273-.06-.45-.127-.595-.157-.144-.03-.23-.08-.23.028 0 .07.04.12.094l.005.023c3.604-.584 6.045-2.41 6.045-6.528 0-2.055-.926-3.531-2.602-4.397-.495-.36-.913-.52-1.323-.52-.614 0-1.176.067-1.691.188-.515.125-.838.338-1.042.764-.203.425-.345.894-.345 1.364 0 1.219.394 1.923.982 2.382.407.324.934.544 1.58.553.649.008 1.293.01 1.95.01s1.304-.008 1.95-.01c.206-.427.348-.845.348-1.293 0-1.145-.415-1.532-1.06-1.792-.435-.156-1.03-.233-1.801-.158-.533.053-.798.165-.851.248-.053.083-.08.159-.08.182 0 .338.07.558.203.51.275.78.504 1.14.52.537.02 1.02.003 1.51.005.02.001.034.003.056.003.02.001.036.001.056 0.034.55.055.85.075.59.119.45.206.82.253 1.144.137.446-.18 8.497-5.482 11.206-8.264.185-.2.24-.42.197-.754-.047-.323-.32-.64-.56-.89-.24-.25-.49-.41-.72-.49-.23-.08-.41-.14-.55-.14s-.32.06-.55.14c-.07.21-.22.41-.56.56-.34.15-.51.37-.56.675a11.842 11.842 0 0 0-.565 2.237c0 1.328.108 2.491.288 3.527.14.75.32 1.516.482 2.177.15.64.3 1.248.48 1.761.481.342 0 .621.03.885.076.52.087.82.145 1.187.145.528 0 1.05-.14.911-.472-.168-.406-.28-.803-.29-1.208-.017-.814-.196-1.253-.623-.226-.585-.55-1.15-.75-1.603-.32-.726-.65-1.435-.976-2.167a11.787 11.787 0 0 0-1.191-3.571zM12 7.068a5.217 5.217 0 1 1 0 10.434 5.217 5.217 0 0 1 0-10.434z" />
                </svg>
                Pinterest
              </Link>
            </div>
          </div>

          <nav className="space-y-6">
            <h4 className="font-display font-semibold text-espresso-900 mb-4">Shop</h4>
            <ul className="space-y-3 text-espresso-600 text-sm">
              <li>
                <Link to="/shop/living-room" className="underline hover:text-terracotta-600 transition-colors">
                  Living Room
                </Link>
              </li>
              <li>
                <Link to="/shop/bedroom" className="underline hover:text-terracotta-600 transition-colors">
                  Bedroom
                </Link>
              </li>
              <li>
                <Link to="/shop/dining-tables" className="underline hover:text-terracotta-600 transition-colors">
                  Dining &amp; Tables
                </Link>
              </li>
              <li>
                <Link to="/shop/office" className="underline hover:text-terracotta-600 transition-colors">
                  Office
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="space-y-6">
            <h4 className="font-display font-semibold text-espresso-900 mb-4">Resources</h4>
            <ul className="space-y-3 text-espresso-600 text-sm">
              <li>
                <Link to="/design-services" className="underline hover:text-terracotta-600 transition-colors">
                  Design Services
                </Link>
              </li>
              <li>
                <Link href="https://www.atelierpaul.com/design-guides" target="_blank" rel="noopener noreferrer" className="underline hover:text-terracotta-600 transition-colors">
                  Design Guides
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="space-y-6">
            <h4 className="font-display font-semibold text-espresso-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-espresso-600 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-terracotta-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 16.923a1.55 1.55 0 0 1-.441 1.307l-.288.055c-.083.015-.17.02-.258.012-.516-.16-1.07-.515-1.478-1.016-.374-.482-.476-.999-.383-1.468.083-.436.213-.81.425-1.113.376a4.996 4.996 0 0 0-1.585-.066l-.105-.005-.041-.16a4.993 4.993 0 0 0-1.223-.687l-.09-.138a1.55 1.55 0 0 1-.377-.668l-.005-.162c.164-.615.478-1.23.784-1.737.15-.24.235-.49.235-.759 0-.24-.054-.45-.13-.63-.215-.51-.47-.78-.628-.78-.186 0-.35.08-.48.175l.005.08.005.083c0 .14.032.273.097.394.113.162.275.239.47.225a3.998 3.998 0 0 0 .697-.385l.087-.138c.184-.286.324-.55.425-.756.12-.246.22-.47.275-.67.148-.546.3-1.01.523-1.361.554-.43.043-.83.058-1.18.058-.341 0-.66-.017-.97-.051-.3-.034-.65-.1-.95-.156l-.003-.164c-1.18-.336-2.19-1.083-2.95-1.886-.507-.473-.878-.97-1.123-1.457-.245-.486-.356-.996-.326-1.49.023-.432.061-.833.061-1.217 0-.342-.017-.656-.05-.948-.136a13.977 13.977 0 0 1-.565-1.955l-.016-.158c0-.516.077-.999.206-1.44.137-.477.297-.93.48-1.34.31-.53.55-.98.997-1.34 1.304-.396.827-.665 1.29-.842.92-.234.326-.393.604-.44 1.002-.06.533-.074.889-.14 1.328-.105.33-.24.582-.48.75-.31.227-.59.37-1.03.37-1.177-.026-.542-.028-.802-.002-1.062.018-.166.141-.297.21-.397.297a11.893 11.893 0 0 1-1.11 1.853c-.04.3-.057.552-.057.785 0 .199.033.35.098.45.093.177.29.265.53.265.27 0 .488-.11.667-.317a7.293 7.293 0 0 1 .613-1.499l.005-.127.005-.055zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                </svg>
                {siteConfig.contact.phone}
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="underline hover:text-terracotta-600 transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-12 border-t border-alabaster-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-espresso-500">
          <p className="font-sans font-medium text-espresso-700">© {new Date().getFullYear()} Atelier Paul. All rights reserved.</p>
          <div className="flex gap-4">
            <Link
              href="https://www.atelierpaul.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-espresso-500 hover:text-terracotta-600 transition-colors"
            >
              Terms
            </Link>
            <Link
              href="https://www.atelierpaul.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-espresso-500 hover:text-terracotta-600 transition-colors"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
