export function ColorSwatch({ colors = [], selectedColor, onSelect }) {
  if (!colors.length) return null

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-espresso-700 w-24">Color:</span>
      <div className="flex items-center gap-2 flex-wrap" role="radiogroup" aria-label="Color options">
        {colors.map((color) => (
          <button
            key={color.name}
            type="button"
            role="radio"
            aria-checked={selectedColor?.name === color.name}
            aria-label={`Select ${color.name}`}
            onClick={() => onSelect?.(color)}
            className={`
              relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 transition-all duration-200
              ${selectedColor?.name === color.name
                ? "border-espressoDeep shadow-terracotta-[0_0_0_3px_rgba(158,74,43,0.3)] scale-110"
                : "border-alabaster-300 hover:border-terracotta-400 hover:scale-105"
              }
            `}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          >
            {selectedColor?.name === color.name && (
              <svg
                className="absolute inset-0 flex items-center justify-center text-white"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}