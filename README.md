¿Qué se implementó?

Se creó un **formulario de registro de productos** en React + Vite con las siguientes características:

### Funcionalidades del Formulario

- **Campos obligatorios**: Title (Título), Price (Precio), Description (Descripción), Category (Categoría), e Image URL (URL de imagen)
- **Validaciones en tiempo real**: El formulario no permite enviar datos hasta que todos los campos estén completos y válidos
- **Mensajes de error**: Cada campo muestra un mensaje de error específico cuando está vacío o tiene un valor inválido
- **Botón deshabilitado**: El botón "Save Product" permanece deshabilitado hasta que todas las validaciones se cumplan
- **Mensaje de éxito**: Al registrar un producto exitosamente, aparece un alert de éxito y el formulario se limpia automáticamente


### Tecnologías Utilizadas

- **React 18**: Para la interfaz de usuario
- **Vite**: Como bundler y servidor de desarrollo (reemplazando Next.js)
- **Material UI**: Para los componentes de interfaz (TextField, Select, Button, Alert)
- **Bootstrap**: Para estilos adicionales (via CDN)
