# Classic Motor — I Rally & Concentración Histórica

Proyecto académico de **Desarrollo de Interfaces Web** (DAW) · Curso 2026/2027.

| | |
| --- | --- |
| **Repositorio** | https://github.com/TU-USUARIO/Classic-Motor *(actualizar)* |
| **Demo** | https://TU-USUARIO.github.io/Classic-Motor/ *(actualizar)* |

---

## Stack

- **Angular 22** — componentes standalone, signals, rutas lazy y `provideHttpClient`
- **TypeScript 6** — modelos tipados para vehículos y cronograma
- **SCSS** — tokens en `_variables.scss`, BEM estricto y mobile-first (375 / 768 / 1440 px)
- **Vitest** — pruebas unitarias con `@angular/build:unit-test`
- Sin frameworks de UI: todos los componentes y estilos son propios

## Páginas

| Ruta | Descripción |
| --- | --- |
| `/inicio` | Portada con hero, vehículos destacados y mapa |
| `/catalogo` | Catálogo filtrable en tiempo real por texto, categoría y década |
| `/catalogo/:id` | Ficha técnica con navegación secuencial entre vehículos |
| `/itinerario` | Cronograma de 3 jornadas con mapa de etapas |
| `/registro` | Formulario reactivo con validaciones de año clásico |
| `/guia-estilo` | Tokens, tipografía, espaciado y componentes en vivo |

## Comandos

```bash
npm install       # Instalar dependencias
npm start         # Servidor local → http://localhost:4200/
npm run build     # Compilar para producción
npm test          # Ejecutar pruebas unitarias
```

## Despliegue

El proyecto se despliega automáticamente en **GitHub Pages** mediante el workflow `.github/workflows/deploy.yml`.

Cada `push` a `master` lanza la compilación, ajusta el `base-href` al nombre del repositorio y publica el contenido de `dist/Classic-Motor/browser`.

Para activarlo por primera vez:

1. Sube el código a GitHub.
2. Ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.

---

## Declaración de uso de IA

**Herramientas:** Asistente de IA como apoyo técnico, Angular CLI, OpenStreetMap y Vitest.

**Áreas asistidas:** Generación de datos ficticios del evento y de los vehículos, revisión de requisitos técnicos (Signals, BEM ≤ 3 niveles, WCAG, media queries) y redacción de documentación.

**Validaciones realizadas por el alumno:** Compilación sin errores (`npm run build`), pruebas unitarias (`npm test`), revisión manual en navegador a 375 px, 768 px y 1440 px, y comprobación de accesibilidad por teclado.

---

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».

**Autor:** Alejandro · DAW 2026/2027 · Entrega: `DIW-T1-NN.zip` (con `.git`, sin `node_modules`)
