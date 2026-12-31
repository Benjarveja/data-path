No necesitas saber programar para empezar. Este módulo enseña a pensar los pasos; el lenguaje viene después, en M2.2.

## Por qué importa

El banco recibe las operaciones del día y alguien debe separar las que hay que revisar. Con diez operaciones se hace a ojo. Con cien mil, no: se lo tiene que encargar a un computador.

El problema es que un computador no entiende "mira si hay algo raro". Hace exactamente lo que se le dice, en el orden en que se le dice, y no completa lo que falta. Programar es, antes que escribir código, **describir una solución sin dejar huecos**.

Esa habilidad no depende de ningún lenguaje. Quien la tiene aprende Python, SQL o lo que venga. Quien solo memoriza comandos se traba en el primer problema que no ha visto.

## Qué vas a lograr

- Describir la solución de un problema como un algoritmo.
- Usar variables, decisiones y ciclos en pseudocódigo.
- Leer y dibujar diagramas de flujo.
- Seguir un algoritmo a mano y encontrar sus errores.
- Partir un problema grande en pasos pequeños.

## 1. Qué es un algoritmo

### La definición

Un **algoritmo** es una lista de pasos que resuelve un problema. Para que sirva, debe cumplir esto:

| Condición | Significa | Falla cuando |
| --- | --- | --- |
| Preciso | Cada paso se entiende de una sola forma | "Revisa los montos grandes" |
| Finito | En algún momento termina | "Sigue intentando", sin decir hasta cuándo |
| Realizable | Cada paso se puede hacer | "Adivina si el cliente va a pagar" |
| Ordenado | Está claro qué va primero | "Cobra y revisa el saldo" |

### Entrada, proceso y salida

Casi todo algoritmo se puede mirar como tres cosas:

```text
ENTRADA    montos del día
              │
              ▼
PROCESO    revisar y sumar
              │
              ▼
SALIDA     lista a revisar
```

Antes de pensar en los pasos, responde: ¿qué recibo?, ¿qué tengo que entregar? Muchos problemas se resuelven mal porque nunca se contestó la segunda pregunta.

### Las instrucciones deben ser exactas

Compara:

| Instrucción vaga | Instrucción precisa |
| --- | --- |
| Marca los montos grandes | Marca los montos mayores que 1.000.000 |
| Avisa si queda poca plata | Avisa si el saldo es menor que 10.000 |
| Reintenta un par de veces | Reintenta como máximo 3 veces |

La versión precisa obliga a tomar decisiones que la vaga esconde. ¿Grande desde cuánto? Esa pregunta no la responde quien programa: la responde quien conoce el negocio. Preguntarla a tiempo es parte del trabajo.

### El orden importa

Estos dos procedimientos usan los mismos pasos:

```text
A: revisar saldo → entregar dinero → descontar
B: entregar dinero → revisar saldo → descontar
```

El B entrega dinero a quien no tiene fondos. Ningún paso está mal; está mal el orden.

<!-- ejercicio M2.1-07 -->

## 2. Pseudocódigo

### Para qué sirve

Escribir los pasos en oraciones largas cansa y deja ambigüedades. Usar un lenguaje de programación obliga a preocuparse de comas y paréntesis antes de tener clara la idea.

El punto medio es el **pseudocódigo**: instrucciones cortas, en español, con una forma regular. No lo ejecuta ningún computador; sirve para pensar y para explicarle tu idea a otra persona.

No existe un estándar único. En este curso se escribe así:

| Instrucción | Significa |
| --- | --- |
| `LEER x` | Recibe un dato y guárdalo en `x` |
| `MOSTRAR x` | Entrega `x` como resultado |
| `x = ...` | Guarda en `x` lo de la derecha |
| `// ...` | Comentario: una nota que no se ejecuta |

Las palabras en mayúsculas son las instrucciones; lo demás son nombres y valores que tú eliges.

### Secuencia

La forma más simple es la **secuencia**: un paso tras otro, de arriba hacia abajo, cada uno una sola vez.

```text
// Total de una compra con IVA (19 %)
LEER neto
iva = neto * 19 / 100
total = neto + iva
MOSTRAR total
```

`*` significa multiplicar y `/` dividir. Cada línea usa lo que dejó la anterior: no se puede calcular `total` antes de tener `iva`.

### Compruébalo

¿Qué muestra ese algoritmo si se lee un `neto` de 2000?

<details>
<summary>Ver respuesta</summary>

`iva` es 2000 · 19 / 100 = 380, y `total` es 2380.

</details>

<!-- ejercicio M2.1-08 -->

## 3. Variables

### Una caja con nombre

