# PRD — Bodega COCOA

- **Versión:** 2 de diciembre de 2026, después de la revisión. El borrador del 23 de noviembre había dejado fuera requisitos de la entrevista que la visita no contradijo.
- **Equipo:** Andrés Gálvez
- **Cliente:** Santiago, administrador de la Bodega COCOA. En la entrevista, su jefe Luis Daniel revisa el proyecto. En la visita del 11 de noviembre no se dijo que Luis Daniel apruebe cada reserva.
- **Fuentes:** `docs/fuentes/Notas Cliente.txt` (visita del 11 de noviembre de 2026), `docs/fuentes/preguntas-cliente.html` (avance 1: resúmenes de la entrevista contrastados con lo que respondió el cliente) y `docs/fuentes/prd-borrador-18nov.md` (borrador anterior del equipo). Si la visita y un resumen no dicen lo mismo, manda la visita. Lo que nadie confirmó está solo en la sección 7.

## 1. Problema y objetivo

Los resúmenes de la entrevista, recogidos en el avance 1, describen la página de préstamos que Santiago usa hoy. El estudiante intenta armar el pedido como un carrito, el carrito se borra y no puede pedir más de un artículo. Le cuesta entrar, no recupera la clave con facilidad y no recibe ningún aviso. Termina yendo a la bodega: Santiago atiende alrededor de diez personas por hora y completa la reserva a mano. Entrar como administrador también es difícil, y los correos personales no permiten saber si la persona sigue en la universidad. La visita no volvió a contar ese fallo. Nombró el lugar como Bodega COCOA y no repitió el estudio de televisión, los reportes, el horario por equipo ni la elección de unidad. No los contradijo: siguen lo que piden los resúmenes.

**Objetivo:** que el estudiante reserve equipos y el estudio, elija la unidad cuando el catálogo la lista, vea las fechas y el horario, espere la aprobación y consulte su historial sin buscar a Santiago; y que el administrador apruebe o rechace, anote quién reserva, marque mantenimiento o daño y descargue el reporte sin rehacer el pedido en el mostrador.

## 2. Usuarios

| Perfil | Quién es | Qué necesita hacer |
| --- | --- | --- |
| Estudiante | Persona con cuenta. Solo puede reservar lo que corresponda a su semestre y su carrera; eso lo verifica el administrador. La visita no habló de profesores ni de monitores (S22) ni del dispositivo (S13). | Ver el catálogo de equipos y del estudio, elegir unidad o cantidad, ver fechas y horario, armar una reserva, explicar para qué lo usa, esperar la aprobación, ver el historial y llevarse el comprobante. |
| Administrador | Personal de la bodega. Tienen que ser mínimo dos. Santiago es quien hoy presta los equipos. La visita no dijo si Luis Daniel es uno de los dos. | Crear y editar el catálogo, definir el horario de cada equipo o espacio, aprobar o rechazar, escribir notas, marcar mantenimiento y daño, y descargar el reporte en Excel. |

No hay un tercer perfil en lo que dijo la visita.

## 3. Alcance del MVP

1. Dejar la sesión del estudiante abierta como máximo una hora.
2. Tener como mínimo dos cuentas de administrador, las dos capaces de aprobar o rechazar.
3. Ver el catálogo de objetos y equipos, con fotos de Google, y ver si un objeto está en mantenimiento.
4. Armar una reserva con uno o varios objetos, la cantidad cuando el objeto se presta así, y el texto de para qué se usa.
5. Elegir las fechas disponibles de inicio y de fin, sin anticipación mínima y sin duración máxima.
6. Enviar la reserva y verla mientras el administrador no ha aprobado ni rechazado.
7. Ver el historial de las reservas propias.
8. Cancelar dentro del plazo que dijo el cliente: como máximo una hora antes de la devolución.
9. Ver el comprobante con lo reservado y las fechas de inicio y fin.
10. Aprobar o rechazar la reserva, comprobando carrera y semestre, y dejar notas internas.
11. Crear y editar el catálogo: objetos, equipos, fotos de Google, mantenimiento y daño.
12. Si pasan 30 minutos y el estudiante no retira, mostrar el objeto otra vez como disponible y avisarle por correo.
13. Avisar al estudiante cuando la reserva se aprueba y cuando vence la fecha de entrega.
14. Leer una sección de preguntas frecuentes sobre el préstamo.
15. Actualizar solos el catálogo, los equipos y las notificaciones, sin recargar la página a mano.
16. Reservar el estudio de televisión, en la misma reserva que los equipos o en otra.
17. Elegir una unidad concreta cuando el catálogo la lista aparte, y una cantidad cuando el objeto se presta así.
18. Ver y respetar el horario del área y el horario de cada equipo o espacio.
19. Descargar un reporte en Excel con qué salió, a quién, las fechas y qué no ha vuelto.

