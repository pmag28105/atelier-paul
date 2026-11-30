import { Link } from "react-router-dom"

export function NotFound() {
  return (
    <div className="min-h-screen bg-alabaster-50 flex items-center justify-center px-6 py-32">
      <div className="text-center max-w-lg">
        <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
          404
        </p>
        <h1 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
          Page not found
        </h1>
        <p className="text-espresso-600 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  )
}