Para sumar las ventas del día hay que recordar cuánto va. Una **variable** es un nombre que guarda un valor, y ese valor puede cambiar mientras el algoritmo avanza.

```text
saldo = 100000
saldo = saldo - 20000
saldo = saldo + 5000
MOSTRAR saldo
```

El `=` **no** es el de las matemáticas. Se lee "guarda": primero se calcula lo de la derecha y el resultado se guarda en el nombre de la izquierda.

| Paso | Cálculo | `saldo` queda en |
| --- | --- | --- |
| `saldo = 100000` | | 100000 |
| `saldo = saldo - 20000` | 100000 − 20000 | 80000 |
| `saldo = saldo + 5000` | 80000 + 5000 | 85000 |

`saldo = saldo - 20000` sería imposible como ecuación. Como orden es clarísima: toma el saldo, réstale 20000 y guárdalo de nuevo. El valor anterior se pierde.

### Se calcula en el momento

Lo que se guarda es el **resultado**, no la fórmula:

```text
precio = 1000
total = precio * 3
precio = 2000
MOSTRAR total
```

Muestra 3000. Cambiar `precio` después no recalcula `total`. Esto sorprende a quien viene de las planillas de cálculo, donde las celdas sí se actualizan solas.

### Los nombres importan

`saldo_disponible` se entiende solo; `s` obliga a adivinar. Usa nombres que digan qué guardan, sin espacios.

### El error típico: usar antes de guardar

```text
MOSTRAR total
total = 500
```

En la primera línea `total` todavía no existe. Toda variable necesita un **valor inicial** antes de usarse.

### Compruébalo

Tienes `a = 5` y `b = 9`. ¿Qué queda en cada una después de `a = b` y luego `b = a`?

<details>
<summary>Ver respuesta</summary>

Ambas quedan en 9. La primera instrucción borra el 5 antes de que nadie lo guarde. Para intercambiarlas hace falta una tercera variable.

</details>

<!-- ejercicio M2.1-09 -->

<!-- ejercicio M2.1-10 -->

## 4. Decisiones

### SI y SI NO

No todas las operaciones se tratan igual. Una **decisión** elige qué pasos ejecutar según una **condición**: una pregunta que se responde con verdadero o falso.

```text
SI monto > 1000000 ENTONCES
    MOSTRAR "Enviar a revisión"
SI NO
    MOSTRAR "Aprobar"
MOSTRAR "Operación procesada"
```

La **sangría** (los espacios a la izquierda) muestra qué pertenece a cada rama. La última línea no tiene sangría: se ejecuta en los dos casos.

### Comparaciones

| Se escribe | Pregunta |
| --- | --- |
| `==` | ¿Es igual? |
| `!=` | ¿Es distinto? |
| `>` `<` | ¿Es mayor? ¿Es menor? |
| `>=` `<=` | ¿Mayor o igual? ¿Menor o igual? |

Para preguntar si son iguales se usan **dos** signos, así no se confunde con guardar.

### El borde

Lee con cuidado: "se revisan las operaciones de más de 1.000.000". ¿Y una de exactamente 1.000.000?

```text
monto > 1000000     deja fuera al millón exacto
monto >= 1000000    lo incluye
```

El valor donde cambia la respuesta se llama **caso de borde**. Ahí viven muchos errores, y la regla correcta la define el negocio. Cuando un requisito diga "hasta", "desde" o "más de", pregunta qué pasa justo en el número.

### Varios caminos

```text
SI monto >= 1000000 ENTONCES
    nivel = "alto"
SI NO SI monto >= 500000 ENTONCES
    nivel = "medio"
SI NO
    nivel = "bajo"
```

Las condiciones se revisan de arriba hacia abajo y se ejecuta **solo la primera** que se cumple. Si pusieras primero la de 500.000, un monto de dos millones quedaría como "medio" y la rama "alto" no se usaría nunca.

### Combinar condiciones

| Conector | Es verdadero cuando |
| --- | --- |
| `Y` | Las dos condiciones lo son |
| `O` | Al menos una lo es |
| `NO` | La condición es falsa |

```text
SI monto > 1000000 Y cliente_nuevo ENTONCES
    MOSTRAR "Pedir segunda clave"
```

Cuando mezcles `Y` con `O`, usa paréntesis. "Grande y extranjero o nuevo" puede leerse de dos formas; `grande Y (extranjero O nuevo)`, de una sola.

### Decisiones dentro de decisiones

```text
SI saldo >= giro ENTONCES
    SI giro <= limite_diario ENTONCES
        MOSTRAR "Entregar dinero"
    SI NO
        MOSTRAR "Supera el límite diario"
SI NO
    MOSTRAR "Saldo insuficiente"
```

