# Spec 02 · Aprobar o rechazar

Historias: HU-4.1 y HU-5.1.

## Pantalla

Lista de reservas para el administrador: estudiante, carrera, semestre, equipo, devolución y estado. Al elegir una fila se ve el uso declarado, la nota interna y, si sigue pendiente, Aprobar y Rechazar.

Hay un solo botón primario: «Aprobar reserva». Rechazar es secundario y exige un motivo.

Aprobar y rechazar piden confirmación antes de cambiar el estado. El primario pasa a ser «Sí, aprobar» o «Sí, rechazar». «Volver» cierra la pregunta y deja la reserva pendiente. Si el motivo está vacío, el rechazo no llega a esa pregunta.

«Descargar Excel» baja un CSV con objeto, estudiante, inicio, fin, estado y si ya volvió. Excel lo abre. No es un archivo .xlsx.

## Reglas que aplica

- Solo se aprueba o se rechaza una reserva pendiente.
- Al aprobar, si la unidad o la cantidad ya no está libre, no se aprueba y el texto es «Ya no quedan unidades. No se puede aprobar.»
- El motivo del rechazo es obligatorio y lo lee el estudiante (PRD S4).
- La nota interna no se renderiza en Mis reservas.
- Si el equipo pasa de 500 dólares, el administrador ve una nota. El estudiante no ve el monto.
- La lista se vuelve a leer cada dos segundos, para que el estado cambie sin recargar a mano.

## Fuera de esta spec

El correo, el WhatsApp, marcar el retiro y la devolución en el mostrador, y el aviso al guardia.
