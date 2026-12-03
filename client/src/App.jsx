import { useEffect, useState } from "react";
import {
  aprobar,
  cancelar,
  catalogoParaEstudiante,
  cantidadLibre,
  corresponde,
  crearReserva,
  derivarEstado,
  formatoFecha,
  rechazar,
  textoDeEstado,
  unidadesLibres,
} from "../../src/dominio/reserva.js";

const CLAVE = "bodega-cocoa-reservas-v1";
const VISTAS = "bodega-cocoa-vistas-v1";
const USUARIOS = [
  { id: "ana", nombre: "Andrés Ejemplo", rol: "estudiante", carrera: "Cine", semestre: 6, clave: "demo" },
  { id: "santiago", nombre: "Santiago", rol: "administrador", clave: "demo" },
  { id: "admin2", nombre: "Administrador 2", rol: "administrador", clave: "demo" },
];
const ESTADOS = {
  pendiente: ["Pendiente", "e-pendiente"],
  aprobada: ["Aprobada", "e-aprobada"],
  en_uso: ["En uso", "e-uso"],
  devuelta: ["Devuelta", "e-devuelta"],
  rechazada: ["Rechazada", "e-rechazada"],
  cancelada: ["Cancelada", "e-cancelada"],
  no_retirada: ["No retirada", "e-noretirada"],
  entrega_vencida: ["Entrega vencida", "e-vencida"],
};

