interface Category {
  id: number
  name: string
  image: string
}

export function CategoryCard({ category }: { category: Category }) {
  const imageUrl = category.image?.replace(/['"]/g, "") || "/placeholder.svg?height=256&width=256"

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={category.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "/abstract-categories.png"
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="text-2xl font-bold text-gray-900">{category.name}</h3>
      </div>
    </div>
  )
}
