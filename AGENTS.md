# Bodega COCOA

## Proyecto

Prototipo web para reservar equipos y el estudio de la Bodega COCOA. El estudiante busca, reserva y sigue el estado. El administrador aprueba o rechaza.

## Stack

- React 18 y Vite 5, en `client/`
- Lógica de reservas en `src/dominio/reserva.js`, sin interfaz
- Pruebas con `node --test`
- Las reservas del prototipo viven en `localStorage`. No hay base de datos ni servidor propio.

## Estructura

- `docs/prd/prd.md` — requisitos
- `docs/backlog/` — historias y criterios
- `docs/specs/` — una spec por funcionalidad implementada
- `docs/diseno/brand-board.html` y `DESIGN.md` — sistema de diseño
- `docs/visitas/` — lo que dice el cliente en cada visita
- `docs/deuda-tecnica.md` — atajos del prototipo
- `client/` — la aplicación
- `src/dominio/` — reglas puras
- `test/` — pruebas de esas reglas

## Comandos

- `npm test` — pruebas de dominio
- `npm run dev` — abre el prototipo en http://localhost:5173
- `npm run build` — genera el sitio estático en `client/dist`, que publica Render
- `npm run importar` — copia el catálogo demo si `data/catalogo_demo_estudiantes.zip` está en la carpeta

## Reglas

- Antes de tocar `client/`, lee `DESIGN.md` y la spec de esa pantalla.
- Colores, espacios, radios y fuentes solo desde `client/src/styles/tokens.css`.
- CSS plano. Sin librerías de UI ni de CSS.
- Textos en español, con el tono de `DESIGN.md`.
- Ninguna pantalla nueva se implementa sin historia y sin spec.
- `docs/fuentes/` no se sube. Los datos del cliente no van al repositorio público.
- No escribas el valor en dólares en la vista del estudiante.
- Ejecuta `npm test` antes de dar una tarea por terminada.
