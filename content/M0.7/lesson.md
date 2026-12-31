## Qué vas a lograr

- Usar **y**, **o** y **no** sin ambigüedad.
- Operar con **conjuntos**, la idea que hay detrás de cruzar tablas.
- Manejar porcentajes, promedios, funciones y una noción de logaritmo.

Todo lo que viene (filtros en SQL, condiciones en Python, reglas de calidad) se apoya en esto.

## Lógica booleana

Una **proposición** es una frase que es verdadera (V) o falsa (F). "El saldo es negativo" lo es; "cierra la puerta" no.

| Operador | Es verdadero cuando | En Python | En SQL |
| --- | --- | --- | --- |
| **y** | las dos son verdaderas | `and` | `AND` |
| **o** | al menos una es verdadera | `or` | `OR` |
| **no** | la original es falsa | `not` | `NOT` |

Tabla de verdad:

| A | B | A y B | A o B | no A |
| --- | --- | --- | --- | --- |
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

Dos cuidados:

- El "o" de la lógica **incluye** el caso en que ambas son ciertas. No es "uno u otro, pero no los dos".
- **Primero `no`, luego `y`, al final `o`.** Ante la duda, usa paréntesis.

Negar condiciones cambia el operador (leyes de De Morgan):

- `no (A y B)` es lo mismo que `(no A) o (no B)`
- `no (A o B)` es lo mismo que `(no A) y (no B)`

## Conjuntos

Un **conjunto** es una colección sin repetidos. Sean A = clientes con cuenta corriente y B = clientes con tarjeta:

| Operación | Significado | Resultado |
| --- | --- | --- |
| **Unión** | en A o en B | todos los que tienen alguno de los dos |
| **Intersección** | en A y en B | los que tienen ambos |
| **Diferencia A − B** | en A y no en B | con cuenta pero sin tarjeta |

En SQL estas tres operaciones se llaman `UNION`, `INTERSECT` y `EXCEPT`. No las confundas con `JOIN`, que junta **columnas** de dos tablas.

## Porcentajes y proporciones

- El 20% de 350 es `350 × 20 / 100 = 70`.
- Variación porcentual: `(nuevo − antiguo) / antiguo × 100`. De 200 a 250 es +25%.
- Ojo: subir 50% y después bajar 50% **no** te deja donde empezaste (100 → 150 → 75).
- Pasar de 10% a 12% es subir **2 puntos porcentuales**, que equivale a un aumento del 20%.

## Promedio y mediana

- **Promedio**: suma dividida por la cantidad.
- **Mediana**: el valor central al ordenar.

Montos: 10, 12, 11, 13, 954. El promedio es 200 y la mediana 12. Un solo valor extremo arrastra el promedio; la mediana casi no se mueve.

## Funciones

Una **función** toma una entrada y devuelve exactamente una salida: `f(x) = x × 1,19` calcula un precio con IVA. En programación escribirás funciones todo el tiempo.

## Potencias y logaritmos

- **Potencia**: multiplicar repetidamente. `2¹⁰ = 1024`.
- **Logaritmo**: la pregunta inversa. `log₂(1024) = 10`: "¿cuántas veces hay que duplicar desde 1 para llegar a 1024?".

Por qué importa: buscar en datos ordenados partiendo a la mitad toma unos `log₂(n)` pasos. En un millón de registros son unos **20 pasos**, no un millón. Así de rápidos son los índices de las bases de datos.

## Errores comunes

- Leer "clientes de Rancagua **y** de Santiago" como `ciudad = Rancagua AND ciudad = Santiago`: nadie cumple ambas a la vez. Se necesita **OR**.
- Negar una condición compuesta sin cambiar `y` por `o`.
- Resumir con el promedio datos que tienen valores extremos.

## Para profundizar

- Inventa tres condiciones sobre tu trabajo o estudio ("venta mayor a 10.000 y en efectivo") y escribe su negación.
