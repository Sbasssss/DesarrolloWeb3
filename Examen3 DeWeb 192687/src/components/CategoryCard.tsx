interface Category {
  id: number
  // Identificador numérico único de la categoría.

  name: string
  // Nombre visible de la categoría.

  image: string
  // URL de la imagen asociada a la categoría.
}

export function CategoryCard({ category }: { category: Category }) {
  // Componente React que recibe un objeto "category" con la estructura Category.

  const imageUrl = category.image?.replace(/['"]/g, "") || "/abstract-categories.png"
  // Limpia la URL eliminando comillas simples o dobles si existen.
  // Si no existe la imagen, usa una imagen por defecto '/abstract-categories.png'.

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      {/* Contenedor principal de la tarjeta con estilos Tailwind para apariencia y sombras */}

      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        {/* Contenedor de la imagen con altura fija (h-64) y fondo gris por si la imagen tarda */}

        <img
          src={imageUrl || "/placeholder.svg"}
          // Imagen principal: usa la URL limpia o un placeholder de fallback.

          alt={category.name}
          // Texto alternativo para accesibilidad.

          className="w-full h-full object-cover"
          // Hace que la imagen cubra todo el contenedor sin deformarse.

          onError={(e) => {
            e.currentTarget.src = "/abstract-categories.png"
          }}
          // Si la imagen falla al cargar, asigna una imagen por defecto.
        />
      </div>

      <div className="p-4">
        {/* Contenedor del texto */}

        <h3 className="text-2xl font-bold text-gray-900">{category.name}</h3>
        {/* Nombre de la categoría con estilos de fuente y tamaño */}
      </div>
    </div>
  )
}