## 4. Reglas de negocio

1. El estudiante solo puede reservar objetos de su semestre y su carrera. El administrador lo verifica al decidir. La visita no dijo si el catálogo ya lo impide o si solo lo mira una persona (S18).
2. Operan como mínimo dos administradores. Cualquiera de los dos aprueba o rechaza. La visita no dijo si los dos pueden dar de baja cuentas o equipos.
3. No hay tiempo de anticipación para reservar. No hay duración máxima: hay quien se queda un equipo todo el semestre.
4. El estudiante explica para qué va a usar el equipo. El administrador se lo consulta, también le consulta cuántos necesita, para no abrir varias reservas por no haberlo anotado.
5. Una reserva puede incluir todos los objetos de la bodega. El estudiante, además, puede tener varias reservas a la vez.
6. Hay objetos que se prestan por cantidad. El ejemplo del cliente fue 30 trípodes: cuentan como un solo objeto del catálogo, no como treinta reservas.
7. La sesión del estudiante puede quedar abierta como máximo una hora, para que un objeto no se quede en espera. Qué se libera al cumplirse la hora está en S2.
8. El estudiante tiene 30 minutos para retirar el equipo. Si se tarda, el objeto vuelve a aparecer disponible y se le avisa por correo. Desde qué momento corren esos 30 minutos está en S5.
9. Hay que avisar al estudiante cuando el administrador aprueba la reserva y cuando vence la fecha de entrega. El canal de esos dos avisos no quedó dicho (S24). El atraso en el retiro sí es por correo (regla 8). Si el equipo no se devuelve a tiempo, el administrador escribe por WhatsApp por su cuenta: el sistema no envía WhatsApp.
10. El tiempo máximo para cancelar la reserva es una hora antes de devolver el equipo. La misma frase del cliente junta la cancelación y la devolución; si ya se retiró el equipo, el caso está en S7.
11. Si la devolución está prevista para un día concreto, ese día el objeto ya podría reservarse otra vez una hora antes o media hora antes. El cliente dio las dos cifras. Cuál usa el MVP está en S8.
12. Si el objeto de la reserva pasa de 500 dólares, se reserva además como otro objeto extra. La visita no dijo si el estudiante paga, si ve el monto, ni qué es ese extra (S9).
13. No se pueden devolver objetos en días fuera de trabajo. Qué días son esos está en S17.
14. El administrador marca si un objeto está en mantenimiento.
15. Hay que penalizar a quien devuelve tarde o devuelve el equipo dañado. Si el equipo está dañado, lo marca el administrador, solo él lo ve y el objeto deja de aparecer para los estudiantes. En qué consiste la pena, aparte de esa marca, está en S10.
16. El administrador escribe notas para saber quién reserva y una descripción del estudiante, por ejemplo si ya dañó algo. La visita no dijo que el estudiante las lea.
17. El administrador crea y edita el catálogo de objetos y equipos, con fotos de Google. Cuántas fotos, y si se pega un enlace o se sube un archivo, está en S12.
18. El recorrido del estudiante es: mira el catálogo, luego las fechas disponibles, y espera a que el administrador apruebe. Puede ver el historial de sus reservas.
19. Al reservar, el estudiante se lleva un comprobante con lo que se llevó y las fechas de inicio y fin. Lo presenta al devolver. Antes de la entrega revisa el equipo en persona y firma un documento de responsabilidades. Esa firma no la pidió dentro del sistema.
20. Objetos, equipos y notificaciones se actualizan solos, no a mano. El cliente lo mencionó como un sistema con React.
21. El catálogo incluye objetos, equipos y espacios. En esta versión el espacio es el estudio de televisión. Los resúmenes 3 y 5 lo llaman «estudio de TV del Miguel de Santiago»; se muestra así hasta confirmar si ese nombre es el estudio, el edificio o la sede (S14). *(resúmenes de la entrevista; la visita no lo contradijo)*
22. Hay un horario del área y cada equipo o espacio puede tener otro. Si no tiene, vale el del área. El horario dice a qué hora se puede retirar y devolver. No pone tope a cuántos días dura el préstamo: eso sigue en la regla 3. Si los dos horarios no coinciden, manda el del ítem. *(resúmenes 2, 3 y 4; S19)*
23. Si hay varias unidades del mismo equipo, el estudiante elige cuál. Si el objeto se presta por cantidad, como los 30 trípodes, elige cuántos y no un número de serie. *(pregunta 6 de la entrevista; la visita solo cerró el caso de la cantidad, S11)*
24. El administrador descarga un reporte en Excel cuando lo necesita: qué salió, a quién, inicio, fin, estado y si ya volvió. *(resúmenes 2, 4 y 5; el resumen 5 lo deja en esta versión. La visita no lo mencionó, S21)*

