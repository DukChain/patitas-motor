# Bitácora — Patitas Motor v0.1

---

## Día 1 · MiniReto 1

Para este primer minireto se implemento la skill de la AI dandome completa guia dandome unicamente la estructura base de esta bitacora para que tenga un orden mas visual pero todo su contenido a sido manual.

la dificultad fue entender el como recorrer el cilo while mostrando la informacion pero con ayuda de otros coders pude entender como hacerlo.

### 1. Diagrama de nodos y flechas

```
cabeza -> n1
dato: {fecha:"02/02", motivo:"Vacunación", veterinario:"Dra. Ríos", costo:85000}
siguiente: n2

n2 -> n3

dato:{fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez",costo:40000}
siguiente: n3

n3 -> null
dato: {fecha:"20/05", motivo:"Limpieza Dental", veterinario:"Dra. Ríos",costo:150000}
siguiente: null

```
---

### 2. Predicción del recorrido (antes de ejecutar)

**Orden en que se imprimen las atenciones:**

cabeza = n1
cabeza -> n2 -> n3 -> fin

**Costo total esperado:**

275000

**Resultado real al ejecutar `node pruebas/nodos.js`:**

```
===== Historial de Lola =====
02/02 | Vacunación | Dra. Ríos | $85.000
15/03 | Control de peso | Dr. Gómez | $40.000
20/05 | Limpieza Dental | Dra. Ríos | $150.000

 ===== Costo total registrado =====
Total: $275.000

```

**¿Coincidió con mi predicción?**

Si, es logica basica

---

### 3. Experimento: el enlace perdido

**Cambio que hice a propósito:**

```js
n1.siguiente = null
```

#### 3.1 Diagrama: antes

```
cabeza = n1
cabeza -> n2 -> n3 -> fin
```

#### 3.2 Diagrama: después

```
cabeza = n1
cabeza -> fin
```

#### 3.3 Mi predicción

| Pregunta | Mi predicción |
|---|---|
| ¿Qué imprime el primer recorrido? | Se imprimen todos los valores existentes |
| ¿Qué total da el segundo recorrido? | Imprime unicamente el primer registro ya que al ingresar null despues de n1 el ciclo termina |
| ¿Qué pasa con `n2` y `n3`? | no se llegan a usar en el ciclo ya que no estan conectadas al mismo |

#### 3.4 Qué ocurrió realmente

```
===== Historial de Lola =====
02/02 | Vacunación | Dra. Ríos | $85.000

 ===== Costo total registrado =====
Total: $85.000

```

#### 3.5 Explicación: ¿qué pasa y por qué?

<!-- ¿Por qué el recorrido ya no llega a los demás nodos?
Porque se el reasigno a sigueite el valor a null
     ¿Los nodos siguen existiendo? ¿Qué relación tiene con la frase de la directora médica? --> 
     los nodos existen pero no pueden ser usados al romper la cadena con null, la relación con el problema de la directora es algo parecido ya que asignarle a n1.siguiente el valor de null es como si estuviera sacando el archivo n1 desconectando la demas información.

---

## Día 1 · MiniReto 2

En este minireto para la seccion de lista.js me guie de un compañero, me costo mucho entender el proceso mas que todo por el uso de asset pero logre entender su funcionamiento y utilidad.

### 1. Que sucede si empezamos con Agregar al FINAL

### A. Lista vacia (`tamanio === 0`)

**Estado Inicial:**

```
cabeza ──► null
cola   ──► null

```

**Proceso:**

1. Se crea `nuevoNodo` (con `siguiente = null`).

2. Como la lista está vacía, tanto el inicio como el fin son el mismo nodo.

**Referencias que cambian:**

* `this.cabeza = nuevoNodo`

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `1`)

**Estado Final:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```


### B. Lista con un nodo (`tamanio === 1`)


**Estado Inicial:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N2`).

2. El nodo que actualmente es la `cola` (`N1`) debe apuntar hacia `N2`.

3. La referencia `cola` se actualiza para apuntar al nuevo último elemento (`N2`).

**Referencias que cambian:**

* `this.cola.siguiente = nuevoNodo` *(es decir, `N1.siguiente = N2`)*

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `2`)
  *(Nota: `this.cabeza` **no** cambia).*

**Estado Final:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```


### C. Lista con varios nodos (`tamanio > 1`)


**Estado Inicial:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N3`).

2. Gracias al puntero `cola`, no es necesario recorrer la lista; enlazamos directamente desde `N2`.

3. Movemos `cola` al nuevo nodo `N3`.

**Referencias que cambian:**

* `this.cola.siguiente = nuevoNodo` *(es decir, `N2.siguiente = N3`)*

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `3`)
  *(Nota: `this.cabeza` y `N1.siguiente` **no** cambian).*

**Estado Final:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► [ N3 ] ──► null
                                   ▲
cola   ────────────────────────────┘

```


## 2. Que sucede si empezamos con Agregar al INICIO

### A. Lista vacía (`tamanio === 0`)

**Estado Inicial:**

```
cabeza ──► null
cola   ──► null

```

**Proceso:**

1. Se crea `nuevoNodo` (`N1`).

2. Al estar vacía, el comportamiento es idéntico a agregar al final.

**Referencias que cambian:**

* `this.cabeza = nuevoNodo`

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `1`)

**Estado Final:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

### B. Lista con un nodo (`tamanio === 1`)

**Estado Inicial:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N0`).

2. El nuevo nodo debe apuntar a la antigua `cabeza` (`N1`) para no perder la referencia de la lista.

3. La `cabeza` se mueve hacia `N0`.

**Referencias que cambian:**

* `nuevoNodo.siguiente = this.cabeza` *(es decir, `N0.siguiente = N1`)*

* `this.cabeza = nuevoNodo`

* `this.tamanio++` (pasa a `2`)
  *(Nota: `this.cola` **no** cambia, sigue apuntando a `N1`).*

**Estado Final:**

```
cabeza ──► [ N0 ] ──► [ N1 ] ──► null
                        ▲
cola   ─────────────────┘

```

### C. Lista con varios nodos (`tamanio > 1`)

**Estado Inicial:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N0`).

2. `N0.siguiente` apunta a `N1` (donde apunta `cabeza` actualmente).

3. `cabeza` se actualiza para apuntar a `N0`.

**Referencias que cambian:**

* `nuevoNodo.siguiente = this.cabeza` *(es decir, `N0.siguiente = N1`)*

* `this.cabeza = nuevoNodo`

* `this.tamanio++` (pasa a `3`)
  *(Nota: `this.cola` y los enlaces internos posteriores **no** cambian).*

**Estado Final:**

```
cabeza ──► [ N0 ] ──► [ N1 ] ──► [ N2 ] ──► null
                                   ▲
cola   ────────────────────────────┘

```