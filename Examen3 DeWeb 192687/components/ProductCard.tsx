interface Product {
  id: number
  title: string
  price: number
  description: string
  images: string[]
  category: {
    name: string
  }
}

export function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images?.[0]?.replace(/['"]/g, "") || "/placeholder.svg?height=256&width=256"

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "/diverse-products-still-life.png"
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{product.title}</h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{product.description}</p>

        <div className="mb-3">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded">
            {product.category?.name || "Uncategorized"}
          </span>
        </div>

        <div className="text-2xl font-bold text-gray-900">${product.price?.toFixed(2) || "N/A"}</div>
      </div>
    </div>
  )
}
