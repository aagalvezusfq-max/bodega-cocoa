import fs from "node:fs";
import path from "node:path";

const raiz = process.cwd();
const zipEnData = path.resolve("data/catalogo_demo_estudiantes.zip");
const zipDescargas = "C:\\Users\\estudiante\\Downloads\\catalogo_demo_estudiantes.zip";
const dest = path.resolve("data/catalogo-demo");
const fotosPublicas = path.resolve("client/public/catalogo/fotos");
const salida = path.resolve("client/public/catalogo/catalogo.json");

function parseCsv(texto) {
  const filas = [];
  let fila = [];
  let celda = "";
  let comillas = false;
  for (let i = 0; i < texto.length; i += 1) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') {
        celda += '"';
        i += 1;
      } else if (c === '"') comillas = false;
      else celda += c;
    } else if (c === '"') comillas = true;
    else if (c === ",") {
      fila.push(celda);
      celda = "";
    } else if (c === "\n") {
      fila.push(celda);
      filas.push(fila);
      fila = [];
      celda = "";
    } else if (c !== "\r") celda += c;
  }
  if (celda.length || fila.length) {
    fila.push(celda);
    filas.push(fila);
  }
  const encabezados = (filas.shift() || []).map((nombre, indice) => (
    indice === 0 ? nombre.replace(/^\uFEFF/, "") : nombre
  ));
  return filas
    .filter((campos) => campos.some((valor) => valor.trim()))
    .map((campos) => {
      const objeto = {};
      encabezados.forEach((nombre, indice) => {
        objeto[nombre] = campos[indice] || "";
      });
      return objeto;
    });
}

function leer(nombre) {
  return parseCsv(fs.readFileSync(path.join(dest, "csv", nombre), "utf8"));
}

function corto(texto) {
  const limpio = (texto || "").replace(/\s+/g, " ").trim();
  if (limpio.length <= 160) return limpio;
  return `${limpio.slice(0, 157)}…`;
}

if (!fs.existsSync(path.join(dest, "csv", "products.csv"))) {
  const zip = fs.existsSync(zipEnData) ? zipEnData : zipDescargas;
  if (!fs.existsSync(zip)) {
    console.error("No está catalogo_demo_estudiantes.zip en data/ ni en Descargas.");
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(zipEnData), { recursive: true });
  if (!fs.existsSync(zipEnData)) fs.copyFileSync(zip, zipEnData);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  const { execSync } = await import("node:child_process");
  execSync(
    `powershell -NoProfile -Command "Expand-Archive -Force -LiteralPath '${zipEnData.replaceAll("'", "''")}' -DestinationPath '${dest.replaceAll("'", "''")}'"`,
    { stdio: "inherit" }
  );
}

const productosCsv = leer("products.csv");
const assets = leer("assets.csv");
const stock = leer("stock_items.csv");
const kits = leer("kits.csv");
const imagenes = leer("product_images.csv");
const categorias = leer("categories.csv");

const categoriaDe = new Map(categorias.map((fila) => [fila.id, fila.name]));
const fotoDe = new Map();
imagenes
  .filter((fila) => fila.is_primary === "True" || !fotoDe.has(fila.product_id))
  .forEach((fila) => {
    if (fila.is_primary === "True" || !fotoDe.has(fila.product_id)) fotoDe.set(fila.product_id, fila.storage_path);
  });
for (const kit of kits) {
  const nombreKit = kit.name.toLowerCase();
  if (!kit.image_path) continue;
  for (const producto of productosCsv) {
    const nombre = producto.name.toLowerCase();
    if (!fotoDe.has(producto.id) && nombre.length > 6 && nombreKit.includes(nombre)) {
      fotoDe.set(producto.id, kit.image_path);
    }
  }
}

const unidadesDe = new Map();
for (const asset of assets) {
  const lista = unidadesDe.get(asset.product_id) || [];
  lista.push(asset);
  unidadesDe.set(asset.product_id, lista);
}
const stockDe = new Map();
for (const lote of stock) {
  const actual = stockDe.get(lote.product_id) || 0;
  stockDe.set(lote.product_id, actual + Number(lote.quantity || 0));
}

function foto(archivo) {
  if (!archivo) return "";
  return `/catalogo/fotos/${archivo}`;
}

const productos = productosCsv.map((producto) => {
  const unidades = (unidadesDe.get(producto.id) || []).map((asset) => ({
    id: `a-${asset.id}`,
    codigo: asset.serial_number || `unidad ${asset.id}`,
    estado: "disponible",
  }));
  const precios = (unidadesDe.get(producto.id) || []).map((asset) => Number(asset.cost_price) || 0);
  const categoria = categoriaDe.get(producto.category_id) || "";
  const base = {
    id: `p-${producto.id}`,
    nombre: producto.name,
    valor: precios.length ? Math.max(...precios) : 0,
    carreras: [],
    desdeSemestre: null,
    descripcion: [categoria, producto.vendor, corto(producto.description)].filter(Boolean).join(" · "),
    foto: foto(fotoDe.get(producto.id)),
    estado: "disponible",
    unidades: [],
  };
  if (unidades.length) {
    return { ...base, tipo: "unidad", unidades };
  }
  return { ...base, tipo: "cantidad", cantidad: stockDe.get(producto.id) || 0, unidades: [] };
});

for (const kit of kits) {
  productos.push({
    id: `k-${kit.id}`,
    nombre: kit.name,
    tipo: "kit",
    cantidad: Number(kit.available_count || kit.total_count || 1),
    valor: 0,
    carreras: [],
    desdeSemestre: null,
    descripcion: corto(kit.description) || "Se reserva el kit, no cada pieza.",
    foto: foto(kit.image_path),
    estado: "disponible",
    unidades: [],
  });
}

fs.mkdirSync(fotosPublicas, { recursive: true });
fs.cpSync(path.join(dest, "fotos"), fotosPublicas, { recursive: true });
fs.writeFileSync(salida, JSON.stringify({ origen: "demo", productos }, null, 2));

const unidades = productos.reduce((suma, producto) => suma + producto.unidades.length, 0);
const kitsN = productos.filter((producto) => producto.tipo === "kit").length;
console.log(`Importados ${productos.length - kitsN} productos, ${unidades} unidades y ${kitsN} kits.`);
