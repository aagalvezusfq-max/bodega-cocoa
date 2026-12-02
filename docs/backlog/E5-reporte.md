# E5 · Reporte

Épica: [epicas.md](epicas.md). Fuente: PRD §3.19 y S21.

## HU-5.1 · Descargar el reporte

Como administrador, quiero descargar qué salió, a quién y qué no ha vuelto, para no armar esa lista en otra hoja.

- **Estado:** implementada como CSV, que Excel abre. **Spec:** [02-aprobar-o-rechazar.md](../specs/02-aprobar-o-rechazar.md).

**Criterios de aceptación:**

- **CA-5.1.1**
  DADO al menos una reserva,
  CUANDO descargo el reporte,
  ENTONCES el archivo trae objeto, estudiante, inicio, fin, estado y si ya volvió.

- **CA-5.1.2**
  DADO una reserva que no está devuelta,
  CUANDO miro la columna de vuelta,
  ENTONCES dice «no».
