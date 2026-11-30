import { X, Minus, Plus, Trash2 } from "lucide-react"
import { useCartStore } from "../../context/CartContext"
import { formatPrice } from "../../utils/format"
import { Button } from "../ui/Button"
import { Link, useNavigate } from "react-router-dom"

export function CartDrawer({ isOpen, onClose }) {
  const { items, removeItem, clearCart, totalPrice, itemCount } = useCartStore()
  const navigate = useNavigate()

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleCheckout = () => {
    onClose()
    navigate("/checkout")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
    >
      <div className="fixed inset-0 bg-espressoDeep/50 backdrop-blur-sm animate-fadeIn" />

      <aside
        className="relative w-full max-w-md h-full bg-white shadow-elevated animate-slideUp flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-6 border-b border-alabaster-200">
          <h2 id="cart-title" className="font-display text-2xl font-semibold text-espresso-900">
            Shopping Cart
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-alabaster-100 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-espresso-700" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <svg className="w-16 h-16 text-alabaster-400 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <p className="text-espresso-600 mb-2">Your cart is empty</p>
              <p className="text-espresso-400 text-sm">Add something beautiful to get started</p>
            </div>
          ) : (
            <>
              <ul className="space-y-6" role="list" aria-label="Cart items">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.color?.name || "default"}`}
                    className="flex gap-4 relative"
                  >
                    <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-alabaster-100">
                      <img
                        src={item?.image}
                        alt={item?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans font-semibold text-espresso-900 truncate">
                        {item?.name}
                      </h3>
                      {item?.color && (
                        <p className="text-sm text-espresso-500 capitalize">
                          {item.color.name}
                        </p>
                      )}
                      <p className="font-display text-lg font-semibold text-espresso-900 mt-1">
                        {formatPrice(item?.price)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-alabaster-300 rounded-lg overflow-hidden">
                          <button
                            onClick={() =>
                              removeItem(`${item.id}-${item.color?.name || "default"}`)
                            }
                            className="p-2 hover:bg-alabaster-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-espresso-700" />
                          </button>
                          <span className="px-3 text-espresso-900 font-medium">
                            {item?.quantity}
                          </span>
                          <button
                            onClick={() =>
                              removeItem(`${item.id}-${item.color?.name || "default"}`)
                            }
                            className="p-2 hover:bg-alabaster-100 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-espresso-700" />
                          </button>
                        </div>
                        <button
                          onClick={() =>
                            removeItem(`${item.id}-${item.color?.name || "default"}`)
                          }
                          className="ml-auto p-2 text-espresso-400 hover:text-terracotta-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-alabaster-200">
                <div className="flex justify-between text-espresso-700 mb-2">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-espresso-700 mb-2">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {totalPrice > 2000 ? "Free" : "Calculated at checkout"}
                  </span>
                </div>
                <div className="flex justify-between text-espresso-900 font-display text-xl font-semibold pt-4 border-t border-alabaster-200">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <footer className="p-6 border-t border-alabaster-200 space-y-3">
          <Button
            className="w-full"
            size="default"
            onClick={handleCheckout}
            disabled={items.length === 0}
          >
            Proceed to Checkout
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            size="default"
            onClick={onClose}
            disabled={items.length === 0}
          >
            Continue Shopping
          </Button>
        </footer>
      </aside>
    </div>
  )
}

import React from "react"