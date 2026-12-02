import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const zip = path.resolve("data/catalogo_demo_estudiantes.zip");
const dest = path.resolve("data/catalogo-demo");
const salida = path.resolve("client/public/catalogo/catalogo.json");

if (!fs.existsSync(zip)) {
  console.error("Copia catalogo_demo_estudiantes.zip en la carpeta data/ y vuelve a ejecutar npm run importar.");
  process.exit(1);
}

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });
execSync(
  `powershell -NoProfile -Command "Expand-Archive -Force -LiteralPath '${zip.replaceAll("'", "''")}' -DestinationPath '${dest.replaceAll("'", "''")}'"`,
  { stdio: "inherit" }
);

const jsons = [];
function caminar(dir) {
  for (const nombre of fs.readdirSync(dir)) {
    const ruta = path.join(dir, nombre);
    const stat = fs.statSync(ruta);
    if (stat.isDirectory()) caminar(ruta);
    else if (nombre.endsWith(".json")) jsons.push(ruta);
  }
}
caminar(dest);

if (jsons.length === 0) {
  console.error("El zip no trae un JSON. El catálogo de respaldo sigue en uso.");
  process.exit(1);
}

const crudo = JSON.parse(fs.readFileSync(jsons[0], "utf8"));
const lista = Array.isArray(crudo) ? crudo : crudo.productos || crudo.products || crudo.items || [];
if (!Array.isArray(lista) || lista.length === 0) {
  console.error(`No reconocí la lista de productos en ${jsons[0]}. Claves: ${Object.keys(crudo).join(", ")}`);
  process.exit(1);
}

const productos = lista.map((item, indice) => ({
  id: String(item.id || item.codigo || `item-${indice + 1}`),
  nombre: item.nombre || item.name || `Equipo ${indice + 1}`,
  tipo: item.tipo || (item.unidades || item.units ? "unidad" : "cantidad"),
  cantidad: item.cantidad || item.stock || item.unidades?.length || 1,
  valor: item.valor || item.precio || item.costo || 0,
  carreras: item.carreras || [],
  desdeSemestre: item.desdeSemestre || null,
  descripcion: item.descripcion || item.description || "",
  foto: item.foto || item.imagen || item.image || "",
  estado: item.estado || "disponible",
  unidades: item.unidades || item.units || [],
}));

fs.writeFileSync(salida, JSON.stringify({ origen: "demo", productos }, null, 2));
console.log(`Importados ${productos.length} productos desde ${path.basename(jsons[0])}.`);