La segunda pregunta solo se hace si la primera resultó verdadera. Así cada rechazo puede explicar su motivo.

<!-- ejercicio M2.1-11 -->

<!-- ejercicio M2.1-12 -->

## 5. Repetir

### El problema

Sumar tres ventas se puede escribir a mano:

```text
total = venta1 + venta2 + venta3
```

Con diez mil ventas, no. Además, no sabes cuántas habrá mañana. Un **ciclo** repite un bloque de instrucciones.

### Repetir un número fijo de veces

```text
saldo = 1000
REPETIR 3 VECES
    saldo = saldo + 100
MOSTRAR saldo
```

Muestra 1300. Cada ejecución del bloque se llama **vuelta** o iteración.

### Para cada elemento

Una **lista** es un grupo de valores en orden. Se escribe entre corchetes.

```text
ventas = [500, 200, 300]
total = 0
PARA CADA venta EN ventas
    total = total + venta
MOSTRAR total
```

En cada vuelta, `venta` toma el valor siguiente de la lista. Sirve igual con tres elementos que con un millón.

| Vuelta | `venta` | `total` |
| --- | --- | --- |
| antes | | 0 |
| 1 | 500 | 500 |
| 2 | 200 | 700 |
| 3 | 300 | 1000 |

`total` es un **acumulador**: una variable que va juntando resultados. Nace antes del ciclo, se actualiza dentro y se usa después.

### Contar

Un **contador** es un acumulador que sube de a uno:

```text
grandes = 0
PARA CADA venta EN ventas
    SI venta > 250 ENTONCES
        grandes = grandes + 1
MOSTRAR grandes
```

Con la lista anterior muestra 2: cuentan 500 y 300.

### Encontrar el mayor

```text
mayor = la primera venta
PARA CADA venta EN ventas
    SI venta > mayor ENTONCES
        mayor = venta
MOSTRAR mayor
```

La idea es guardar el mejor candidato visto hasta ahora y reemplazarlo cuando aparece uno superior. Empezar en 0 fallaría con saldos negativos.

### La lista vacía

Un domingo puede no haber ventas. El acumulador muestra 0, que es correcto. El algoritmo del mayor, en cambio, no tiene "primera venta" y se cae. Pregúntate siempre: ¿qué pasa si no hay datos?

<!-- ejercicio M2.1-02 -->

<!-- ejercicio M2.1-01 -->

<!-- ejercicio M2.1-05 -->

<!-- ejercicio M2.1-04 -->

<!-- ejercicio M2.1-03 -->

## 6. Repetir mientras

### Cuando no sabes cuántas vueltas serán

¿Cuántas cuotas faltan para pagar una deuda? Depende de la deuda. `MIENTRAS` repite **en tanto** una condición sea verdadera.

```text
ahorro = 0
meses = 0
MIENTRAS ahorro < 100000
    ahorro = ahorro + 30000
    meses = meses + 1
MOSTRAR meses
```

| Vuelta | ¿`ahorro < 100000`? | `ahorro` | `meses` |
| --- | --- | --- | --- |
| 1 | sí (0) | 30000 | 1 |
| 2 | sí (30000) | 60000 | 2 |
| 3 | sí (60000) | 90000 | 3 |
| 4 | sí (90000) | 120000 | 4 |
| — | no (120000) | | |

Muestra 4. La condición se revisa **antes** de cada vuelta: si parte siendo falsa, el ciclo no se ejecuta ninguna vez.

### El ciclo que no termina

```text
intentos = 0
MIENTRAS intentos < 3
    MOSTRAR "Conectando"
```

`intentos` nunca cambia, así que la condición siempre es verdadera. Falta `intentos = intentos + 1`. Regla práctica: algo dentro del ciclo debe acercarte a la salida.

### Salir antes

A veces conviene cortar el ciclo apenas se logra el objetivo:

```text
encontrado = falso
PARA CADA cuenta EN cuentas
    SI cuenta == buscada ENTONCES
        encontrado = verdadero
        DETENER
```

`DETENER` abandona el ciclo. `encontrado` recuerda qué pasó; a una variable así se le llama **bandera**. Sin ella, al salir no sabrías si la cuenta apareció o si se acabó la lista.

### Cuál usar

| Si... | Usa |
| --- | --- |
| Sabes el número de vueltas | `REPETIR n VECES` |
| Recorres una lista | `PARA CADA` |
| Repites hasta que algo ocurra | `MIENTRAS` |

