interface User {
  id: number
  // Identificador único del usuario.

  name: string
  // Nombre del usuario.

  email: string
  // Correo electrónico del usuario.

  avatar: string
  // URL de la imagen de avatar del usuario.

  role: string
  // Rol del usuario (admin, customer, etc.).
}

export function UserCard({ user }: { user: User }) {
  // Componente que recibe un objeto "user" con la estructura definida arriba.

  const imageUrl = user.avatar?.replace(/['"]/g, "") || "/abstract-geometric-shapes.png"
  // Limpia la URL del avatar removiendo comillas simples o dobles.
  // Si no hay avatar válido, usa una imagen por defecto.

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Contenedor principal de la tarjeta con estilos:
          - Fondo blanco
          - Bordes redondeados
          - Sombra
          - Efecto de sombra más fuerte al pasar el mouse */}

      <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
        {/* Contenedor de la imagen con:
            - Altura fija
            - Fondo gris para cuando no carga la imagen
            - overflow-hidden para evitar que la imagen se salga del marco */}

        <img
          src={imageUrl || "/placeholder.svg"}
          // Imagen principal, usa la URL limpia o un placeholder.

          alt={user.name}
          // Texto alternativo accesible con el nombre del usuario.

          className="w-full h-full object-cover"
          // La imagen cubre todo el contenedor sin deformarse.

          onError={(e) => {
            e.currentTarget.src = "/diverse-avatars.png"
          }}
          // Si falla la carga de la imagen, se coloca un avatar genérico.
        />
      </div>

      <div className="p-4">
        {/* Contenedor del contenido textual */}

        <h3 className="text-xl font-bold text-gray-900 mb-2">{user.name}</h3>
        {/* Nombre del usuario en texto grande y negrita */}

        <p className="text-gray-600 text-sm mb-2">{user.email}</p>
        {/* Correo del usuario con estilo más suave */}

        <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded">
          {user.role || "User"}
        </div>
        {/* Badge mostrando el rol del usuario. Si no existe, muestra "User". */}
      </div>
    </div>
  )
}
