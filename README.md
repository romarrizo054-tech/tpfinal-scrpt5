

# 🌎 Gestión de Países de América Hispanohablantes

Este proyecto es una aplicación web Full Stack desarrollada como Trabajo Final. El sistema consume datos de una API externa, filtra los países de América que hablan español, procesa la información y la persiste en una base de datos MongoDB para su gestión a través de un Dashboard interactivo.


## 🛠️ Tecnologías Utilizadas

* **Backend:** Node.js, Express.js
* **Base de Datos:** MongoDB (Atlas), Mongoose ODM
* **Frontend:** EJS (Motor de plantillas), Bootstrap 5, FontAwesome
* **Arquitectura:** MVC (Modelo-Vista-Controlador) + Capa de Servicios + Patrón Repositorio

## 🚀 Instalación y Ejecución


1.  **Instalar dependencias:**
    ```bash
    npm install
    

2.  **Iniciar el servidor:**
    ```bash
    npm start
    ```
    *El servidor correrá en: `http://localhost:3000`*

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una arquitectura modular y escalable:

* **`/models`**: Define el esquema de datos (Schema) de Mongoose con validaciones estrictas (tipos de datos, rangos numéricos, regex para códigos de países).
* **`/repository`**: Implementa el **Repository Pattern**. Abstrae la lógica de acceso a datos. Incluye métodos avanzados como `bulkWrite` para realizar *upserts* masivos (evitando duplicados al recargar la API).
* **`/services`**: Contiene la lógica de negocio pura. Se encarga de conectarse a la API externa, filtrar por idioma (`languages.spa`) y mapear los datos crudos a nuestro modelo limpio.
* **`/controllers`**: Gestiona las peticiones HTTP, coordina el servicio y decide qué vista renderizar.
* **`/views`**: Interfaz gráfica generada con EJS y estilizada con Bootstrap 5.

## ✨ Funcionalidades Destacadas

### 1. Carga Inteligente de Datos (Seed)
El sistema no solo descarga datos, sino que realiza un proceso de ETL (Extract, Transform, Load):
* **Extracción:** Obtiene todos los países de América.
* **Transformación:** * Filtra solo los que tienen `spa` en sus lenguajes.
    * Normaliza el objeto `gini` (que varía por año) a un valor numérico único.
    * Resuelve fallbacks para nombres oficiales (si no hay traducción al español, usa el nombre común).
* **Carga:** Usa operaciones `update` con `upsert: true` para actualizar registros existentes sin duplicarlos.

### 2. Dashboard con Estadísticas
Panel de control visual que calcula en tiempo real:
* Población total de la región.
* Área total cubierta.
* Promedio del índice Gini (desigualdad).

### 3. Validaciones Robustas
Se implementaron validaciones tanto en el Frontend (HTML5) como en el Backend (Mongoose):
* Códigos de fronteras deben ser 3 letras mayúsculas.
* Población y Área no pueden ser negativos.
* Nombres obligatorios.


## 📅 Proceso de Desarrollo (Paso a Paso)

El desarrollo del proyecto se llevó a cabo siguiendo una metodología incremental:

### 1. Configuración Inicial
* Se inicializó el proyecto con Node.js y se instalaron las dependencias clave (`express`, `mongoose`, `ejs`, `axios`).
* Se configuró la estructura de carpetas siguiendo el patrón **MVC** para mantener el código organizado.
* Se estableció la conexión asíncrona a **MongoDB Atlas** mediante un archivo de configuración dedicado.

### 2. Modelado de Datos
* Creé el modelo `Pais.js` en Mongoose.
* **Desafío:** Definí tipos de datos estrictos y validaciones (ej: fronteras en mayúsculas, población positiva) para asegurar la integridad de la base de datos, rechazando datos "sucios" o incompletos.

### 3. Capa de Repositorio y Servicios
* Para no sobrecargar el controlador, implementé una **Capa de Servicios** (`paisServices.js`) encargada de la lógica pura.
* Implementé el **Patrón Repositorio** (`paisRepository.js`) para abstraer las consultas a la base de datos. Esto permite que el resto de la aplicación sea agnóstica a si los datos vienen de Mongo o de otra fuente.

### 4. Integración con API Externa (ETL)
* Desarrollé la lógica para consumir la API de *RestCountries*.
* **Filtrado:** Implementé una función para descartar países que no tengan "spa" (español) en sus idiomas.
* **Limpieza (Mapping):** Transformé los objetos complejos de la API (como `gini` que venía por años, o nombres en múltiples idiomas) a una estructura plana y sencilla para mi base de datos.
* **Estrategia de Carga:** Utilicé `bulkWrite` con `upsert` para permitir recargas masivas sin duplicar información ni perder datos existentes.

### 5. Desarrollo del Frontend (Vistas)
* Diseñé el Layout principal con **Bootstrap 5** para tener una navegación fluida.
* Creé el Dashboard dinámico con EJS, que no solo muestra datos, sino que calcula totales (Población, Área) en tiempo real antes de renderizar.
* Agregué lógica visual para manejar datos faltantes (mostrando "?" o "Sin datos" en lugar de romper la vista).

### 6. Refinamiento y UX
* Se mejoró la experiencia de usuario agregando iconos con FontAwesome.
* Se implementaron notificaciones visuales (badges de colores para el índice Gini).
* Se realizaron pruebas exhaustivas de las rutas CRUD para asegurar que la edición y eliminación de países funcionara correctamente.



## ✒️ Autora
**Rocío Carrizo**
*Trabajo Final - Diplomatura desarrollo web full stack*