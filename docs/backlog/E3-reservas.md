# E3 · Reservas del estudiante

Épica: [epicas.md](epicas.md). Fuente: PRD §3.4 a §3.9 y §3.16.

## HU-3.1 · Enviar una reserva

Como estudiante, quiero elegir la unidad o la cantidad, las fechas y para qué lo uso, para dejar la reserva esperando aprobación sin hablar con Santiago.

- **Estado:** implementada. **Spec:** [01-buscar-y-reservar.md](../specs/01-buscar-y-reservar.md).

**Criterios de aceptación:**

- **CA-3.1.1 · Reserva válida**
  DADO que elegí la cámara CAM-02, del viernes 4 de diciembre a las 10:00 al viernes 11 a las 16:00, y escribí para qué la uso,
  CUANDO envío la reserva,
  ENTONCES queda en estado Pendiente y veo ese estado en Mis reservas.

- **CA-3.1.2 · Sin el uso**
  DADO que borro el texto de para qué lo voy a usar,
  CUANDO intento enviar,
  ENTONCES no se crea la reserva y leo que falta ese texto.

- **CA-3.1.3 · Sábado**
  DADO una devolución en sábado,
  CUANDO intento enviar,
  ENTONCES no se crea la reserva y leo que no se puede devolver en sábado ni en domingo.

- **CA-3.1.4 · Objeto de más de 500 dólares**
  DADO la cámara de cine,
  CUANDO la reserva se crea,
  ENTONCES lleva una segunda línea «objeto extra» y el estudiante no ve el monto.

- **CA-3.1.5 · Dos pedidos pendientes de la misma unidad**
  DADO que ya existe una reserva pendiente de CAM-02,
  CUANDO otro estudiante elige la misma unidad,
  ENTONCES también puede enviarla. La unidad se aparta recién al aprobar.

## HU-3.2 · Ver el estado y cancelar

Como estudiante, quiero ver en qué va mi reserva y cancelarla a tiempo.

- **Estado:** implementada. **Spec:** [01-buscar-y-reservar.md](../specs/01-buscar-y-reservar.md).

**Criterios de aceptación:**

- **CA-3.2.1**
  DADO una reserva pendiente,
  CUANDO la miro,
  ENTONCES el texto dice que falta la aprobación, no solo el color.

- **CA-3.2.2**
  DADO una reserva pendiente cuya devolución es dentro de más de una hora,
  CUANDO la cancelo,
  ENTONCES pasa a Cancelada.

- **CA-3.2.3**
  DADO una reserva ya en uso,
  CUANDO intento cancelarla,
  ENTONCES no cambia y leo que ya no se puede cancelar.
