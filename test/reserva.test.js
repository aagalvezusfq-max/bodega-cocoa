import test from "node:test";
import assert from "node:assert/strict";
import {
  validarFechas,
  corresponde,
  crearReserva,
  aprobar,
  rechazar,
  catalogoParaEstudiante,
} from "../src/dominio/reserva.js";

const ana = { id: "ana", nombre: "Andrés Ejemplo", carrera: "Cine", semestre: 6 };
const camara = {
  id: "cam-cine",
  nombre: "Cámara de cine",
  tipo: "unidad",
  valor: 1800,
  carreras: ["Cine"],
  desdeSemestre: 5,
  unidades: [
    { id: "u1", codigo: "CAM-01", estado: "disponible" },
    { id: "u2", codigo: "CAM-02", estado: "disponible" },
    { id: "u3", codigo: "CAM-03", estado: "danado" },
  ],
};
const tripode = {
  id: "tripode",
  nombre: "Trípode",
  tipo: "cantidad",
  cantidad: 30,
  valor: 40,
  carreras: [],
  unidades: [],
};

test("rechaza una devolución en sábado", () => {
  const mensaje = validarFechas("2026-12-04T10:00", "2026-12-05T16:00");
  assert.match(mensaje, /sábado/);
});

test("rechaza una hora fuera del horario del área", () => {
  const mensaje = validarFechas("2026-12-04T18:00", "2026-12-11T16:00");
  assert.match(mensaje, /08:30/);
});

test("la cámara de otro semestre no se agrega", () => {
  assert.equal(corresponde({ ...camara, desdeSemestre: 7 }, ana), "No corresponde a tu semestre");
});

test("reservar una cámara elige la unidad y agrega el objeto extra sin mostrar el monto", () => {
  const resultado = crearReserva({
    producto: camara,
    estudiante: ana,
    inicio: "2026-12-04T10:00",
    fin: "2026-12-11T16:00",
    uso: "Rodaje del corto",
    unidadId: "u2",
    reservas: [],
  });
  assert.equal(resultado.ok, true);
  assert.equal(resultado.reserva.lineas[0].codigo, "CAM-02");
  assert.equal(resultado.reserva.lineas[1].extra, true);
  assert.equal(JSON.stringify(resultado.reserva).includes("1800"), false);
  assert.equal(resultado.reserva.estado, "pendiente");
});

test("una reserva pendiente no aparta la unidad y la aprobación sí", () => {
  const primero = crearReserva({
    producto: camara,
    estudiante: ana,
    inicio: "2026-12-04T10:00",
    fin: "2026-12-11T16:00",
    uso: "Rodaje",
    unidadId: "u2",
    reservas: [],
  }).reserva;
  const segundo = crearReserva({
    producto: camara,
    estudiante: { ...ana, id: "bruno" },
    inicio: "2026-12-04T10:00",
    fin: "2026-12-11T16:00",
    uso: "Noticia",
    unidadId: "u2",
    reservas: [primero],
  });
  assert.equal(segundo.ok, true);
  const aprobada = aprobar(primero, [primero, segundo.reserva], [camara]);
  assert.equal(aprobada.ok, true);
  const otra = aprobar(segundo.reserva, [aprobada.reserva, segundo.reserva], [camara]);
  assert.equal(otra.ok, false);
  assert.match(otra.mensaje, /Ya no quedan/);
});

test("el rechazo exige un motivo", () => {
  const reserva = { estado: "pendiente", motivo: "" };
  assert.equal(rechazar(reserva, "  ").ok, false);
  assert.equal(rechazar(reserva, "No es de tu semestre.").ok, true);
});

test("el estudiante no ve una unidad dañada ni el valor", () => {
  const visible = catalogoParaEstudiante([camara, { ...tripode, estado: "danado" }]);
  assert.equal(visible.length, 1);
  assert.equal(visible[0].valor, undefined);
  assert.deepEqual(visible[0].unidades.map((u) => u.codigo), ["CAM-01", "CAM-02"]);
});
