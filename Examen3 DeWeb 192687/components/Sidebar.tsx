"use client"

import { Package, FolderOpen, Users, FileText } from "lucide-react"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderOpen },
    { id: "users", label: "Users", icon: Users },
    { id: "formulario", label: "Formulario", icon: FileText },
  ]

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-lg">
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-colors ${
                activeTab === item.id
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon size={24} />
              <span className="text-lg font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
