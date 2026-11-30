import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useCartStore } from "../context/CartContext"
import { siteConfig } from "../config/siteConfig"
import { formatPrice } from "../utils/format"
import { Button } from "../components/ui/Button"
import { CreditCard, Lock } from "lucide-react"

export function Checkout() {
  const { items, totalPrice } = useCartStore()
  const navigate = useNavigate()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "NC",
    zip: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-lg">
          <div className="w-20 h-20 mx-auto bg-terracotta-50 rounded-full flex items-center justify-center mb-8">
            <svg className="w-10 h-10 text-terracotta-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
            Thank you for your order!
          </h1>
          <p className="text-espresso-600 mb-8">
            Your order has been placed successfully. A confirmation has been sent
            to your email. Your furniture will be delivered to your showroom in
            North Carolina.
          </p>
          <button
            onClick={() => navigate("/")}
            className="btn-primary"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-lg">
          <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
            Nothing to check out
          </h1>
          <p className="text-espresso-600 mb-8">
            Your cart is empty. Add something beautiful before checking out.
          </p>
          <Link to="/shop" className="btn-primary">
            Browse the Collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alabaster-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-espresso-900 mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-xl shadow-card p-8">
              <h2 className="text-2xl font-display font-semibold text-espresso-900 mb-6">
                Contact &amp; Shipping
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      required
                      value={form.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      required
                      value={form.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                    Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    required
                    value={form.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      State
                    </label>
                    <input
                      id="state"
                      name="state"
                      required
                      value={form.state}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      ZIP
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      required
                      value={form.zip}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-card p-8">
              <h2 className="text-2xl font-display font-semibold text-espresso-900 mb-6">
                Payment
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                    Card Number
                  </label>
                  <input
                    id="cardNumber"
                    name="cardNumber"
                    type="text"
                    required
                    value={form.cardNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cardExpiry" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Expiry
                    </label>
                    <input
                      id="cardExpiry"
                      name="cardExpiry"
                      required
                      value={form.cardExpiry}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="cardCvc" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      CVC
                    </label>
                    <input
                      id="cardCvc"
                      name="cardCvc"
                      required
                      value={form.cardCvc}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    />
                  </div>
                </div>
                <Button type="submit" size="lg" className="w-full">
                  <Lock className="w-5 h-5" />
                  Place Order — {formatPrice(totalPrice)}
                </Button>
              </div>
            </div>
          </form>

          <div className="bg-white rounded-xl shadow-card p-8 h-fit">
            <h2 className="text-2xl font-display font-semibold text-espresso-900 mb-6">
              Order Summary
            </h2>
            <ul className="space-y-4 mb-6">
              {items.map((item) => (
                <li key={`${item.id}-${item.color?.name || "default"}`} className="flex justify-between text-sm text-espresso-600">
                  <span>
                    {item?.name} {item?.color ? `(${item.color.name})` : ""} × {item?.quantity}
                  </span>
                  <span>{formatPrice(item?.price * item?.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-alabaster-200 pt-6">
              <div className="flex justify-between text-espresso-600">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-espresso-600">
                <span>Shipping</span>
                <span>{totalPrice > 2000 ? "Free" : "Calculated at checkout"}</span>
              </div>
              <div className="flex justify-between font-semibold text-espresso-900 pt-3 border-t border-alabaster-200 text-lg">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <div className="mt-8 p-6 bg-alabaster-50 rounded-xl border border-alabaster-200">
              <h3 className="font-sans font-semibold text-espresso-900 mb-3">
                <CreditCard className="w-4 h-4 inline mr-2 text-terracotta-600" />
                Delivery
              </h3>
              <p className="text-sm text-espresso-600 mb-2">
                <strong>Free White-Glove Delivery</strong> for orders over $2,000.
              </p>
              <p className="text-sm text-espresso-600">
                {siteConfig.showroom.address}, {siteConfig.showroom.city}, {siteConfig.showroom.state} {siteConfig.showroom.zip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
