export function Button({
  children,
  variant = "primary",
  size = "default",
  className = "",
  disabled = false,
  loading = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-sans font-semibold transition-all duration-300 rounded-full disabled:opacity-50 disabled:pointer-events-none active:scale-95 whitespace-nowrap"

  const variants = {
    primary: "bg-espressoDeep text-white hover:bg-terracotta-600 hover:shadow-terracotta-[0_0_20px_rgba(158,74,43,0.4)]",
    secondary: "bg-transparent border-2 border-espressoDeep text-espressoDeep hover:bg-espressoDeep hover:text-white",
    outline: "bg-transparent border-2 border-alabaster-300 text-espresso-700 hover:border-espressoDeep hover:text-espressoDeep",
    ghost: "text-terracotta-600 hover:text-terracotta-700 hover:bg-terracotta-50",
    destructive: "bg-terracotta-600 text-white hover:bg-terracotta-700",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    default: "px-8 py-4 text-base",
    lg: "px-10 py-5 text-lg",
    icon: "p-3",
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : (
        children
      )}
    </button>
  )
}