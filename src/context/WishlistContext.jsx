import { createContext, useContext, useReducer, useMemo } from "react"

const WishlistContext = createContext(null)

function wishlistReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_WISHLIST": {
      const { product } = action
      const exists = state.find((item) => item.id === product.id)
      if (exists) {
        return state.filter((item) => item.id !== product.id)
      }
      return [...state, { ...product }]
    }
    case "SET_ITEMS":
      return action.items
    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.productId)
    default:
      return state
  }
}

export function WishlistProvider({ children }) {
  const [items, dispatch] = useReducer(wishlistReducer, [])

  const value = useMemo(() => {
    return {
      items,
      wishlistCount: items.length,
      toggleWishlist: (product) =>
        dispatch({ type: "TOGGLE_WISHLIST", product }),
      removeFromWishlist: (productId) =>
        dispatch({ type: "REMOVE_ITEM", productId }),
    }
  }, [items])

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlistStore() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlistStore must be used within WishlistProvider")
  return ctx
}