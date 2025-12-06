interface Product {
  id: number
  // Identificador único del producto.

  title: string
  // Nombre o título del producto.

  price: number
  // Precio del producto.

  description: string
  // Descripción detallada del producto.

  images: string[]
  // Arreglo de URLs de imágenes del producto.

  category: {
    name: string
    // Nombre de la categoría a la que pertenece el producto.
  }
}

export function ProductCard({ product }: { product: Product }) {
  // Componente React que recibe un objeto "product" con la estructura definida arriba.

  const imageUrl = product.images?.[0]?.replace(/['"]/g, "") || "/diverse-products-still-life.png"
  // Obtiene la primera imagen del arreglo.
  // Limpia comillas si vienen en la URL.
  // Si no existe una imagen válida, usa una imagen por defecto.

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Contenedor principal de la tarjeta con fondo blanco, bordes redondeados
          y sombras que aumentan al pasar el mouse. */}

      {/* Image Container */}
      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        {/* Contenedor de la imagen con altura fija (h-64), ancho completo,
            y fondo gris mientras se carga la imagen. */}

        <img
          src={imageUrl || "/placeholder.svg"}
          // URL de la imagen principal o un placeholder.

          alt={product.title}
          // Texto alternativo accesible con el título del producto.

          className="w-full h-full object-cover"
          // Hace que la imagen cubra todo el área sin deformarse.

          onError={(e) => {
            e.currentTarget.src = "/diverse-products-still-life.png"
          }}
          // Si ocurre un error al cargar la imagen, se reemplaza por una imagen por defecto.
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Contenedor del texto */}

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
        {/* Nombre del producto en texto grande.
            line-clamp-2 evita que pase de 2 líneas. */}

        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{product.description}</p>
        {/* Muestra la descripción y la limita a 3 líneas. */}

        {/* Category Badge */}
        <div className="mb-3">
          {/* Contenedor del badge de categoría */}

          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded">
            {product.category?.name || "Uncategorized"}
          </span>
          {/* Badge visual mostrando la categoría del producto.
              Si no existe, muestra "Uncategorized". */}
        </div>

        {/* Price */}
        <div className="text-2xl font-bold text-gray-900">${product.price?.toFixed(2) || "N/A"}</div>
        {/* Muestra el precio del producto con dos decimales. */}
      </div>
    </div>
  )
}
