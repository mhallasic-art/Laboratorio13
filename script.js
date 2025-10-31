// 3. Función doblarNumeros
function doblarNumeros(arr) {
  return arr.map(num => num * 2);
}
console.log("3.", doblarNumeros([1, 2, 3, 4]));

// 4. filtrarYTransformar
function filtrarYTransformar(arr) {
  return arr.filter(n => n >= 0)
            .map(n => n ** 2)
            .reduce((a, b) => a + b, 0);
}
console.log("4.", filtrarYTransformar([2, -3, 4, -1, 5])); // 45

// 5. reordenarPalabras
function reordenarPalabras(oracion) {
  return oracion.split(" ")
                .map(p => p.toUpperCase())
                .sort();
}
console.log("5.", reordenarPalabras("sol luna estrella planeta"));

// 6. Set con nombres
let nombres = new Set(["Ana", "Luis", "Ana", "Marta"]);
console.log("6.", nombres);

// 7. tieneDuplicados
function tieneDuplicados(arr) {
  return new Set(arr).size !== arr.length;
}
console.log("7.", tieneDuplicados([1, 2, 3, 3])); // true

// 8. Map con productos y precios
let productos = new Map([
  ["pan", 3],
  ["leche", 5],
  ["queso", 10]
]);
let listaCompra = ["pan", "leche", "pan", "queso"];
let total = listaCompra.reduce((sum, item) => sum + productos.get(item), 0);
console.log("8. Total de compra:", total);

// 9. contarPalabras
function contarPalabras(texto) {
  const palabras = texto.toLowerCase().split(" ");
  const mapa = new Map();
  for (let p of palabras) {
    mapa.set(p, (mapa.get(p) || 0) + 1);
  }
  return mapa;
}
console.log("9.", contarPalabras("sol luna sol sol estrella luna"));

// 10. invertirMap
function invertirMap(map) {
  const nuevo = new Map();
  for (let [clave, valor] of map) {
    nuevo.set(valor, clave);
  }
  return nuevo;
}
let capitales = new Map([
  ["Perú", "Lima"],
  ["Chile", "Santiago"]
]);
console.log("10.", invertirMap(capitales));

// 11. Objeto auto
let auto = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2022,
  detalles() {
    console.log(`Auto: ${this.marca} ${this.modelo} (${this.año})`);
  }
};
console.log("11."); auto.detalles();

// 12. contarLetras
function contarLetras(texto) {
  const resultado = {};
  for (let letra of texto.toLowerCase()) {
    if (letra.match(/[a-z]/)) {
      resultado[letra] = (resultado[letra] || 0) + 1;
    }
  }
  return resultado;
}
console.log("12.", contarLetras("banana"));

// 13. combinarCatalogos
function combinarCatalogos(tiendaA, tiendaB) {
  const combinado = { ...tiendaA };
  for (let producto in tiendaB) {
    if (combinado[producto]) {
      combinado[producto] = Math.min(combinado[producto], tiendaB[producto]);
    } else {
      combinado[producto] = tiendaB[producto];
    }
  }
  for (let producto in combinado) {
    combinado[producto] = combinado[producto].toFixed(2);
  }
  return combinado;
}
const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };
console.log("13.", combinarCatalogos(tiendaA, tiendaB));

// 14. gestionarEmpleados
function gestionarEmpleados(empleados) {
  const resultado = {};
  for (let e of empleados) {
    if (!resultado[e.area]) {
      resultado[e.area] = { empleados: [], promedio: 0 };
    }
    resultado[e.area].empleados.push(e.nombre);
  }
  for (let area in resultado) {
    const empleadosArea = empleados.filter(e => e.area === area);
    const promedio = empleadosArea.reduce((s, e) => s + e.salario, 0) / empleadosArea.length;
    resultado[area].promedio = promedio;
  }
  return resultado;
}
const listaEmpleados = [
  { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
  { id: 2, nombre: "Marta", area: "Ventas", salario: 2600 },
  { id: 3, nombre: "Luis", area: "TI", salario: 4000 },
  { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];
console.log("14.", gestionarEmpleados(listaEmpleados));