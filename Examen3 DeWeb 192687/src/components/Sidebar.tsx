"use client"

import { Package, FolderOpen, Users, FileText } from "lucide-react"
// Importa íconos desde lucide-react para usarlos en el menú lateral.

interface SidebarProps {
  activeTab: string
  // La pestaña actualmente seleccionada en el sidebar.

  setActiveTab: (tab: string) => void
  // Función que permite cambiar la pestaña activa.
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  // Componente Sidebar que recibe el estado de la pestaña activa y la función para actualizarlo.

  const menuItems = [
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderOpen },
    { id: "users", label: "Users", icon: Users },
    { id: "formulario", label: "Formulario", icon: FileText },
  ]
  // Lista de elementos del menú, cada uno con:
  // - id: identificador único
  // - label: texto a mostrar
  // - icon: ícono correspondiente

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-lg">
      {/* Barra lateral de ancho 64, borde derecho y sombra */}

      <nav className="mt-8">
        {/* Contenedor del menú con margen superior */}

        {menuItems.map((item) => {
          // Itera sobre cada ítem del menú.

          const Icon = item.icon
          // Guarda el componente del ícono para poder renderizarlo dinámicamente.

          return (
            <button
              key={item.id}
              // Llave única requerida por React en listas.

              onClick={() => setActiveTab(item.id)}
              // Cambia la pestaña activa cuando se hace clic.

              className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-colors ${
                activeTab === item.id
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : // Estilos cuando la pestaña está activa:
                    // - Fondo azul claro
                    // - Texto azul
                    // - Borde izquierdo azul indicando selección
                    "text-gray-700 hover:bg-gray-50"
                // Estilos cuando NO está activa:
                // - Texto gris
                // - Fondo gris claro al pasar el mouse
              }`}
            >
              <Icon size={24} />
              {/* Renderiza el ícono del menú, tamaño 24px */}

              <span className="text-lg font-medium">{item.label}</span>
              {/* Texto del menú con tamaño grande y peso medio */}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
