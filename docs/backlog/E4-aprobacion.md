# E4 · Aprobación

Épica: [epicas.md](epicas.md). Fuente: PRD §3.10, §3.12 y §3.13.

## HU-4.1 · Aprobar o rechazar

Como administrador, quiero ver carrera, semestre y el uso declarado, y aprobar o rechazar la reserva, para no completarla a mano en el mostrador.

- **Estado:** implementada. **Spec:** [02-aprobar-o-rechazar.md](../specs/02-aprobar-o-rechazar.md).

**Criterios de aceptación:**

- **CA-4.1.1 · Aprobar**
  DADO una reserva pendiente de Andrés, de Cine y 6.º semestre,
  CUANDO Santiago la aprueba,
  ENTONCES pasa a Aprobada y Andrés la ve así sin recargar la página a mano.

- **CA-4.1.2 · Rechazar sin motivo**
  DADO una reserva pendiente y el motivo vacío,
  CUANDO intento rechazarla,
  ENTONCES sigue pendiente y leo que el motivo es obligatorio.

- **CA-4.1.3 · Rechazar con motivo**
  DADO el motivo «No es de tu semestre.»,
  CUANDO rechazo,
  ENTONCES el estudiante ve Rechazada y ese texto.

- **CA-4.1.4 · Sin unidades al aprobar**
  DADO que otra reserva ya aprobada tiene la misma unidad,
  CUANDO intento aprobar la segunda,
  ENTONCES no se aprueba y leo que ya no quedan unidades.

- **CA-4.1.5 · Nota interna**
  DADO una nota escrita por el administrador,
  CUANDO el estudiante abre Mis reservas,
  ENTONCES no ve esa nota.

## HU-4.2 · Correo y los 30 minutos

Como estudiante, quiero el correo al aprobar y que el equipo vuelva a quedar libre si no lo retiro en 30 minutos.

- **Estado:** el cambio a No retirada está en el dominio si ya pasó el plazo. El correo no se envía. Ver deuda técnica.
