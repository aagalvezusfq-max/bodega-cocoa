# E2 · Catálogo

Épica: [epicas.md](epicas.md). Fuente: PRD §3.3, §3.16, §3.17 y §3.18.

## HU-2.1 · Ver un equipo, una unidad o el estudio

Como estudiante, quiero ver el catálogo con foto, cantidad o unidad, horario y si está en mantenimiento, para elegir lo que voy a reservar.

- **Estado:** implementada. **Spec:** [01-buscar-y-reservar.md](../specs/01-buscar-y-reservar.md).

**Criterios de aceptación:**

- **CA-2.1.1**
  DADO el catálogo de respaldo,
  CUANDO busco «cámara»,
  ENTONCES veo la cámara de cine y no el trípode.

- **CA-2.1.2**
  DADO que soy Andrés, de Cine y 6.º semestre,
  CUANDO miro el drone,
  ENTONCES leo «No corresponde a tu semestre» y la tarjeta no se puede reservar.

- **CA-2.1.3**
  DADO el micrófono de solapa,
  CUANDO lo veo en el catálogo,
  ENTONCES la etiqueta dice «En mantenimiento» y no tiene sombra de equipo disponible.

- **CA-2.1.4**
  DADO la cámara con una unidad dañada,
  CUANDO el estudiante abre la ficha,
  ENTONCES no ve la unidad CAM-03 ni el valor en dólares.

## HU-2.2 · Crear y editar el catálogo

Como administrador, quiero crear un equipo, marcar mantenimiento y daño, y pegar la foto.

- **Estado:** no entra en el prototipo del 2 de diciembre. El catálogo se carga de un archivo.
