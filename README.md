# Profesor este archivo README fue generado con Github Copilot

# CLI de Gestión de Productos

Una sencilla aplicación de línea de comandos (CLI) construida con Node.js para interactuar con la [Fake Store API](https://fakestoreapi.com) y gestionar productos.

## Características

- Listar todos los productos.
- Obtener los detalles de un producto por su ID.
- Crear un nuevo producto.
- Eliminar un producto por su ID.

## Requisitos

- [Node.js](https://nodejs.org/) (v18+ recomendado)

## Instalación

No se requieren dependencias externas. Simplemente clona o descarga el repositorio.

## Uso

Este proyecto fue desarrollado como parte del curso **Talento Tech Backend**, aplicando los conceptos aprendidos en las clases sobre **Node.js**, **módulos**, **funciones**, **fetch**, y **estructuración por capas**.

El objetivo es construir una **herramienta de línea de comandos (CLI)** capaz de gestionar productos utilizando la API pública de [FakeStoreAPI](https://fakestoreapi.com).

## 🚀 Funcionalidades principales

El programa permite realizar las siguientes operaciones desde la terminal:

| Operación     | Ejemplo de uso                                          | Descripción                                     |
| ------------- | ------------------------------------------------------- | ----------------------------------------------- |
| **GET all**   | `node index.js GET products`                            | Muestra todos los productos.                    |
| **GET by ID** | `node index.js GET products/5`                          | Muestra un producto específico por su ID.       |
| **POST**      | `node index.js POST products "Remera Azul" 300 remeras` | Crea un nuevo producto con los datos indicados. |
| **DELETE**    | `node index.js DELETE products/7`                       | Elimina un producto según su ID.                |

## 🧱 Arquitectura utilizada

El proyecto adopta una **arquitectura por capas**, inspirada en el modelo **hexagonal (ports & adapters)**, con el objetivo de mantener una separación clara de responsabilidades y facilitar la escalabilidad.

## Estructura del Proyecto

#### 1. **Capa de Presentación / Entrada (index.js)**

- Es el punto inicial del programa.
- Lee los argumentos ingresados por el usuario (`process.argv`).
- Determina qué acción ejecutar (GET, POST, DELETE).
- Llama al controlador correspondiente.

#### 2. **Capa de Aplicación (Controller)**

- Define las acciones del recurso “products”.
- Valida los parámetros y coordina la comunicación con la capa de dominio.
- Muestra los resultados o errores en consola.

#### 3. **Capa de Dominio (Service)**

- Contiene la lógica del negocio (por ejemplo: validaciones de precios o estructura del producto).
- No sabe nada de la API ni de cómo se obtienen los datos.
- Llama al repositorio cuando necesita acceder a información externa.

#### 4. **Capa de Infraestructura**

- Implementa los detalles técnicos:
  - `products.repository.js`: se comunica con la API pública FakeStore.
  - `fetch_handler.js`: centraliza el manejo de errores y respuestas de `fetch`.

#### 5. **Capa Compartida (Shared)**

- Contiene funciones genéricas que pueden ser usadas por cualquier capa, como:
  - `parseArgs()`: analiza los argumentos ingresados en la terminal.
  - `isValidId()`: valida que un ID sea numérico.