El cliente no nombró los estados de una reserva ni el camino entre ellos. La tabla que usa el MVP está en S26. El nombre, el color y el texto de cada estado están en `DESIGN.md`.

## 5. Fuera de alcance

| Lo que se mencionó | Por qué no entra |
| --- | --- |
| Chatbot que responda dudas | El cliente dijo que no es indispensable. Si era difícil, bastaba una sección de preguntas frecuentes. Esa sección sí entra (alcance 14). |
| Avisos por WhatsApp | El administrador los escribe por su cuenta cuando el equipo no se devuelve a tiempo. |
| Avisarle al guardia de seguridad quién está aprobado | Lo planteó para más adelante, junto con dejar los papeles impresos. |
| Quitar la firma en papel | El estudiante sigue revisando el equipo y firmando en persona. El sistema muestra el comprobante. |
| App nativa | No la pidió. Pidió un sistema con React en el que la página se actualice sola. |
| Cobro del préstamo | No dijo que el estudiante pague. Los 500 dólares quedaron como otra cosa (S9). |
| Aprobar solo una parte de la reserva | No dijo qué pasa si solo se puede prestar una parte (S25). |

## 6. Decisiones del cliente

Todas son de la visita del 11 de noviembre de 2026. La visita pesa más que los resúmenes de la entrevista.

| # | Decisión | Cambió o confirmó |
| --- | --- | --- |
| D1 | No hay límite de uso. Hay quien se queda un equipo todo el semestre. El estudiante explica para qué lo va a usar. | Cierra la duración del préstamo. No borra el horario del día: la entrevista pide franja del área y horario por equipo, y la visita no dijo que eso se quite (regla 22, S19). |
| D2 | No hay tiempo de anticipación para reservar. | Cierra un vacío de la entrevista. |
| D3 | Una reserva puede incluir todos los objetos de la bodega. El estudiante también puede reservar varias veces. El administrador le consulta cuántos necesita. | Corrige el fallo del carrito, que no dejaba más de un artículo. |
| D4 | El administrador aprueba o rechaza. Tienen que ser mínimo dos administradores. | Corrige la idea de un solo administrador. No nombró a Luis Daniel como uno de ellos. |
| D5 | El estudiante solo reserva objetos de su semestre y su carrera. Lo verifica el administrador. | Precisa quién puede reservar. No habló de profesores ni de monitores. |
| D6 | Hay 30 minutos para retirar. Si el estudiante tarda, el objeto vuelve a aparecer disponible y se le avisa por correo. | Nuevo: no estaba en la entrevista. |
| D7 | Hay que avisar al aprobar y cuando vence la fecha de entrega. Si no devuelve, el WhatsApp lo manda el administrador por su cuenta. | Precisa los avisos. El correo quedó dicho para el retiro tarde, no para los otros dos (S24). No pidió un aviso de «recibimos tu reserva». |
| D8 | Cancelar y devolver: como máximo una hora antes de devolver el equipo. Ese día, una hora antes o media hora antes, el objeto ya podría reservarse otra vez. | Nuevo. La elección entre una hora y media hora queda en S8. |
| D9 | No se pueden devolver objetos en días fuera de trabajo. | Nuevo. No dijo si se puede reservar un sábado para usarlo, ni enumeró los festivos (S17). |
| D10 | Hay objetos por cantidad. Treinta trípodes cuentan como un solo objeto. | Cierra el caso de la cantidad. No quita la elección de unidad cuando el catálogo lista equipos distintos (regla 23, S11). |
| D11 | Si el objeto pasa de 500 dólares, se anota como otro objeto extra reservado. | No dijo si el préstamo se cobra ni si el estudiante ve el valor (S9). |
| D12 | Se penaliza devolver tarde o devolver el equipo dañado. El daño lo marca el administrador, solo él lo ve, y el objeto sale del catálogo de los estudiantes. | No definió un bloqueo automático (S10). |
| D13 | El administrador marca mantenimiento, crea y edita el catálogo, escribe notas de quien reserva y una descripción del estudiante. | Confirma que el catálogo vive en el sistema. |
| D14 | El estudiante mira el catálogo, luego las fechas disponibles, y espera la aprobación. Puede ver su historial. Se lleva un comprobante con lo retirado y las fechas. Antes de la entrega revisa el equipo y firma en persona. | Confirma el recorrido. Dejar el papel y avisar al guardia lo dejó para más adelante. |
| D15 | La sesión solo puede quedar abierta una hora, para que un objeto no se quede en espera. | Nuevo. |
| D16 | Hay que poner fotos de Google de los equipos. Objetos, equipos y notificaciones se recargan solos. Lo mencionó como un sistema con React. | Nuevo como condición de la interfaz. No dijo celular o computador (S13). |
| D17 | Un chatbot de dudas no es indispensable. Si no se puede, deja una sección de preguntas frecuentes. | Saca el chatbot de esta versión y deja las preguntas frecuentes. |
| D18 | El lugar se llama Bodega COCOA. | No repitió el estudio de televisión. No lo sacó: sigue en el alcance por los resúmenes (regla 21, S14). |
| D19 | Los colores del producto son los de la USFQ y de COCOA: negro, rojo y blanco. | Recogido en la revisión del 2 de diciembre como pedido de la visita. No está en `Notas Cliente.txt`. Reemplaza la paleta cacao y verde. |

