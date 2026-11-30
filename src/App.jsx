import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Header } from "./components/layout/Header"
import { Footer } from "./components/layout/Footer"
import { CartDrawer } from "./components/cart/CartDrawer"
import { CartProvider } from "./context/CartContext"
import { WishlistProvider } from "./context/WishlistContext"
import { Home } from "./pages/Home"
import { Shop } from "./pages/Shop"
import { ProductDetail } from "./pages/ProductDetail"
import { DesignServices } from "./pages/DesignServices"
import { Cart } from "./pages/Cart"
import { Checkout } from "./pages/Checkout"
import { Wishlist } from "./pages/Wishlist"
import { NotFound } from "./pages/NotFound"

function App() {
  const [isCartOpen, setIsCartOpen] = React.useState(false)

  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Header onOpenCart={setIsCartOpen} />
            <main className="flex-1 pt-18">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/shop/:category" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/design-services" element={<DesignServices />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          </div>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  )
}

import React from "react"

export default App