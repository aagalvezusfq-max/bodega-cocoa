# E1 · Cuentas y acceso

Épica: [epicas.md](epicas.md). Fuente: PRD §3.1, §3.2 y §3.14.

## HU-1.1 · Entrar con una cuenta de demostración

Como estudiante o administrador, quiero entrar con una cuenta ya creada, para recorrer el prototipo sin registrar usuarios en clase.

- **Estado:** implementada. **Spec:** [01-buscar-y-reservar.md](../specs/01-buscar-y-reservar.md).

**Criterios de aceptación:**

- **CA-1.1.1**
  DADO la pantalla de entrada,
  CUANDO elijo «Entrar como Andrés Ejemplo»,
  ENTONCES veo el catálogo y mi nombre en la barra.

- **CA-1.1.2**
  DADO que entré como Santiago,
  CUANDO se abre la pantalla,
  ENTONCES veo la lista de reservas y no el catálogo del estudiante.

- **CA-1.1.3**
  DADO que entré como estudiante y pasó una hora,
  CUANDO el sistema revisa la sesión,
  ENTONCES salgo de la cuenta y leo que la sesión se cerró al cumplirse una hora.

## HU-1.2 · Leer las preguntas frecuentes

Como estudiante, quiero leer cómo se reserva y se devuelve, para no depender del chatbot.

- **Estado:** implementada, texto fijo. **Spec:** [01-buscar-y-reservar.md](../specs/01-buscar-y-reservar.md).

**Criterios de aceptación:**

- **CA-1.2.1**
  DADO que estoy en el catálogo,
  CUANDO abro Preguntas,
  ENTONCES leo que una devolución no puede caer en sábado y que el correo de este prototipo todavía no se envía.
