import { createContext, useContext, useReducer, useMemo } from "react"

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product } = action
      const key = product.id + (product.color?.name || "default")
      const existing = state.find(
        (item) => item.id + (item.color?.name || "default") === key
      )
      if (existing) {
        return state.map((item) =>
          item.id + (item.color?.name || "default") === key
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        )
      }
      return [...state, { ...product, quantity: product.quantity || 1 }]
    }
    case "REMOVE_ITEM": {
      return state.filter(
        (item) => item.id + (item.color?.name || "default") !== action.key
      )
    }
    case "CLEAR_CART":
      return []
    case "SET_ITEMS":
      return action.items
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [])

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    return {
      items,
      itemCount,
      totalPrice,
      addItem: (product) => dispatch({ type: "ADD_ITEM", product }),
      removeItem: (key) => dispatch({ type: "REMOVE_ITEM", key }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCartStore() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCartStore must be used within CartProvider")
  return ctx
}