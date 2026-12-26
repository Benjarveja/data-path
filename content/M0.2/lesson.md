## Qué vas a lograr

- Entender qué es un **bit** y un **byte**.
- Convertir entre decimal, binario y hexadecimal.
- Leer tamaños como MB, GB o TB y estimar cuánto ocupan unos datos.

## Todo son dos estados

Por dentro, un computador trabaja con componentes que tienen dos estados: encendido o apagado. A cada uno de esos estados lo representamos con **0** o **1**.

- Un **bit** es un 0 o un 1. Es la unidad más pequeña de información.
- Un **byte** son **8 bits**. Puede representar 256 valores distintos (de 0 a 255).

Cada bit que agregas **duplica** las combinaciones posibles: con 1 bit hay 2, con 2 hay 4, con 3 hay 8 y con 8 hay 2⁸ = 256.

## Decimal y binario

En el sistema **decimal** (el de todos los días) cada posición vale 10 veces más que la de su derecha:

`347 = 3×100 + 4×10 + 7×1`

En **binario** cada posición vale **2 veces** más. Las posiciones de un byte valen:

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- |

**De binario a decimal:** suma las posiciones que tienen un 1.

`1011` → 8 + 2 + 1 = **11**

**De decimal a binario:** toma de mayor a menor las potencias de 2 que "caben".

Para 45: cabe 32 (quedan 13), no cabe 16, cabe 8 (quedan 5), cabe 4 (queda 1), no cabe 2, cabe 1 → **101101**

## Hexadecimal

Escribir bytes en binario es largo. El **hexadecimal** usa 16 símbolos: `0 1 2 3 4 5 6 7 8 9 A B C D E F`, donde A = 10, B = 11, ... F = 15.

La gracia: **un símbolo hexadecimal equivale exactamente a 4 bits**, así que un byte son siempre 2 símbolos.

| Decimal | Binario | Hexadecimal |
| --- | --- | --- |
| 10 | 0000 1010 | 0A |
| 63 | 0011 1111 | 3F |
| 255 | 1111 1111 | FF |

`3F` = 3×16 + 15 = **63**

Lo verás en colores (`#1F5FD1`), en direcciones de memoria y en identificadores como los UUID.

## Tamaños

Hay dos familias de unidades, y confundirlas genera diferencias reales:

| Decimal (potencias de 10) | Binaria (potencias de 2) |
| --- | --- |
| 1 KB = 1.000 bytes | 1 KiB = 1.024 bytes |
| 1 MB = 1.000 KB | 1 MiB = 1.024 KiB |
| 1 GB = 1.000 MB | 1 GiB = 1.024 MiB |
| 1 TB = 1.000 GB | 1 TiB = 1.024 GiB |
| 1 PB = 1.000 TB | 1 PiB = 1.024 TiB |

Los fabricantes de discos usan las decimales. Windows muestra valores binarios pero los rotula "GB": por eso un disco de 500 GB aparece como unos 465.

## Estimar como ingeniero

Antes de procesar datos conviene estimar su tamaño:

`filas × bytes por fila = tamaño aproximado`

Si un banco registra 2 millones de movimientos al día y cada uno ocupa unos 200 bytes:

2.000.000 × 200 = 400.000.000 bytes = **400 MB al día**, unos **146 GB al año**.

No necesitas exactitud: necesitas saber si el problema cabe en tu computador o no.

## Errores comunes

- **Confundir bit (b) con byte (B).** Internet se vende en megabits por segundo (Mb/s); los archivos se miden en megabytes (MB). 100 Mb/s son unos 12,5 MB/s.
- **Mezclar unidades decimales y binarias** al comparar tamaños.
- **Olvidar que `10` en binario no es diez**: es dos.

## Para profundizar

- Practica con las series de este módulo hasta convertir números pequeños sin papel.
- Mira cuánto ocupa una carpeta tuya y expresa el número en bytes, MB y MiB.
