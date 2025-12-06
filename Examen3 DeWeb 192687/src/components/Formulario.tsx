"use client"

import type React from "react"

import { useState } from "react"
// Componente de formulario que maneja nombre y valor con validación.

export function Formulario() {
  // Estados para los campos del formulario
  const [nombre, setNombre] = useState("")
  const [valor, setValor] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({ nombre: "", valor: "" })

  // Función para validar el formulario
  const validateForm = () => {
    const newErrors = { nombre: "", valor: "" }
    let isValid = true

    // Validar nombre
    if (nombre.trim() === "") {
      newErrors.nombre = "El nombre es requerido"
      isValid = false
    } else if (nombre.length < 3) {
      newErrors.nombre = "El nombre debe tener al menos 3 caracteres"
      isValid = false
    }

    // Validar valor
    if (valor <= 0) {
      newErrors.valor = "El valor debe ser mayor a 0"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  // Función para manejar el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      setSubmitted(true)
      console.log("Formulario enviado:", { nombre, valor })

      // Resetear el formulario después de 2 segundos
      setTimeout(() => {
        setSubmitted(false)
        setNombre("")
        setValor(0)
        setErrors({ nombre: "", valor: "" })
      }, 2000)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Formulario de Registro</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo de Nombre */}
          <div className="space-y-2">
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
              Nombre
            </label>
            <input
              name="nombre"
              id="nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.nombre ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
              }`}
              placeholder="Ingresa tu nombre"
            />
            {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
          </div>

          {/* Campo de Valor */}
          <div className="space-y-2">
            <label htmlFor="valor" className="block text-sm font-medium text-gray-700">
              Valor
            </label>
            <input
              name="valor"
              id="valor"
              type="number"
              value={valor}
              onChange={(e) => setValor(Number(e.target.value))}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.valor ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"
              }`}
              placeholder="Ingresa un valor"
              min="0"
              step="0.01"
            />
            {errors.valor && <p className="text-red-500 text-sm mt-1">{errors.valor}</p>}
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Enviar Formulario
          </button>

          {/* Mensaje de éxito */}
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
              <p className="font-semibold">¡Formulario enviado exitosamente!</p>
              <p className="text-sm mt-1">
                Nombre: {nombre} | Valor: ${valor.toFixed(2)}
              </p>
            </div>
          )}
        </form>

        {/* Vista previa de los datos */}
        {nombre || valor > 0 ? (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Vista Previa</h3>
            <div className="space-y-1 text-sm text-gray-700">
              <p>
                <span className="font-medium">Nombre:</span> {nombre || "(vacío)"}
              </p>
              <p>
                <span className="font-medium">Valor:</span> ${valor.toFixed(2)}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
