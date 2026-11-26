# Classic Motor — I Rally & Concentración Histórica

Sitio web del rally clásico **Classic Motor Club**: catálogo de vehículos, itinerario de tres
jornadas, formulario de inscripción y guía de estilo del sistema de diseño.

Proyecto académico de la asignatura **Desarrollo de Interfaces Web** (DAW).

|                 |                                              |
| --------------- | -------------------------------------------- |
| **Repositorio** | _pendiente de publicar en GitHub_            |
| **Producción**  | _pendiente de desplegar en Vercel o Netlify_ |

---

## Stack

- **Angular 22** con componentes standalone, rutas y `provideHttpClient(withFetch())`.
- **TypeScript 6** con modelos tipados para vehículos y cronograma.
- **SCSS** con tokens, metodología BEM y enfoque mobile-first (768 px / 1440 px).
- **Reactive Forms** con validación propia y mensajes accesibles.
- Sin frameworks de UI: todos los componentes y estilos son propios.

## Páginas

| Ruta           | Contenido                                                                |
| -------------- | ------------------------------------------------------------------------ |
| `/`            | Portada: hero, datos del evento, vehículos destacados y mapa de la sede. |
| `/catalogo`    | Catálogo de 11 vehículos con búsqueda, filtros por categoría y década.   |
| `/itinerario`  | Cronograma semántico de 3 días y 11 etapas + mapa del recorrido.         |
| `/registro`    | Formulario reactivo de inscripción con confirmación.                     |
| `/guia-estilo` | Guía viva: color, tipografía, espaciado y componentes reales.            |
| `**`           | Redirección a la portada.                                                |

## Puesta en marcha

```bash
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200/`.

Para generar el build de producción:

```bash
npm run build
```

El resultado se publica en `dist/Classic-Motor/browser`.

## Estructura

```text
src/
├── app/
│   ├── core/
│   │   ├── models/          # Vehicle, ScheduleDay, ScheduleStage
│   │   └── services/        # VehicleService, ScheduleService
│   ├── layout/
│   │   ├── header/          # Navegación principal sticky
│   │   └── footer/          # Navegación secundaria y copyright dinámico
│   ├── pages/
│   │   ├── home/
│   │   ├── catalog/
│   │   ├── itinerary/
│   │   ├── register/
│   │   └── style-guide/
│   ├── shared/
│   │   └── vehicle-card/    # Tarjeta reutilizable (input.required)
│   ├── app.config.ts
│   └── app.routes.ts
├── styles/
│   ├── _variables.scss      # Tokens de color, tipografía y espaciado
│   └── _components.scss     # Botones, campos, badges y cabecera de página
├── styles.scss
└── public/
    ├── data/                # vehicles.json y schedule.json
    └── images/vehicles/     # Fotografías de los vehículos
```

## Decisiones técnicas

- **Datos como JSON local**: `HttpClient` consume `public/data/*.json`; nunca se importa JSON
  directamente. Así se practica el mismo patrón que con una API real y se puede cambiar el origen
  sin tocar los componentes.
- **Signals y `computed`**: el catálogo deriva la lista filtrada, las categorías y las décadas del
  estado; el itinerario calcula el total de citas. La vista no guarda estado duplicado.
- **Servicios con `inject()`**: dependencias explícitas y testables, sin constructores ruidosos.
- **Tipos jerárquicos**: `ScheduleDay` contiene `ScheduleStage[]`; el modelo refleja la relación real
  entre día y etapas.
- **Formulario reactivo**: `FormBuilder.nonNullable`, validadores de Angular + validador propio de
  año clásico, y confirmación mediante un `signal`.
- **Componente compartido**: `VehicleCard` recibe el vehículo con `input.required` y un
  `priority` opcional para marcar la imagen LCP como `eager`.

## Accesibilidad

- HTML semántico: `header`, `nav`, `main`, `footer`, listas ordenadas para el cronograma,
  `figure`/`figcaption` para el mapa y `time datetime` para fechas y horas.
- Enlace «Saltar al contenido» como primer elemento del DOM y foco visible en todos los controles.
- Navegación con `aria-current="page"` y enlace de marca con texto alternativo.
- Formulario con `aria-invalid`, `aria-describedby` hacia el error, foco automático en el primer
  campo inválido al enviar y foco en el panel de confirmación al terminar.
- Estados anunciados con `role="status"` y contraste mínimo AA (la mayoría de combinaciones
  superan AAA).
- Imágenes con texto alternativo descriptivo y carga diferida salvo la imagen principal.
- Al cambiar de ruta la página vuelve arriba; los enlaces `#dia-1`, `#dia-2`… del itinerario
  respetan el margen de la cabecera fija.

Auditoría Lighthouse local: **100 en Accesibilidad, Buenas prácticas y SEO** en las cinco páginas,
tanto en desarrollo como sobre el build de producción.

## Sistema de diseño

Los tokens viven en `src/styles/_variables.scss` y los componentes globales en
`src/styles/_components.scss`. La ruta `/guia-estilo` muestra la paleta, la escala tipográfica, el
espaciado, los contrastes calculados y especímenes reales de botones, campos y tarjetas.

## Despliegue

El proyecto incluye configuración para las dos plataformas habituales. En ambas es necesario
redirigir las rutas profundas a `index.html` (fallback SPA): si no, recargar `/catalogo`
directamente devuelve 404.

### Vercel

El archivo `vercel.json` ya define el comando de build, la carpeta de salida y el rewrite.

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com), **Add New → Project** e importa el repositorio.
3. Vercel detecta Angular y aplica `vercel.json`. Pulsa **Deploy**.
4. Copia la URL final en el apartado **Demo** de este README.

También se puede desplegar desde la terminal:

```bash
npm i -g vercel
vercel --prod
```

### Netlify

El archivo `netlify.toml` contiene el build, la carpeta de publicación y la redirección.

1. Sube el repositorio a GitHub.
2. En [netlify.com](https://netlify.com), **Add new site → Import an existing project**.
3. Selecciona el repositorio; Netlify lee `netlify.toml`.
4. Pulsa **Deploy site** y copia la URL.

### Comprobación local del build

```bash
npm run build
npx http-server dist/Classic-Motor/browser -p 8080
```

## Uso de IA

**Herramientas.** OpenCode con modelos DeepSeek como asistente de desarrollo, Angular CLI,
Lighthouse y OpenStreetMap para el mapa.

**Zonas asistidas.** Explicación de conceptos, revisión y depuración de código, generación de los
datos ficticios del evento, textos de la interfaz y redacción de esta documentación.

**Validaciones realizadas.** Revisión manual de cada archivo; `npx ng build` sin errores ni avisos;
comprobaciones en navegador de rutas, filtros, cronograma, formulario y consola sin errores;
Lighthouse con 100 en accesibilidad, buenas prácticas y SEO en Inicio y Guía de estilo; y prueba de
los estados válido e inválido del formulario. Todas las decisiones de diseño, la estructura del
proyecto y la validación final son responsabilidad del autor, que ha revisado y comprendido el
código entregado.

Las fotografías de los vehículos se utilizan con fines exclusivamente académicos.

## Autoría y entrega

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que
> no sepa explicar no se considerará de su autoría».

Entrega en Classroom: `DIW-T1-NN.zip` (NN = código del alumno), con la carpeta `.git` intacta y sin
`node_modules`.

## Autor

**Alejandro** — Desarrollo de Interfaces Web (DAW), curso 2026/2027.
