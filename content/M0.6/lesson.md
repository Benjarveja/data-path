## Qué vas a lograr

- Dividir un problema grande en pasos.
- Leer un mensaje de error sin asustarte.
- Buscar ayuda con eficacia, también en asistentes de IA.
- Estudiar de una forma que sí deja huella.

## Pensar como programador

1. **Entiende** el problema: ¿qué entra?, ¿qué debe salir?, ¿qué casos raros hay?
2. **Divídelo** en partes pequeñas.
3. **Resuelve a mano** un ejemplo diminuto.
4. **Escribe los pasos** con tus palabras (un *algoritmo*).
5. **Pruébalos** con un caso normal y uno raro.

Ejemplo: "saber cuál sucursal vendió más". Partes: leer las ventas, sumar por sucursal, buscar la suma mayor, mostrarla. Casos raros: ¿y si hay empate?, ¿y si un monto viene vacío?

## Leer errores

Un error no es un reproche: es información. Busca tres cosas: **qué** falló, **dónde** y **por qué**. Python, por ejemplo:

```
Traceback (most recent call last):
  File "ventas.py", line 7, in <module>
    total = total + monto
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

Empieza por la **última línea** (qué pasó: se intentó sumar un número y un texto) y luego sube para ver dónde (línea 7).

## Buscar ayuda

- Copia el mensaje exacto (quitando datos privados).
- Prefiere la **documentación oficial**.
- Al preguntar a una persona, cuenta: qué querías hacer, qué hiciste, qué esperabas, qué pasó y qué ya probaste.
- Reduce el problema a un ejemplo mínimo. Muchas veces al hacerlo encuentras la causa.

## Asistentes de IA

Son muy útiles para explicar y sugerir, y **también se equivocan con total seguridad**. Pueden inventar funciones u opciones que no existen.

- Pide la explicación, no solo la respuesta.
- **Verifica**: ejecútalo, contrástalo con la documentación.
- **Nunca** pegues datos de clientes, claves ni información confidencial en herramientas no autorizadas.
- Mientras aprendes, intenta primero tú. Si copias sin entender, no podrás corregirlo cuando falle.

## Cómo estudiar

- **Práctica activa**: resolver enseña más que releer.
- **Recuperación**: cierra la lección e intenta explicarla.
- **Repaso espaciado**: volver al día siguiente, a los 3, a la semana. Esta app lo hace por ti en la sección Repaso.
- **Sesiones cortas y frecuentes** rinden más que una maratón.
- Atascarse 20 minutos es aprender; atascarse 3 horas sin pedir una pista, no.

## Errores comunes

- Leer solo la primera línea del error, o ninguna.
- Cambiar varias cosas a la vez: no sabrás cuál arregló el problema.
- Ver tutoriales sin escribir código.

## Para profundizar

- La próxima vez que algo falle, escribe en tus notas: qué falló, por qué y cómo se arregló.
