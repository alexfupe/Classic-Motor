# Classic Motor — I Rally & Concentración Histórica

Sitio web oficial del rally clásico **Classic Motor Club**: catálogo interactivo filtrable de vehículos, itinerario de tres jornadas con mapa de etapas, formulario de inscripción con validación reactiva y guía de estilo viva del sistema de diseño.

Proyecto evaluable de la asignatura **Desarrollo de Interfaces Web** (DAW), curso 2026/2027.

| Recurso | Enlace |
| --- | --- |
| **Repositorio público** | [https://github.com/usuario/classic-motor](https://github.com/usuario/classic-motor) *(actualizar con tu URL pública)* |
| **Despliegue en producción** | [https://classic-motor.vercel.app](https://classic-motor.vercel.app) *(actualizar con tu URL de Vercel / Netlify)* |

---

## Requisitos Técnicos y Auditoría Objetiva (CUMPLE / NO CUMPLE)

| Requisito del Enunciado | Estado | Implementación en el Proyecto |
| :--- | :---: | :--- |
| **Angular Standalone Components** | **CUMPLE** | Toda la aplicación usa componentes standalone (`imports: [...]`), sin módulos NgModules. |
| **Enrutado con `provideRouter`** | **CUMPLE** | Configurado en `app.config.ts` con lazy loading (`loadComponent`), `withComponentInputBinding()`, `withPreloading(PreloadAllModules)` y `withInMemoryScrolling()`. |
| **Angular Signals (`signal`, `computed`)** | **CUMPLE** | Estado reactivo en `VehicleService` (`_vehicles`, `asReadonly()`), y filtrado dinámico en tiempo real en `Catalog` mediante `computed()` (búsqueda, categoría y década). |
| **Consumo de datos Mock JSON local** | **CUMPLE** | `VehicleService` consume `public/data/vehicles.json` mediante `HttpClient` con `provideHttpClient(withFetch())`. |
| **SCSS modular con `_variables.scss`** | **CUMPLE** | Centralización de tokens de color (British Racing Green, Burdeos, Cuero, Cromados, Latón), tipografías, espaciados y breakpoints. |
| **Metodología BEM pura** | **CUMPLE** | Estructura estricta Block-Element-Modifier (`catalog__header`, `catalog__field`, `button--secondary`) sin superar 3 niveles de anidamiento SCSS. |
| **CSS propio sin frameworks** | **CUMPLE** | Maquetación estructural propia con CSS Grid y Flexbox. Sin Bootstrap ni Tailwind importados. |
| **Mobile-First y Media Queries** | **CUMPLE** | Puntos de ruptura explícitos comprobables: **375px** (móvil), **768px** (tablet) y **1440px** (escritorio). |
| **HTML5 Semántico puro** | **CUMPLE** | Uso exhaustivo de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>` y `<footer>`. |
| **Accesibilidad (WCAG)** | **CUMPLE** | `lang="es"` en `<html>`, textos `alt` descriptivos en todas las imágenes, indicador visual destacado `:focus-visible` para teclado y enlaces skip-to-content. |
| **Ruta `/guia-estilo` viva** | **CUMPLE** | Subpágina interactiva accesible desde el menú principal que muestra los tokens, contrastes WCAG, tipografías y botones en todos sus estados. |

---

## Estructura de Rutas de la Aplicación

| Ruta | Título | Componente | Descripción |
| :--- | :--- | :--- | :--- |
| `/` | Redirección | `redirectTo: 'inicio'` | Redirección automática a la portada |
| `/inicio` | `Inicio · Classic Motor Club` | `Home` | Banner principal, bloque destacados, mapa OpenStreetMap |
| `/catalogo` | `Catálogo · Classic Motor Club` | `Catalog` | Catálogo interactivo con filtrado reactivo por Signals y queryParams |
| `/catalogo/:id` | *`{Marca Modelo} · Classic Motor`* | `VehicleDetail` | Ficha técnica detallada resuelta con `ResolveFn`, navegación cíclica `idSiguiente()` |
| `/itinerario` | `Itinerario · Classic Motor Club` | `Itinerary` | Cronograma de 3 jornadas y mapa de etapas |
| `/registro` | `Registro · Classic Motor Club` | `Register` | Formulario reactivo para participantes con validaciones de año clásico |
| `/guia-estilo` | `Guía de estilo · Classic Motor Club` | `StyleGuide` | Tokens cromáticos, tipografía, espaciado, botones y componentes |
| `**` | `No encontrada · Classic Motor Club` | `NotFound` | Página 404 de respaldo |

---

## Guía de Defensa Presencial (Estructura de 3 Minutos)

### Minuto 1 — Revisión Visual y Responsive
- Abrir la web en producción o local (`localhost:4200`).
- Activar las DevTools de Chrome (`F12`) en modo responsive.
- Probar los 3 puntos de ruptura de la auditoría:
  - **375px (Móvil)**: verificar que la navegación y tarjetas colapsan a 1 columna verticalmente sin desbordamientos horizontales.
  - **768px (Tablet)**: verificar rejilla a 2 columnas y filtros en barra combinada.
  - **1440px (Escritorio)**: verificar rejilla a 3 columnas, centrado del contenedor `max-width: 1200px` y cabecera completa.
- Navegar a `/guia-estilo`: mostrar los tokens de color del briefing (British Racing Green, burdeos, cuero, cromados), los ratios de contraste WCAG y los especímenes de botones y tipografía.

### Minuto 2 — Inspección de Código en VS Code
- **Standalone Components**: mostrar `src/app/app.ts` y cualquier página; señalar que no hay `NgModule`, solo imports directos (`imports: [...]`).
- **Gestión reactiva con Signals**:
  - En `src/app/core/services/vehicle.ts`: mostrar la señal privada `_vehicles = signal<Vehicle[]>([])` y su exposición de solo lectura `vehicles = this._vehicles.asReadonly()`, más los métodos `obtenerTodos()`, `obtenerPorId()` e `idSiguiente()`.
  - En `src/app/pages/catalog/catalog.ts`: mostrar `filtered = computed(...)` que recalcula la lista en tiempo real cuando cambia `search()`, `selectedCategory()` o `decade()`.
- **SCSS Modular y BEM**:
  - Abrir `src/styles/_variables.scss` para mostrar los tokens y breakpoints (`$bp-mobile: 375px`, `$bp-tablet: 768px`, `$bp-desktop: 1440px`).
  - Abrir cualquier SCSS (por ejemplo `catalog.scss`) para comprobar la sintaxis BEM pura (`&__header`, `&__filters`, `&__quick-link--active`) y que ningún selector supera los 3 niveles de anidamiento.

### Minuto 3 — Prueba de Modificación en Directo (máx. 60 seg)
Ejemplos de cambios típicos que puede pedir el profesor y cómo resolverlos al instante:
1. *«Cambia el color de acento o el fondo»*: ir a `src/styles/_variables.scss`, cambiar `$color-accent` o `$color-surface`.
2. *«Añade un nuevo filtro o botón al detalle»*: en `vehicle-detail.html` o `catalog.html`, añadir una etiqueta o botón.
3. *«Modifica el cálculo del filtro reactivo»*: en `catalog.ts`, retocar la función `filtered = computed(...)`.

---

## Declaración del Uso de Inteligencia Artificial

- **Herramientas consultadas**: Asistente de IA (DeepMind Antigravity / Gemini) como apoyo técnico y de auditoría de código, Angular CLI, OpenStreetMap para mapas y Vitest.
- **Áreas donde prestaron asistencia**:
  - Estructuración de datos ficticios del evento y especificaciones técnicas de los automóviles clásicos en `public/data/vehicles.json`.
  - Revisión y auditoría del cumplimiento estricto de la lista de verificación (Standalone, Signals, BEM ≤ 3 niveles, WCAG `:focus-visible` y media queries 375px/768px/1440px).
  - Redacción y maquetación de la documentación de entrega y tokens de diseño.
- **Validaciones realizadas**:
  - Compilación de producción con `npm run build` sin errores ni advertencias.
  - Ejecución de pruebas unitarias con `npm test -- --watch=false`.
  - Comprobación manual exhaustiva en navegador a resoluciones de 375px, 768px y 1440px.
  - Validación de navegación por teclado mediante Tab y visualización de `:focus-visible`.

---

## Cláusula de Autoría Obligatoria

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».

---

## Comandos del Proyecto

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm start          # Abre http://localhost:4200/

# Compilación de producción
npm run build      # Genera la salida en dist/Classic-Motor/browser

# Ejecución de pruebas unitarias
npm test           # Ejecuta Vitest con @angular/build
```

---

## Autor y Entrega

- **Nombre del Alumno**: Alejandro
- **Asignatura**: Desarrollo de Interfaces Web (DAW)
- **Curso**: 2026/2027
- **Archivo de Entrega**: `DIW-T1-NN.zip` (donde NN es el número asignado en clase; incluye `.git` intacto y excluye `node_modules`).
