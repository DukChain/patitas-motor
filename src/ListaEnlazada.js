const Nodo = require("./Nodo")

class ListaEnlazada {
    constructor() {
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    estaVacia (){
        return this.tamanio === 0
    }

    obtenerTamanio(){
        return this.tamanio
    }

    agregarAlFinal (dato) {
        const newNodo = new Nodo(dato)

        if (this.estaVacia()) {
            this.cabeza = newNodo
            this.cola = newNodo
        }else {
            this.cola.siguiente = newNodo
            this.cola = newNodo
        }

        this.tamanio++
    }

    agregarAlInicio (dato) {
        const newNodo = new Nodo(dato)

        if (this.estaVacia()) {
            this.cabeza = newNodo
            this.cola = newNodo
        }else {
            newNodo.siguiente = this.cabeza
            this.cabeza = newNodo
        }
        this.tamanio++
    }

    recorrer (callback) {
        let actual = this.cabeza
        while (actual !== null) {
            callback(actual.dato)
            actual = actual.siguiente
        }
    }

    aArreglo () {
        const aResultado = []
        this.recorrer((dato) => aResultado.push(dato))
        return aResultado
    }


}



module.exports = ListaEnlazada