## 7. Supuestos y preguntas abiertas

| # | Pregunta abierta | Supuesto mientras tanto |
| --- | --- | --- |
| S1 | Al crear la cuenta, ¿qué datos se anotan y cómo llega la primera clave? Tampoco describió la falla actual al entrar. | Nombre, correo institucional, código, carrera y semestre. El administrador pone una clave temporal y el estudiante la cambia al entrar. Puede pedir otra clave por correo. No se copia el fallo de la página vieja. |
| S2 | La sesión dura una hora «para que un objeto no se quede en espera». ¿Qué se descarta: solo el borrador, o también una reserva ya enviada? ¿La sesión del administrador también se corta? | Al cumplirse la hora se descarta la reserva que no se envió y se liberan las unidades que tenía apartadas. La reserva ya enviada sigue. La sesión del administrador no se corta a los 60 minutos. |
| S3 | Si dos estudiantes piden el mismo objeto antes de que haya una respuesta, ¿de quién es? | La reserva pendiente no descuenta la cantidad. Al aprobar, si ya no hay, el sistema no deja aprobar y lo explica. El administrador elige el orden. |
| S4 | Si rechaza, ¿el estudiante lee el motivo? ¿Le llega un correo? | El motivo es obligatorio y visible en la reserva. También se envía por correo. En la visita solo quedó confirmado el aviso de aprobación, y el correo explícito fue el de retiro tarde. |
| S5 | Los 30 minutos para retirar, ¿desde la aprobación o desde la hora de inicio? | Desde la hora de inicio. Si la aprobación es posterior, desde la aprobación, porque antes no podían retirar. |
| S6 | ¿El sistema registra el retiro y la devolución, y si el equipo volvió completo? Hoy eso es un papel. | El administrador confirma los dos momentos en el sistema. No hay un formulario de «volvió completo»: si volvió dañado, usa la marca de daño. La revisión y la firma siguen en papel. |
| S7 | Cancelar y devolver quedaron en la misma frase. ¿Se puede cancelar un equipo que ya salió? | Solo se cancela si todavía no se retiró, y solo hasta 60 minutos antes de la hora de fin. Si ya está en uso, el cierre es la devolución. |
| S8 | Para volver a reservar un objeto cerca de la devolución, ¿una hora antes o media hora antes? | 60 minutos antes de la fecha de fin, para no mezclarlo con los 30 minutos del retiro. |
| S9 | ¿El estudiante paga? ¿Ve el valor del equipo? ¿Qué significa «otro objeto extra»? | El préstamo no se cobra. El valor lo carga el administrador y el estudiante no lo ve. Si pasa de 500 dólares, la misma reserva incluye una segunda línea, el objeto extra que el administrador tenga vinculado, con cantidad 1. Si ese extra no está libre, no se reserva el principal. |
| S10 | ¿En qué consiste la penalización? ¿Impide nuevas reservas? | Una nota en la descripción del estudiante, solo para administradores. No bloquea reservas nuevas. El objeto dañado, además, se oculta. |
| S11 | Si hay varias cámaras iguales, ¿el estudiante elige la unidad o el administrador entrega cualquiera que esté libre? | El estudiante elige la unidad cuando el catálogo la lista aparte. Los objetos por cantidad, como los trípodes, se piden por número y no por serie. |
| S12 | ¿Cuántas fotos, y de dónde salen? | Hasta dos URL de Google por objeto, pegadas por el administrador. El sistema no guarda el archivo. El tope de dos fotos viene de la entrevista, no de la visita. |
| S13 | ¿Reservan desde el celular, desde el computador o desde los dos? | Desde los dos. El estudiante, sobre todo en el celular; el administrador, en la computadora de la bodega. |
| S14 | «Miguel de Santiago», ¿es el estudio, el edificio o la sede? ¿Hay más espacios además del estudio de televisión? | El estudio entra y se reserva como un espacio, con fechas y horario. En pantalla se llama «Estudio de TV · Miguel de Santiago» hasta confirmar el nombre. El administrador puede crear otros espacios en el catálogo. |
| S15 | En diciembre, ¿lo usan estudiantes reales o es un prototipo para revisar? | Prototipo para recorrerlo el 2 de diciembre. No es la salida con toda la universidad. |
| S16 | ¿Alguna cifra de la entrevista (unos 150 dólares al mes, unos 1,50, o unos 3.000 al año la página actual) es un tope? | Ninguna. No las reconoció. El despliegue es gratuito o de bajo costo. |
| S17 | ¿Qué es un día fuera de trabajo? ¿Se reserva en festivo? ¿En qué huso? | Sábado y domingo no pueden ser fecha de fin. Los festivos no están cargados. Hora de Ecuador, UTC−5, sin horario de verano. |
| S18 | ¿El sistema impide pedir un objeto de otra carrera, o solo lo mira el administrador? | El administrador marca carreras y semestres en el objeto. Si no marca ninguno, cualquiera con cuenta puede pedirlo y él verifica a mano. Si marca, el estudiante lo ve con el texto «No corresponde a tu carrera» y no puede agregarlo. |
| S19 | ¿Cuál es el horario del área y cuál puede tener cada equipo? La entrevista da 08:30 a 17:20 y computadoras de edición hasta más tarde. La visita no repitió esas horas. | El área es de lunes a viernes, 08:30 a 17:20. Cada equipo o espacio puede tener otro horario; si lo tiene, manda ese. El ejemplo de las computadoras queda como un horario más largo cargado por el administrador. Un objeto tampoco se ofrece si está en mantenimiento, dañado u oculto, o si ya no hay cantidad. |
| S20 | Si se da de baja a un estudiante que todavía tiene un equipo, ¿qué pasa con el préstamo? | Deja de poder entrar. La reserva sigue visible para los administradores hasta la devolución. |
| S21 | ¿Qué columnas lleva el reporte, además de lo que salió, a quién y qué no ha vuelto? | Entra en esta versión, como deja el resumen 5. Columnas: objeto o espacio, estudiante, inicio, fin, estado y si ya volvió. Lo descarga el administrador cuando quiere. Lo que se usa más queda para después. |
| S22 | ¿Profesores o monitores también reservan? | No. Solo estudiantes con cuenta. El cliente no los nombró. |
| S23 | ¿La reserva es por horas, por días, de un día para otro o de noche? | Fecha y hora de inicio y de fin. Puede cruzar la noche y varios días si el horario de ese ítem lo permite. Sin tope de duración. El fin no cae en sábado ni domingo. |
| S24 | Aprobar y vencer la entrega: ¿el aviso es correo, o solo el de retiro tarde lo es? | Los tres avisos salen por correo, una sola vez: aprobación, retiro no hecho a los 30 minutos y vencimiento de la entrega. No hay correo al enviar la reserva. |
| S25 | Si solo se puede prestar una parte del pedido, ¿qué pasa con el resto? | Se aprueba o se rechaza la reserva entera. El motivo explica qué sí se puede prestar y el estudiante envía otra. |
| S26 | ¿Cuáles son los estados de una reserva y cuándo cambia cada uno? | `pendiente` al enviar; `aprobada` al aprobar; `en_uso` al registrar el retiro; `entrega_vencida` si llega el fin y no hay devolución; `no_retirada` a los 30 minutos sin retiro; `devuelta` al registrar la devolución; `rechazada` al rechazar; `cancelada` si el estudiante cancela a tiempo. `no_retirada`, `devuelta`, `rechazada` y `cancelada` no cambian más. El texto de pantalla es el nombre, no solo un color. |
| S27 | El Excel de inventario que Santiago iba a compartir, ¿se importa o el administrador carga el catálogo a mano? | Lo carga en el sistema. El archivo es la lista de donde copia. No hay importador en esta versión. |