function leerReservas() {
  try {
    const lista = JSON.parse(localStorage.getItem(CLAVE) || "[]");
    const derivadas = lista.map((reserva) => derivarEstado(reserva));
    if (JSON.stringify(lista) !== JSON.stringify(derivadas)) {
      localStorage.setItem(CLAVE, JSON.stringify(derivadas));
    }
    return derivadas;
  } catch {
    return [];
  }
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function nombres(reserva) {
  const base = reserva.lineas.filter((linea) => !linea.extra).map((linea) => linea.nombre);
  if (reserva.lineas.some((linea) => linea.extra)) base.push("objeto extra");
  return base.join(" · ");
}

function Etiqueta({ estado }) {
  const [texto, clase] = ESTADOS[estado] || [estado, "e-cancelada"];
  return <span className={`etiqueta ${clase}`}>{texto}</span>;
}

function leerVistas() {
  try {
    return JSON.parse(localStorage.getItem(VISTAS) || "{}");
  } catch {
    return {};
  }
}

function marcarVistas(usuarioId, campo, ids) {
  const vistas = leerVistas();
  const previas = new Set(vistas[usuarioId]?.[campo] || []);
  ids.forEach((id) => previas.add(id));
  vistas[usuarioId] = { ...(vistas[usuarioId] || {}), [campo]: [...previas] };
  localStorage.setItem(VISTAS, JSON.stringify(vistas));
  return vistas;
}

function Punto({ cantidad }) {
  if (!cantidad) return null;
  return <span className="punto">{cantidad}</span>;
}

function Foto({ producto }) {
  if (producto.foto) {
    return <div className="foto"><img src={producto.foto} alt="" /></div>;
  }
  return <div className="foto">Sin foto</div>;
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [vista, setVista] = useState("catalogo");
  const [catalogo, setCatalogo] = useState([]);
  const [origen, setOrigen] = useState("");
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [reservas, setReservas] = useState([]);
  const [productoId, setProductoId] = useState(null);
  const [aviso, setAviso] = useState("");
  const [vistas, setVistas] = useState({});

  useEffect(() => {
    let activo = true;
    fetch("/catalogo/catalogo.json", { cache: "no-store" })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("no");
        return respuesta.json();
      })
      .then((datos) => {
        if (!activo) return;
        setCatalogo(datos.productos || []);
        setOrigen(datos.origen || "");
        setCargando(false);
      })
      .catch(() => {
        if (!activo) return;
        setErrorCarga("No se pudo cargar el catálogo. Revisa la conexión. Lo intentamos de nuevo.");
        setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    const sincronizar = () => {
      setReservas(leerReservas());
      setVistas(leerVistas());
    };
    sincronizar();
    window.addEventListener("storage", sincronizar);
    const reloj = setInterval(sincronizar, 2000);
    return () => {
      window.removeEventListener("storage", sincronizar);
      clearInterval(reloj);
    };
  }, []);

  useEffect(() => {
    if (!usuario || usuario.rol !== "estudiante" || !usuario.desde) return undefined;
    const restante = 60 * 60 * 1000 - (Date.now() - usuario.desde);
    if (restante <= 0) {
      setUsuario(null);
      setAviso("La sesión se cerró al cumplirse una hora.");
      return undefined;
    }
    const reloj = setTimeout(() => {
      setUsuario(null);
      setAviso("La sesión se cerró al cumplirse una hora.");
    }, restante);
    return () => clearTimeout(reloj);
  }, [usuario]);

  function entrar(persona) {
    setUsuario({ ...persona, desde: Date.now() });
    setVista(persona.rol === "administrador" ? "admin" : "catalogo");
    setAviso("");
    setProductoId(null);
  }

  function verHistorial() {
    setVista("historial");
    const ids = reservas
      .filter((reserva) => reserva.estudianteId === usuario.id && reserva.estado === "aprobada")
      .map((reserva) => reserva.id);
    setVistas(marcarVistas(usuario.id, "aprobadas", ids));
  }

  function verReservas() {
    setVista("admin");
    const ids = reservas.filter((reserva) => reserva.estado === "pendiente").map((reserva) => reserva.id);
    setVistas(marcarVistas(usuario.id, "pendientes", ids));
  }

  const vistasUsuario = vistas[usuario?.id] || {};
  const avisosEstudiante = usuario?.rol === "estudiante"
    ? reservas.filter((reserva) => (
      reserva.estudianteId === usuario.id
      && reserva.estado === "aprobada"
      && !(vistasUsuario.aprobadas || []).includes(reserva.id)
    )).length
    : 0;
  const avisosAdmin = usuario?.rol === "administrador"
    ? reservas.filter((reserva) => reserva.estado === "pendiente" && !(vistasUsuario.pendientes || []).includes(reserva.id)).length
    : 0;

  function guardar(lista) {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
    setReservas(lista);
  }

  const visible = usuario?.rol === "administrador" ? catalogo : catalogoParaEstudiante(catalogo);
  const producto = catalogo.find((item) => item.id === productoId);

  return (
    <div className="marco">
      <header className="barra">
        <button className="marca" type="button" onClick={() => setVista(usuario?.rol === "administrador" ? "admin" : "catalogo")}>
          Bodega COCOA
        </button>
        {usuario ? (
          <nav className="nav">
            {usuario.rol === "estudiante" && (
              <>
                <button type="button" className={vista === "catalogo" || vista === "ficha" ? "activa" : ""} onClick={() => setVista("catalogo")}>Catálogo</button>
                <button type="button" className={vista === "historial" ? "activa" : ""} onClick={verHistorial}>
                  Mis reservas
                  <Punto cantidad={avisosEstudiante} />
                </button>
                <button type="button" className={vista === "preguntas" ? "activa" : ""} onClick={() => setVista("preguntas")}>Preguntas</button>
              </>
            )}
            {usuario.rol === "administrador" && (
              <button type="button" className="activa" onClick={verReservas}>
                Reservas
                <Punto cantidad={avisosAdmin} />
              </button>
            )}
            <span className="cuenta">{usuario.nombre}</span>
            <button type="button" onClick={() => { setUsuario(null); setVista("catalogo"); setAviso(""); }}>Salir</button>
          </nav>
        ) : null}
      </header>

      {aviso && <p className="exito">{aviso}</p>}
      {origen === "respaldo" && (
        <p className="aviso">Este es el catálogo de respaldo, no el archivo de D2L. Para usar el demo oficial, copia catalogo_demo_estudiantes.zip en data/ y ejecuta npm run importar.</p>
      )}

      {!usuario && <Entrada onEntrar={entrar} />}
      {usuario?.rol === "estudiante" && vista === "catalogo" && (
        <Catalogo
          cargando={cargando}
          errorCarga={errorCarga}
          productos={visible}
          reservas={reservas}
          estudiante={usuario}
          onAbrir={(id) => { setProductoId(id); setVista("ficha"); setAviso(""); }}
        />
      )}
      {usuario?.rol === "estudiante" && vista === "ficha" && producto && (
        <Ficha
          producto={producto}
          estudiante={usuario}
          reservas={reservas}
          onVolver={() => setVista("catalogo")}
          onEnviar={(reserva) => {
            guardar([reserva, ...reservas]);
            setVista("historial");
            setAviso("Reserva enviada. Queda pendiente hasta que un administrador la apruebe.");
          }}
        />
      )}
      {usuario?.rol === "estudiante" && vista === "historial" && (
        <Historial
          reservas={reservas.filter((reserva) => reserva.estudianteId === usuario.id)}
          onCancelar={(id) => {
            const actual = reservas.find((reserva) => reserva.id === id);
            const resultado = cancelar(actual);
            if (!resultado.ok) {
              setAviso("");
              return resultado.mensaje;
            }
            guardar(reservas.map((reserva) => (reserva.id === id ? resultado.reserva : reserva)));
            return "";
          }}
        />
      )}
      {usuario?.rol === "estudiante" && vista === "preguntas" && <Preguntas />}
      {usuario?.rol === "administrador" && (
        <Admin
          reservas={reservas}
          catalogo={catalogo}
          onGuardar={guardar}
        />
      )}
    </div>
  );
}

function Entrada({ onEntrar }) {
  return (
    <section className="tarjeta">
      <h1>Entrar</h1>
      <p>Cuentas de demostración para la presentación. El botón entra directo.</p>
      <div className="entrada">
        {USUARIOS.map((persona) => (
          <article key={persona.id} className="tarjeta">
            <h2>{persona.nombre}</h2>
            <p className="ayuda">
              {persona.rol === "estudiante"
                ? `${persona.carrera} · ${persona.semestre}.º semestre`
                : "Administrador"}
            </p>
            <button className={persona.id === "ana" ? "btn btn-primario" : "btn btn-secundario"} type="button" onClick={() => onEntrar(persona)}>
              Entrar como {persona.nombre}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Catalogo({ cargando, errorCarga, productos, reservas, estudiante, onAbrir }) {
  const [busqueda, setBusqueda] = useState("");
  if (cargando) return <p>Cargando el catálogo…</p>;
  if (errorCarga) return <p className="error">{errorCarga}</p>;
  const lista = productos.filter((producto) => {
    const texto = normalizar(`${producto.nombre} ${producto.descripcion || ""}`);
    return texto.includes(normalizar(busqueda.trim()));
  });
  return (
    <section>
      <h1>Catálogo</h1>
      <div className="campo" style={{ margin: "16px 0" }}>
        <label htmlFor="buscar">Buscar un equipo</label>
        <input id="buscar" value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} placeholder="Cámara, trípode, estudio" />
      </div>
      {lista.length === 0 && (
        <div className="vacia">
          <p>No hay equipos con ese nombre.</p>
          <button className="btn btn-secundario" type="button" onClick={() => setBusqueda("")}>Ver el catálogo</button>
        </div>
      )}
      <div className="rejilla">
        {lista.map((producto) => {
          const bloqueo = corresponde(producto, estudiante);
          const mantenimiento = producto.estado === "mantenimiento";
          const libres = producto.tipo === "unidad"
            ? unidadesLibres(producto, reservas).length
            : cantidadLibre(producto.tipo === "espacio" ? { ...producto, cantidad: 1 } : producto, reservas);
          const quieto = mantenimiento || bloqueo || libres === 0;
          return (
            <button key={producto.id} type="button" className={quieto ? "equipo quieto" : "equipo"} onClick={() => onAbrir(producto.id)}>
              <Foto producto={producto} />
              {mantenimiento && <span className="etiqueta e-mantenimiento">En mantenimiento</span>}
              {bloqueo && <span className="etiqueta e-cancelada">{bloqueo}</span>}
              <h2>{producto.nombre}</h2>
              <p className="ayuda">{producto.descripcion}</p>
              <strong>
                {producto.tipo === "espacio" ? "Espacio" : libres === 0 ? "No quedan" : `Quedan ${libres}${producto.tipo === "cantidad" ? ` de ${producto.cantidad}` : ""}`}
              </strong>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Ficha({ producto, estudiante, reservas, onVolver, onEnviar }) {
  const libres = producto.tipo === "unidad" ? unidadesLibres(producto, reservas) : [];
  const [inicio, setInicio] = useState("2026-12-04T10:00");
  const [fin, setFin] = useState("2026-12-11T16:00");
  const [uso, setUso] = useState("Rodaje del corto de semestre");
  const [unidadId, setUnidadId] = useState(libres[0]?.id || "");
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState("");
  const [confirma, setConfirma] = useState(false);
  const bloqueo = corresponde(producto, estudiante);
  const mantenimiento = producto.estado === "mantenimiento";

  function armar() {
    return crearReserva({
      producto,
      estudiante,
      inicio,
      fin,
      uso,
      cantidad,
      unidadId,
      reservas,
    });
  }

  function pedirEnvio() {
    const resultado = armar();
    if (!resultado.ok) {
      setMensaje(resultado.mensaje);
      setConfirma(false);
      return;
    }
    setMensaje("");
    setConfirma(true);
  }

  function confirmarEnvio() {
    const resultado = armar();
    if (!resultado.ok) {
      setMensaje(resultado.mensaje);
      setConfirma(false);
      return;
    }
    onEnviar(resultado.reserva);
  }

  return (
    <section className="tarjeta">
      <button className="btn btn-secundario" type="button" onClick={onVolver}>Volver al catálogo</button>
      <Foto producto={producto} />
      <h1>{producto.nombre}</h1>
      <p>{producto.descripcion}</p>
      <p className="ayuda">Horario 08:30–17:20, de lunes a viernes, salvo que este equipo tenga otro.</p>
      {mantenimiento && <p className="aviso">Este equipo está en mantenimiento. Elige otro del catálogo.</p>}
      {bloqueo && <p className="aviso">{bloqueo}.</p>}
      {producto.tipo === "unidad" && (
        <div className="campo">
          <label htmlFor="unidad">Unidad</label>
          <select id="unidad" value={unidadId} onChange={(evento) => setUnidadId(evento.target.value)}>
            {libres.map((unidad) => <option key={unidad.id} value={unidad.id}>{unidad.codigo}</option>)}
          </select>
        </div>
      )}
      {(producto.tipo === "cantidad" || producto.tipo === "kit") && (
        <div className="campo">
          <label htmlFor="cantidad">Cantidad</label>
          <input id="cantidad" type="number" min="1" value={cantidad} onChange={(evento) => setCantidad(evento.target.value)} />
        </div>
      )}
      <div className="fila">
        <div className="campo">
          <label htmlFor="inicio">Inicio</label>
          <input id="inicio" type="datetime-local" value={inicio} onChange={(evento) => setInicio(evento.target.value)} />
        </div>
        <div className="campo">
          <label htmlFor="fin">Devolución</label>
          <input id="fin" type="datetime-local" value={fin} onChange={(evento) => setFin(evento.target.value)} />
        </div>
      </div>
      <div className={`campo${mensaje ? " malo" : ""}`}>
        <label htmlFor="uso">Para qué lo vas a usar</label>
        <input id="uso" value={uso} onChange={(evento) => setUso(evento.target.value)} />
        <p className="ayuda">Sin este texto no se puede enviar la reserva.</p>
      </div>
      {mensaje && <p className="error">{mensaje}</p>}
      {confirma ? (
        <div className="confirma">
          <p>¿Envías la reserva de {producto.nombre}? Queda pendiente hasta que un administrador la apruebe.</p>
          <div className="fila">
            <button className="btn btn-primario" type="button" onClick={confirmarEnvio}>Sí, enviar</button>
            <button className="btn btn-secundario" type="button" onClick={() => setConfirma(false)}>Volver</button>
          </div>
        </div>
      ) : (
        <button className="btn btn-primario" type="button" onClick={pedirEnvio} disabled={Boolean(bloqueo) || mantenimiento}>
          Enviar reserva
        </button>
      )}
    </section>
  );
}

function Historial({ reservas, onCancelar }) {
  const [error, setError] = useState("");
  const [confirmaId, setConfirmaId] = useState("");
  if (reservas.length === 0) {
    return (
      <section className="vacia">
        <h1>Mis reservas</h1>
        <p>Todavía no tienes reservas.</p>
      </section>
    );
  }
  return (
    <section>
      <h1>Mis reservas</h1>
      <div className="rejilla">
        {reservas.map((reserva) => (
          <article key={reserva.id} className="tarjeta">
            <Etiqueta estado={reserva.estado} />
            <h2>{nombres(reserva)}</h2>
            {reserva.estado === "aprobada" && <p className="ayuda">Se devuelve el {formatoFecha(reserva.fin)}</p>}
            <p>{formatoFecha(reserva.inicio)} – {formatoFecha(reserva.fin)}</p>
            <p>{textoDeEstado(reserva)}</p>
            <p className="ayuda">Uso: {reserva.uso}</p>
            {["pendiente", "aprobada"].includes(reserva.estado) && (
              confirmaId === reserva.id ? (
                <div className="confirma">
                  <p>¿Cancelas esta reserva de {nombres(reserva)}?</p>
                  <div className="fila">
                    <button className="btn btn-primario" type="button" onClick={() => { setError(onCancelar(reserva.id)); setConfirmaId(""); }}>Sí, cancelar</button>
                    <button className="btn btn-secundario" type="button" onClick={() => setConfirmaId("")}>Volver</button>
                  </div>
                </div>
              ) : (
                <button className="btn btn-secundario" type="button" onClick={() => { setError(""); setConfirmaId(reserva.id); }}>
                  Cancelar reserva
                </button>
              )
            )}
          </article>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

function Admin({ reservas, catalogo, onGuardar }) {
  const [elegida, setElegida] = useState(reservas[0]?.id || "");
  const [motivo, setMotivo] = useState("");
  const [nota, setNota] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [confirma, setConfirma] = useState("");
  const [abiertaId, setAbiertaId] = useState("");
  const [cerrando, setCerrando] = useState(false);
  const reserva = reservas.find((item) => item.id === elegida) || reservas[0];

  function cerrar() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAbiertaId("");
      setCerrando(false);
      return;
    }
    setCerrando(true);
  }

  function alCerrar(evento) {
    if (evento.animationName !== "cerrar") return;
    setAbiertaId("");
    setCerrando(false);
  }

  function actualizar(resultado) {
    if (!resultado.ok) {
      setMensaje(resultado.mensaje);
      return;
    }
    const siguiente = { ...resultado.reserva, notaInterna: nota };
    onGuardar(reservas.map((item) => (item.id === siguiente.id ? siguiente : item)));
    setMensaje(siguiente.estado === "aprobada" ? "Reserva aprobada." : "Reserva rechazada. El estudiante verá el motivo.");
    setMotivo("");
    cerrar();
  }

  function alternar(item) {
    if (abiertaId === item.id) {
      cerrar();
      return;
    }
    setCerrando(false);
    setElegida(item.id);
    setAbiertaId(item.id);
    setMensaje("");
    setNota(item.notaInterna || "");
    setConfirma("");
    setMotivo("");
  }

  function pedir(accion) {
    setMensaje("");
    if (accion === "rechazar" && !motivo.trim()) {
      setMensaje(rechazar(reserva, motivo).mensaje);
      return;
    }
    setConfirma(accion);
  }

  function confirmar() {
    const resultado = confirma === "aprobar"
      ? aprobar(reserva, reservas, catalogo)
      : rechazar(reserva, motivo);
    setConfirma("");
    actualizar(resultado);
  }

  function descargar() {
    const filas = ["objeto,estudiante,inicio,fin,estado,volvio"];
    reservas.forEach((item) => {
      const objeto = item.lineas.filter((linea) => !linea.extra).map((linea) => linea.nombre).join(" + ");
      const volvio = item.estado === "devuelta" ? "sí" : "no";
      filas.push([objeto, item.estudiante, item.inicio, item.fin, item.estado, volvio].join(","));
    });
    const blob = new Blob([`\uFEFF${filas.join("\n")}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "reporte-bodega.csv";
    enlace.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section>
      <div className="fila" style={{ justifyContent: "space-between" }}>
        <h1>Reservas por revisar</h1>
        <button className="btn btn-secundario" type="button" onClick={descargar}>Descargar Excel</button>
      </div>
      {reservas.length === 0 && <div className="vacia"><p>Todavía no hay reservas.</p></div>}
      {reservas.length > 0 && (
        <table>
          <thead>
            <tr><th>Estudiante</th><th>Equipo</th><th>Devolución</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {reservas.map((item) => (
              <tr
                key={item.id}
                className={`${abiertaId === item.id ? "elegida" : ""} ${item.estado === "pendiente" ? "pendiente" : ""}`}
              >
                <td><button type="button" style={{ background: "none", border: "none", color: "var(--color-acento)", fontWeight: 700, padding: 0 }} onClick={() => alternar(item)}>{item.estudiante}</button><br /><span className="ayuda">{item.carrera} · {item.semestre}.º semestre</span></td>
                <td>
                  {nombres(item)}
                  {item.estado === "aprobada" && <><br /><span className="ayuda">Se devuelve el {formatoFecha(item.fin)}</span></>}
                </td>
                <td>{formatoFecha(item.fin)}</td>
                <td>
                  <span className="estado-fila">
                    <Etiqueta estado={item.estado} />
                    {item.estado === "pendiente" && (
                      <button
                        type="button"
                        className={abiertaId === item.id ? "flecha abierta" : "flecha"}
                        aria-expanded={abiertaId === item.id}
                        aria-label={abiertaId === item.id ? "Cerrar la solicitud" : "Abrir la solicitud"}
                        onClick={() => alternar(item)}
                      />
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {reserva && abiertaId === reserva.id && (reserva.estado === "pendiente" || cerrando) && (
        <article className={cerrando ? "tarjeta pendiente cerrando" : "tarjeta pendiente"} onAnimationEnd={alCerrar}>
          <h2>{reserva.estudiante}</h2>
          <p>{reserva.carrera} · {reserva.semestre}.º semestre</p>
          <p>Equipo: {nombres(reserva)}</p>
          <p>Uso declarado: {reserva.uso}</p>
          {reserva.lineas.some((linea) => {
            const producto = catalogo.find((item) => item.id === linea.productoId);
            return producto?.valor > 500 && !linea.extra;
          }) && <p className="nota"><strong>Nota interna</strong><br />Este equipo pasa de 500 dólares. La reserva lleva un objeto extra. El estudiante no ve el monto.</p>}
          <div className="campo">
            <label htmlFor="nota">Nota interna</label>
            <textarea id="nota" value={nota} onChange={(evento) => setNota(evento.target.value)} />
            <p className="ayuda">Solo la ven los administradores.</p>
          </div>
          {reserva.estado === "pendiente" && (
            <>
              <div className="campo">
                <label htmlFor="motivo">Motivo del rechazo</label>
                <input id="motivo" value={motivo} onChange={(evento) => setMotivo(evento.target.value)} />
              </div>
              {confirma ? (
                <div className="confirma">
                  <p>
                    {confirma === "aprobar"
                      ? `¿Apruebas la reserva de ${reserva.estudiante}? ${nombres(reserva)} queda apartado.`
                      : `¿Rechazas la reserva de ${reserva.estudiante}? Va a leer este motivo: ${motivo.trim()}`}
                  </p>
                  <div className="fila">
                    <button className="btn btn-primario" type="button" onClick={confirmar}>
                      {confirma === "aprobar" ? "Sí, aprobar" : "Sí, rechazar"}
                    </button>
                    <button className="btn btn-secundario" type="button" onClick={() => setConfirma("")}>Volver</button>
                  </div>
                </div>
              ) : (
                <div className="fila">
                  <button className="btn btn-primario" type="button" onClick={() => pedir("aprobar")}>Aprobar reserva</button>
                  <button className="btn btn-secundario" type="button" onClick={() => pedir("rechazar")}>Rechazar</button>
                </div>
              )}
            </>
          )}
          {mensaje && <p className={mensaje.startsWith("Ya") || mensaje.startsWith("Escribe") || mensaje.startsWith("Solo") ? "error" : "exito"}>{mensaje}</p>}
        </article>
      )}
    </section>
  );
}

function Preguntas() {
  return (
    <section className="tarjeta">
      <h1>Preguntas frecuentes</h1>
      <h2>¿Puedo pedir varios equipos?</h2>
      <p>Sí. Puedes armar otra reserva, o pedir una cantidad cuando el objeto se presta así. Treinta trípodes cuentan como un solo objeto.</p>
      <h2>¿Cuándo lo retiro?</h2>
      <p>Cuando la reserva está aprobada, tienes 30 minutos a partir de la hora de inicio.</p>
      <h2>¿Puedo devolver un sábado?</h2>
      <p>No. La devolución tiene que caer en un día de trabajo, dentro del horario del equipo.</p>
      <h2>¿Quién me avisa?</h2>
      <p>Ves el estado en Mis reservas. El correo de aprobación todavía no sale de este prototipo.</p>
    </section>
  );
}
