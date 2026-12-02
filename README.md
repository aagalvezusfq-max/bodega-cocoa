# Bodega COCOA

Prototipo para que el estudiante reserve equipos y el estudio de la Bodega COCOA, y el administrador apruebe o rechace.

**Integrantes:** Andrés Gálvez

**Cliente:** Santiago, administrador de la Bodega COCOA.

Se puede abrir en la computadora del equipo o publicarlo en Render. La dirección pública sale en Render al terminar el despliegue.

## Cómo ejecutarlo

```powershell
npm install --prefix client
npm test
npm run dev
```

Abre http://localhost:5173

En la entrada hay tres cuentas de demostración: Andrés Ejemplo, Santiago y Administrador 2.

## Publicar en Render

El repositorio trae `render.yaml`. En Render, crea un Blueprint y elige este repositorio. Render instala el cliente, ejecuta `npm run build` y publica la carpeta `client/dist`.

La dirección pública aparece en Render cuando el despliegue termina. Las reservas siguen guardadas en el navegador de cada persona.

El recorrido de la presentación está en [docs/guia.md](docs/guia.md).

## Catálogo demo

El prototipo usa el catálogo de D2L: 30 productos, 100 unidades y 5 kits. Si hay que volver a cargarlo, copia `catalogo_demo_estudiantes.zip` en `data/` y ejecuta `npm run importar`.

## Documentos

- [Guía de uso](docs/guia.md)
- [PRD](docs/prd/prd.md)
- [Brand board](docs/diseno/brand-board.html)
- [DESIGN.md](DESIGN.md)
- [Historias](docs/backlog/epicas.md)
- [Deuda técnica](docs/deuda-tecnica.md)
- [Visita del 2 de diciembre](docs/visitas/2026-12-02.md)