Con secuencia, decisión y repetición se puede describir cualquier algoritmo. No hay una cuarta estructura que aprender: lo demás es combinar estas tres.

<!-- ejercicio M2.1-13 -->

<!-- ejercicio M2.1-06 -->

## 7. Diagramas de flujo

### Un dibujo del algoritmo

Cuando hay que explicar un proceso a alguien que no programa, un dibujo ayuda. Un **diagrama de flujo** representa cada paso con una figura y el orden con flechas.

| Figura | Significa | Aquí se escribe |
| --- | --- | --- |
| Óvalo | Inicio o fin | `( Inicio )` |
| Paralelogramo | Entrada o salida de datos | `/ LEER monto /` |
| Rectángulo | Proceso: calcular o guardar | `[ total = 0 ]` |
| Rombo | Decisión, con salida sí y no | `< ¿monto > 0? >` |
| Flecha | Qué paso sigue | `│ ▼` |

### Una decisión

```text
        ( Inicio )
            │
            ▼
      / LEER monto /
            │
            ▼
    < ¿monto > 1000000? >
        │           │
       sí           no
        │           │
        ▼           ▼
  / "Revisar" /  / "Aprobar" /
        │           │
        └─────┬─────┘
              ▼
           ( Fin )
```

El rombo es la única figura con dos salidas, y ambas deben llevar a algún lado.

### Un ciclo

En un diagrama no hay una figura para repetir: un ciclo es una flecha que **vuelve hacia atrás**.

```text
      ( Inicio )
          │
          ▼
   [ intentos = 0 ]
          │
          ▼
┌──► < ¿intentos < 3? > ─no─┐
│         │ sí              │
│         ▼                 │
│   [ probar conexión ]     │
│         │                 │
│         ▼                 │
└─ [ intentos = intentos+1 ]│
                            ▼
                        ( Fin )
```

Diagrama y pseudocódigo dicen lo mismo. Usa el dibujo para conversar un proceso y el pseudocódigo para prepararte a programarlo: los diagramas grandes se vuelven imposibles de mantener.

<!-- ejercicio M2.1-14 -->

<!-- ejercicio M2.1-15 -->

## 8. La traza y las pruebas

### Ejecutar a mano

Una **traza** es una tabla donde anotas cómo cambian las variables, línea por línea, haciendo de computador. Es la herramienta más útil para entender un algoritmo, y sigue sirviendo cuando ya programas.

La regla es una: anota **lo que dice el algoritmo**, no lo que crees que quiso decir.

### Cazar un error

Este algoritmo debería calcular el promedio de `[100, 200, 600]`, que es 300:

```text
total = 0
cantidad = 1
PARA CADA venta EN ventas
    total = total + venta
    cantidad = cantidad + 1
promedio = total / cantidad
```

| Vuelta | `venta` | `total` | `cantidad` |
| --- | --- | --- | --- |
| antes | | 0 | 1 |
| 1 | 100 | 100 | 2 |
| 2 | 200 | 300 | 3 |
| 3 | 600 | 900 | 4 |

Da 225. La traza muestra el problema en la primera fila: antes de ver ninguna venta, `cantidad` ya vale 1.

### Tres tipos de prueba

No basta con probar el caso que se te ocurrió al escribir. Prueba al menos:

| Caso | Ejemplo |
| --- | --- |
| Normal | Varias ventas de montos corrientes |
| De borde | El monto exacto del límite, una sola venta |
| Raro o vacío | Ninguna venta, un monto negativo |

Y calcula el resultado esperado **antes** de hacer la traza. Si lo calculas después, es fácil convencerse de que lo obtenido estaba bien.

<!-- ejercicio M2.1-16 -->

## 9. De un problema a un algoritmo

### Un método

Frente a un problema nuevo, no empieces escribiendo pasos:

1. **Aclara** qué entra, qué debe salir y qué reglas hay.
2. **Resuelve a mano** un ejemplo pequeño y fíjate en qué hiciste.
3. **Escribe** esos pasos en pseudocódigo.
4. **Prueba** con la traza y compara con tu resultado a mano.

### Descomponer

Un problema grande se parte en problemas pequeños. "Hacer el cierre del día" no dice por dónde empezar. Esto sí:

```text
Cierre del día
├── Leer las operaciones
├── Descartar las inválidas
├── Sumar las válidas
├── Separar las que se revisan
└── Mostrar el resumen
```

Cada rama se resuelve y se prueba por separado. Si el total no cuadra, sabes dónde mirar. Un proceso de datos tiene justamente esta forma: etapas en cadena, cada una con su entrada y su salida.

### Preguntas que evitan rehacer

Antes de escribir, pregunta:

