const {Mascota} = require("../src/Nodo")

const lola = new Mascota ("Lola")

const vacunacion = {fecha:"02/02", motivo:"vacunación", veterinario:"Dra.Rios", costo:85000}

lola.siguiente = vacunacion



console.log(lola);
