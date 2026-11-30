import { Link, useNavigate } from "react-router-dom"
import { useCartStore } from "../context/CartContext"
import { formatPrice } from "../utils/format"
import { Button } from "../components/ui/Button"
import { ArrowLeft, ArrowRight } from "lucide-react"

export function Cart() {
  const { items, itemCount, totalPrice, removeItem, clearCart } = useCartStore()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-32">
        <div className="text-center max-w-lg">
          <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
            Cart
          </p>
          <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
            Your cart is empty
          </h1>
          <p className="text-espresso-600 mb-8">
            Browse the collection and find something beautiful for your space.
          </p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-alabaster-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-5xl font-display font-semibold text-espresso-900">
            Shopping Cart
          </h1>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-espresso-600 hover:text-terracotta-600 transition-colors font-sans text-sm"
            >
              Clear Cart
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <ul className="space-y-6">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.color?.name || "default"}`}
                  className="bg-white rounded-xl shadow-card p-6 flex gap-6"
                >
                  <Link to={`/product/${item.id}`}>
                    <div className="w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-alabaster-100">
                      <img
                        src={item?.image}
                        alt={item?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-display text-xl font-semibold text-espresso-900 hover:text-terracotta-600 transition-colors">
                        {item?.name}
                      </h3>
                    </Link>
                    {item?.color && (
                      <p className="text-sm text-espresso-500 capitalize">{item.color.name}</p>
                    )}
                    <p className="font-display text-2xl font-semibold text-espresso-900 mt-2">
                      {formatPrice(item?.price)}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-alabaster-300 rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            removeItem(`${item.id}-${item.color?.name || "default"}`)
                          }
                          className="p-2 hover:bg-alabaster-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="px-4 text-espresso-900 font-medium">
                          {item?.quantity}
                        </span>
                        <button
                          onClick={() =>
                            removeItem(`${item.id}-${item.color?.name || "default"}`)
                          }
                          className="p-2 hover:bg-alabaster-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(`${item.id}-${item.color?.name || "default"}`)}
                        className="text-sm text-espresso-400 hover:text-terracotta-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-card p-8 h-fit">
            <h2 className="text-2xl font-display font-semibold text-espresso-900 mb-6">
              Order Summary
            </h2>
            <div className="space-y-3 text-espresso-600 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{totalPrice > 2000 ? "Free" : "Calculated at checkout"}</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-alabaster-200 font-semibold text-espresso-900">
                <span>Total</span>
                <span className="font-display text-2xl">{formatPrice(totalPrice)}</span>
              </div>
            </div>
            <Button size="lg" className="w-full mb-3" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Link to="/shop" className="w-full inline-flex items-center justify-center gap-2 text-espresso-600 hover:text-terracotta-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}