- ¿Qué pasa con un monto en 0 o negativo?
- ¿El límite incluye el número exacto?
- ¿Qué hago con un dato que falta?
- ¿Puede no haber datos?
- ¿Qué debo informar de lo que descarto?

<!-- ejercicio M2.1-17 -->

## 10. Caso guiado: el cierre del día

El pedido, ya aclarado, es este:

1. Entra una lista de montos.
2. Un monto de 0 o negativo se rechaza y se cuenta.
3. Los montos válidos se suman.
4. Los de más de 1.000.000 se cuentan para revisión.
5. Al final se muestra el total, los rechazados y los que van a revisión.

**Ejemplo a mano** con `[15000, -2000, 2500000, 45000]`: se rechaza 1, se revisa 1 y el total es 2560000.

**Pseudocódigo:**

```text
total = 0
rechazados = 0
revisar = 0
PARA CADA monto EN montos
    SI monto <= 0 ENTONCES
        rechazados = rechazados + 1
    SI NO
        total = total + monto
        SI monto > 1000000 ENTONCES
            revisar = revisar + 1
MOSTRAR total, rechazados, revisar
```

**Traza:**

| `monto` | `total` | `rechazados` | `revisar` |
| --- | --- | --- | --- |
| (antes) | 0 | 0 | 0 |
| 15000 | 15000 | 0 | 0 |
| -2000 | 15000 | 1 | 0 |
| 2500000 | 2515000 | 1 | 1 |
| 45000 | 2560000 | 1 | 1 |

Coincide con el cálculo a mano.

**Por qué está así:**

- Las tres variables nacen antes del ciclo, o se reiniciarían en cada vuelta.
- La pregunta de revisión está **dentro** del `SI NO`: un monto rechazado no se revisa.
- Los rechazados se cuentan. Un dato que desaparece sin registro deja totales que nadie puede explicar.
- Con una lista vacía muestra tres ceros, que es correcto.

En M2.2 escribirás este mismo cierre en Python, y lo verás funcionar.

<!-- ejercicio M2.1-18 -->

<!-- ejercicio M2.1-19 -->

## Errores comunes

| Error | Qué pasa | Cómo evitarlo |
| --- | --- | --- |
| No dar valor inicial | No hay desde dónde acumular | Inicializa antes de usar |
| Inicializar dentro del ciclo | Se reinicia en cada vuelta | La inicialización va antes |
| Ciclo sin avance | No termina nunca | Cambia algo que toque la condición |
| Olvidar el borde | El número exacto cae en la rama equivocada | Decide entre `>` y `>=` |
| Condiciones en mal orden | Una rama nunca se ejecuta | De la más exigente a la menos |
| Ignorar la lista vacía | Falla el primer día sin datos | Pruébala siempre |
| Dar por obvia una regla | Se programa otra cosa | Pregunta antes de escribir |

## En una entrevista

<details>
<summary>¿Qué es un algoritmo?</summary>

Una secuencia finita y sin ambigüedad de pasos que, a partir de una entrada, produce una salida que resuelve un problema.

</details>

<details>
<summary>Te piden sumar las ventas de un archivo. ¿Qué preguntas antes de empezar?</summary>

Qué formato tiene, qué se hace con los montos vacíos, negativos o mal escritos, si hay anulaciones, qué entregar si no hay ventas y cómo informar lo descartado.

</details>

<details>
<summary>¿Cómo compruebas que un algoritmo está bien?</summary>

Con casos cuyo resultado calculé antes: uno normal, los bordes y el vacío. Los sigo con una traza y comparo.

</details>

## Resumen

| Idea | En pseudocódigo |
| --- | --- |
| Entrada y salida | `LEER`, `MOSTRAR` |
| Guardar | `x = ...` |
| Decidir | `SI`, `SI NO SI`, `SI NO` |
| Comparar | `== != > < >= <=` |
| Combinar | `Y`, `O`, `NO` |
| Repetir | `REPETIR`, `PARA CADA`, `MIENTRAS` |
| Salir de un ciclo | `DETENER` |
| Comprobar | Traza y casos de borde |

## Para profundizar

- Toma una tarea tuya, como calcular tu sueldo del mes o cuadrar una caja, y escríbela en pseudocódigo. Las reglas que no sepas cómo escribir son las preguntas que faltaban.
- Intercambia algoritmos con alguien: que siga tus pasos al pie de la letra, sin completar lo que falte.
- Lo que este módulo **no** cubre: cómo escribir esto en un lenguaje (M2.2), funciones (M2.4), ni cómo comparar qué tan rápido es un algoritmo (M2.12).
