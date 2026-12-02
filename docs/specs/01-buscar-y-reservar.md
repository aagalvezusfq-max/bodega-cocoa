# Spec 01 · Buscar y reservar

Historias: HU-1.1, HU-1.2, HU-2.1, HU-3.1, HU-3.2.

## Pantallas

1. Entrada, con tres cuentas de demostración.
2. Catálogo, con búsqueda por nombre.
3. Ficha del equipo: unidad o cantidad, inicio, devolución y uso.
4. Mis reservas, con el estado escrito y la opción de cancelar.
5. Preguntas frecuentes, texto fijo.

## Reglas que aplica

- El estudiante solo envía si el equipo corresponde a su carrera y su semestre (PRD S18). El texto es «No corresponde a tu carrera» o «No corresponde a tu semestre».
- La devolución no cae en sábado ni en domingo. La hora de inicio y de fin cae entre 08:30 y 17:20 (PRD S19).
- Sin el texto de uso no se envía. Antes de crear la reserva, la ficha pide confirmación.
- Una unidad dañada no se muestra. Un equipo en mantenimiento se ve y no se reserva.
- Si el valor pasa de 500 dólares, la reserva lleva la línea «objeto extra». El estudiante no ve el monto (PRD S9).
- Una reserva pendiente no aparta la unidad (PRD S3).
- La sesión del estudiante dura una hora (PRD, regla 7).
- Cancelar solo si está pendiente o aprobada, y solo hasta una hora antes del fin (PRD S7). Antes pide confirmación: «Sí, cancelar» o «Volver».

## Datos

El catálogo sale de `client/public/catalogo/catalogo.json`. Si `origen` es `respaldo`, la pantalla lo dice. El archivo de D2L se copia con `npm run importar`.

Las reservas se guardan en el navegador, en `localStorage`, clave `bodega-cocoa-reservas-v1`.

## Fuera de esta spec

Crear cuentas, editar el catálogo, enviar correos y confirmar el retiro físico.
