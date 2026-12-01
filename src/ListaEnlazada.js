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

    buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) {
          this.cola = nuevoNodo;
        }

        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const datoEliminado = actual.dato;

        // Caso 1: eliminar la cabeza 
        if (anterior === null) {
          this.cabeza = actual.siguiente;
          if (actual === this.cola) {
            this.cola = null;
          }
        } else {
          // Caso 2 y Caso 3: intermedio o cola
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return datoEliminado;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

}



module.exports = ListaEnlazada