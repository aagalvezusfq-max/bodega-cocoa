# Deuda técnica

Atajos del prototipo del 2 de diciembre. No son decisiones del cliente.

| # | Atajo | Qué falta |
| --- | --- | --- |
| D1 | Las reservas se guardan en `localStorage` de ese navegador. | Una base compartida, para que dos computadores vean la misma reserva. |
| D2 | El correo de aprobación, de no retirado y de entrega vencida no se envía. La pantalla lo dice en Preguntas. | El envío real, cuando se cierre el canal (PRD S24). |
| D3 | El reporte es CSV, no un libro de Excel con formato. | Confirmar las columnas con el cliente (PRD S21) y, si hace falta, un .xlsx. |
| D4 | El zip de D2L no está en el repositorio. El prototipo ya muestra ese demo: 30 productos, 100 unidades y 5 kits, en `client/public/catalogo`. | Si el archivo de D2L cambia, volver a ejecutar `npm run importar`. |
| D5 | No se crean ni se editan equipos, fotos, mantenimiento ni daño desde la pantalla. | HU-2.2. |
| D6 | No hay botón de «ya retiró» ni de «ya devolvió». El estado pasa a No retirada solo si el plazo de 30 minutos ya venció al abrir la lista. | El mostrador confirma retiro y devolución (PRD S6). |
| D7 | Una reserva es un equipo o el estudio, no varios objetos en la misma ficha. Se puede enviar otra reserva. | Armar varias líneas en un solo envío (PRD, regla 5). |
| D8 | El horario por equipo no se edita. Todos usan 08:30–17:20. | Cargar el horario de las computadoras de edición cuando el cliente lo confirme (PRD S19). |
| D9 | Las preguntas frecuentes son un texto fijo. | No hay chatbot, y el cliente dijo que no es indispensable. |
| D10 | En Render se publica el sitio estático. Cada navegador guarda sus propias reservas. | Una base compartida, para que dos computadores vean la misma reserva. |
