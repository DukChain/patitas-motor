const Nodo = require("../src/Nodo")

const registro1 = {fecha:"02/02", motivo:"Vacunación", veterinario:"Dra. Ríos", costo:85000}
const registro2 = {fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez",costo:40000}
const registro3 = {fecha:"20/05", motivo:"Limpieza Dental", veterinario:"Dra. Ríos",costo:150000}

const n1 = new Nodo(registro1)
const n2 = new Nodo(registro2)
const n3 = new Nodo(registro3)

// Orden cronologico de registros

n1.siguiente = n2
n2.siguiente = n3
//n1.siguiente = null --- Error intencional 
const cabeza = n1


console.log ("===== Historial de Lola =====")
let actual = cabeza

while (actual !== null) {
    
    const {fecha, motivo, veterinario, costo} = actual.dato
    console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
    actual = actual.siguiente

}

console.log("\n ===== Costo total registrado =====");
let total = 0
let cGira = cabeza
while (cGira !== null) {
    total += cGira.dato.costo
    cGira = cGira.siguiente
}

console.log(`Total: $${total.toLocaleString("es-CO")}`);
