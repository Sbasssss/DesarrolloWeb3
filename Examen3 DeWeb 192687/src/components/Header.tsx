export function Header() {
  // Declaración de un componente funcional de React llamado "Header".

  return (
    // El componente devuelve estructura JSX.

    <header className="bg-blue-600 text-white px-8 py-4 shadow-md">
      {/* Etiqueta <header> usada para contenido de encabezado.
          - bg-blue-600: fondo azul.
          - text-white: texto blanco.
          - px-8: padding horizontal.
          - py-4: padding vertical.
          - shadow-md: sombra para dar relieve. */}

      <h1 className="text-2xl font-bold">192687 - SEBASTIAN OBREGON</h1>
      {/* Título principal del encabezado.
          - text-2xl: tamaño grande de texto.
          - font-bold: texto en negrita.
          - Contenido: nombre y código, mostrado como encabezado. */}
    </header>
  )
}