## 8. Épicas del MVP

| Épica | Qué cubre | Alcance |
| --- | --- | --- |
| E1 · Cuentas y acceso | Sesión de una hora, cuentas de administrador y de estudiante, preguntas frecuentes | §3.1, §3.2, §3.14 |
| E2 · Catálogo | Equipos, estudio, unidades, horarios, fotos, mantenimiento y daño | §3.3, §3.11, §3.17, §3.18 |
| E3 · Reservas del estudiante | Armar la reserva, enviarla, historial, cancelar y comprobante | §3.4 a §3.9, §3.16 |
| E4 · Aprobación y avisos | Aprobar o rechazar, notas, 30 minutos, correos y actualización sola | §3.6, §3.10, §3.12, §3.13, §3.15 |
| E5 · Reporte | Descargar el Excel de préstamos | §3.19 |

Las historias de usuario llegan en el avance 3.

## 9. Criterios de éxito y restricciones

**Criterios de éxito:**

- Un estudiante arma una reserva con más de un objeto, sin que se borre, y la deja esperando aprobación sin hablar con Santiago.
- Un administrador ve carrera, semestre y el uso declarado, y aprueba o rechaza desde esa pantalla.
- Si nadie retira en 30 minutos, el objeto figura otra vez como disponible y sale el correo de la regla 8.
- El estudiante ve en su historial que la reserva fue aprobada, y recibe el aviso de la regla 9 cuando vence la fecha de entrega.
- El catálogo, los equipos y las notificaciones cambian sin recargar la página a mano.
- Un estudiante reserva el estudio y, si hay dos cámaras, elige una.
- Un administrador descarga el Excel de lo que no ha vuelto sin armarlo en otra hoja.

