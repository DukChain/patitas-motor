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