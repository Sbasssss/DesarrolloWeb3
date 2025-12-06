"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/Header"
import { Sidebar } from "@/components/Sidebar"
import { ProductCard } from "@/components/ProductCard"
import { CategoryCard } from "@/components/CategoryCard"
import { UserCard } from "@/components/UserCard"
import { Formulario } from "@/components/Formulario"

export default function Page() {
  const [activeTab, setActiveTab] = useState("products")
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  // Cargar datos de la API cuando cambia la pestaña
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        if (activeTab === "products") {
          const response = await fetch("https://api.escuelajs.co/api/v1/products?limit=12")
          const data = await response.json()
          setProducts(data)
        } else if (activeTab === "categories") {
          const response = await fetch("https://api.escuelajs.co/api/v1/categories")
          const data = await response.json()
          setCategories(data)
        } else if (activeTab === "users") {
          const response = await fetch("https://api.escuelajs.co/api/v1/users?limit=12")
          const data = await response.json()
          setUsers(data)
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (activeTab !== "formulario") {
      fetchData()
    } else {
      setLoading(false)
    }
  }, [activeTab])

  // Renderizar contenido según la pestaña activa
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-lg">Cargando...</p>
          </div>
        </div>
      )
    }

    switch (activeTab) {
      case "products":
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )

      case "categories":
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((category: any) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        )

      case "users":
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Users</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {users.map((user: any) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </div>
        )

      case "formulario":
        return <Formulario />

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-8">{renderContent()}</main>
      </div>
    </div>
  )
}