**Restricciones:**

- El curso lo muestra el 2 de diciembre de 2026. La visita no dijo si ese día lo usan estudiantes reales (S15).
- Interfaz en React, como pidió el cliente. Catálogo, equipos y notificaciones se actualizan solos.
- No hay un tope de costo confirmado (S16).
- El inventario inicial lo carga el administrador. El Excel que iba a compartir no se importa solo (S27).
- La hora del sistema queda en S17. El horario del día es el de la entrevista, porque la visita no lo contradijo (S19).

## Uso de IA

Se usó el asistente de Cursor (Grok) para leer las fuentes de `docs/fuentes/` y redactar este borrador con las nueve secciones de la guía del 23 de noviembre. Se le pidió que no pasara a las secciones 1 a 6 ni a la 8 y 9 nada que el cliente no haya dicho. El borrador anterior del 18 de noviembre se usó solo como fuente, no como texto a copiar.

El 2 de diciembre se revisó el borrador contra la devolución del docente. El estudio de televisión, el reporte en Excel, el horario por equipo y la elección de unidad habían quedado fuera solo porque la visita del 11 de noviembre no los repitió. Los resúmenes los piden y el resumen 5 deja el reporte dentro de esta versión. Volvieron al alcance. Lo que sigue sin cifra o sin nombre queda en la sección 7. La paleta cacao se reemplazó por negro, rojo y blanco, que es lo que el cliente pidió de la USFQ y de COCOA.

Las decisiones de alcance siguen la visita cuando contradice un resumen, y el resumen cuando la visita no lo tocó. Si una frase no es lo que se oyó, se corrige antes de construir.
