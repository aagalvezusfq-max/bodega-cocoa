const HORARIO_AREA = { apertura: "08:30", cierre: "17:20", dias: [1, 2, 3, 4, 5] };
const ESTADOS_QUE_APARTAN = ["aprobada", "en_uso", "entrega_vencida"];

function fecha(valor) {
  const d = new Date(valor);
  return Number.isNaN(d.getTime()) ? null : d;
}

function minutos(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function horarioDe(producto) {
  return producto?.horario || HORARIO_AREA;
}

function dentroDeHorario(d, horario) {
  if (!horario.dias.includes(d.getDay())) return false;
  const m = d.getHours() * 60 + d.getMinutes();
  return m >= minutos(horario.apertura) && m <= minutos(horario.cierre);
}

export function validarFechas(inicio, fin, horario = HORARIO_AREA) {
  const a = fecha(inicio);
  const b = fecha(fin);
  if (!a || !b) return "Elige fecha y hora de inicio y de devolución.";
  if (b <= a) return "La devolución tiene que ser después del inicio.";
  if (b.getDay() === 0 || b.getDay() === 6) {
    return "No se puede devolver en sábado ni en domingo. Elige un día de trabajo.";
  }
  if (!dentroDeHorario(a, horario) || !dentroDeHorario(b, horario)) {
    return `Esa hora está fuera del horario. El horario es ${horario.apertura}–${horario.cierre}.`;
  }
  return null;
}

export function corresponde(producto, estudiante) {
  if (producto.carreras?.length && !producto.carreras.includes(estudiante.carrera)) {
    return "No corresponde a tu carrera";
  }
  if (producto.desdeSemestre && estudiante.semestre < producto.desdeSemestre) {
    return "No corresponde a tu semestre";
  }
  return null;
}

function reservasQueApartan(reservas, ignorarId) {
  return reservas.filter(
    (r) => ESTADOS_QUE_APARTAN.includes(r.estado) && r.id !== ignorarId
  );
}

export function unidadesLibres(producto, reservas, ignorarId) {
  const tomadas = new Set();
  for (const reserva of reservasQueApartan(reservas, ignorarId)) {
    for (const linea of reserva.lineas) {
      if (linea.unidadId && !linea.extra) tomadas.add(linea.unidadId);
    }
  }
  return (producto.unidades || []).filter(
    (u) => u.estado === "disponible" && !tomadas.has(u.id)
  );
}

export function cantidadLibre(producto, reservas, ignorarId) {
  const usada = reservasQueApartan(reservas, ignorarId).reduce((suma, reserva) => {
    return (
      suma +
      reserva.lineas
        .filter((linea) => linea.productoId === producto.id && !linea.extra && !linea.unidadId)
        .reduce((s, linea) => s + linea.cantidad, 0)
    );
  }, 0);
  return Math.max(0, (producto.cantidad || 0) - usada);
}

export function crearReserva({ producto, estudiante, inicio, fin, uso, cantidad, unidadId, reservas }) {
  const horario = horarioDe(producto);
  const errorFecha = validarFechas(inicio, fin, horario);
  if (errorFecha) return { ok: false, mensaje: errorFecha };
  const carrera = corresponde(producto, estudiante);
  if (carrera) return { ok: false, mensaje: carrera + "." };
  const texto = (uso || "").trim();
  if (!texto) return { ok: false, mensaje: "Escribe para qué vas a usar los equipos." };
  if (producto.estado === "mantenimiento") {
    return { ok: false, mensaje: "Este equipo está en mantenimiento. Elige otro del catálogo." };
  }

  let linea;
  if (producto.tipo === "unidad") {
    const libre = unidadesLibres(producto, reservas).find((u) => u.id === unidadId);
    if (!libre) return { ok: false, mensaje: "Esa unidad ya no está libre. Elige otra." };
    linea = { productoId: producto.id, nombre: producto.nombre, unidadId: libre.id, codigo: libre.codigo, cantidad: 1 };
  } else if (producto.tipo === "espacio") {
    if (cantidadLibre({ ...producto, cantidad: 1 }, reservas) < 1) {
      return { ok: false, mensaje: "El estudio ya está reservado en esas fechas." };
    }
    linea = { productoId: producto.id, nombre: producto.nombre, cantidad: 1 };
  } else {
    const n = Number(cantidad);
    if (!Number.isInteger(n) || n < 1) {
      return { ok: false, mensaje: "Indica cuántos necesitas, con un número entero." };
    }
    const libre = producto.tipo === "kit" || producto.tipo === "cantidad"
      ? cantidadLibre(producto, reservas)
      : 0;
    if (n > libre) return { ok: false, mensaje: "Ya no quedan tantas unidades. Baja la cantidad." };
    linea = { productoId: producto.id, nombre: producto.nombre, cantidad: n };
  }

  const lineas = [linea];
  if (producto.valor > 500) {
    lineas.push({
      productoId: producto.id,
      nombre: `${producto.nombre} · objeto extra`,
      cantidad: 1,
      extra: true,
    });
  }

  return {
    ok: true,
    reserva: {
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      estudianteId: estudiante.id,
      estudiante: estudiante.nombre,
      carrera: estudiante.carrera,
      semestre: estudiante.semestre,
      lineas,
      inicio,
      fin,
      uso: texto,
      estado: "pendiente",
      motivo: "",
      notaInterna: "",
      creadaEn: new Date().toISOString(),
    },
  };
}

export function aprobar(reserva, reservas, catalogo) {
  if (reserva.estado !== "pendiente") {
    return { ok: false, mensaje: "Solo se puede aprobar una reserva pendiente." };
  }
  for (const linea of reserva.lineas) {
    if (linea.extra) continue;
    const producto = catalogo.find((p) => p.id === linea.productoId);
    if (!producto) return { ok: false, mensaje: "Ese equipo ya no está en el catálogo." };
    if (linea.unidadId) {
      const libre = unidadesLibres(producto, reservas, reserva.id).some((u) => u.id === linea.unidadId);
      if (!libre) return { ok: false, mensaje: "Ya no quedan unidades. No se puede aprobar." };
    } else {
      const base = producto.tipo === "espacio" ? { ...producto, cantidad: 1 } : producto;
      if (cantidadLibre(base, reservas, reserva.id) < linea.cantidad) {
        return { ok: false, mensaje: "Ya no quedan unidades. No se puede aprobar." };
      }
    }
  }
  return {
    ok: true,
    reserva: { ...reserva, estado: "aprobada", aprobadaEn: new Date().toISOString() },
  };
}

export function rechazar(reserva, motivo) {
  const texto = (motivo || "").trim();
  if (!texto) return { ok: false, mensaje: "Escribe el motivo para que el estudiante sepa por qué." };
  if (reserva.estado !== "pendiente") {
    return { ok: false, mensaje: "Solo se puede rechazar una reserva pendiente." };
  }
  return { ok: true, reserva: { ...reserva, estado: "rechazada", motivo: texto } };
}

export function cancelar(reserva, ahora = new Date()) {
  if (!["pendiente", "aprobada"].includes(reserva.estado)) {
    return { ok: false, mensaje: "Esta reserva ya no se puede cancelar." };
  }
  const fin = fecha(reserva.fin);
  if (fin && ahora.getTime() > fin.getTime() - 60 * 60 * 1000) {
    return { ok: false, mensaje: "Solo puedes cancelar hasta una hora antes de la devolución." };
  }
  return { ok: true, reserva: { ...reserva, estado: "cancelada" } };
}

export function derivarEstado(reserva, ahora = new Date()) {
  if (reserva.estado === "aprobada") {
    const inicio = fecha(reserva.inicio);
    const aprobada = fecha(reserva.aprobadaEn) || inicio;
    const limite = new Date(Math.max(inicio.getTime(), aprobada.getTime()) + 30 * 60 * 1000);
    if (ahora > limite) return { ...reserva, estado: "no_retirada" };
  }
  if (reserva.estado === "en_uso") {
    const fin = fecha(reserva.fin);
    if (fin && ahora > fin) return { ...reserva, estado: "entrega_vencida" };
  }
  return reserva;
}

export function textoDeEstado(reserva) {
  const nombres = reserva.lineas.filter((l) => !l.extra).map((l) => {
    if (l.codigo) return `${l.nombre} ${l.codigo}`;
    if (l.cantidad > 1) return `${l.cantidad} ${l.nombre.toLowerCase()}`;
    return l.nombre;
  });
  const objetos = nombres.join(", ");
  if (reserva.estado === "pendiente") return "Enviada. Falta que un administrador la apruebe.";
  if (reserva.estado === "aprobada") {
    return `Aprobada. Retírala el ${formatoFecha(reserva.inicio)}. Tienes 30 minutos a partir de esa hora.`;
  }
  if (reserva.estado === "en_uso") return `Devuélvelo el ${formatoFecha(reserva.fin)} en la bodega.`;
  if (reserva.estado === "devuelta") return "Devuelta.";
  if (reserva.estado === "rechazada") return reserva.motivo;
  if (reserva.estado === "cancelada") return "Cancelaste esta reserva.";
  if (reserva.estado === "no_retirada") {
    return "Pasaron 30 minutos y no se retiró. El equipo volvió a quedar disponible.";
  }
  if (reserva.estado === "entrega_vencida") {
    return "La fecha de entrega ya pasó. Devuelve el equipo en la bodega el próximo día de trabajo.";
  }
  return objetos;
}

export function formatoFecha(iso) {
  const d = fecha(iso);
  if (!d) return "";
  const dias = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${dias[d.getDay()]} ${d.getDate()} ${meses[d.getMonth()]} · ${hh}:${mm}`;
}

export function catalogoParaEstudiante(productos) {
  return productos
    .filter((p) => p.estado !== "danado")
    .map((p) => {
      const { valor, ...resto } = p;
      return {
        ...resto,
        unidades: (resto.unidades || []).filter((u) => u.estado !== "danado"),
      };
    });
}

export { HORARIO_AREA };
