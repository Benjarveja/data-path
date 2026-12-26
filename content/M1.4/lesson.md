## Qué vas a lograr

- Explicar qué son **cliente**, **servidor**, **IP**, **puerto** y **DNS**.
- Distinguir TCP de UDP.
- Seguir el camino de una petición y usarlo para diagnosticar fallas.

## Cliente y servidor

El **cliente** pide; el **servidor** atiende. Tu navegador es cliente; el equipo del banco que responde es servidor. Tu pipeline será cliente de muchas bases de datos.

## Dirección IP

Identifica a un equipo en una red. En IPv4 son cuatro números de 0 a 255: `192.168.1.20`. Como se acabaron, existe IPv6, mucho más larga.

- Direcciones **privadas** (`10.x.x.x`, `172.16.x.x` a `172.31.x.x`, `192.168.x.x`): solo valen dentro de una red local.
- Direcciones **públicas**: alcanzables por internet.
- `127.0.0.1` (o `localhost`) es **tu propio equipo**.

## Puertos

La IP lleva al equipo; el **puerto**, al programa dentro de él.

| Puerto | Uso habitual |
| --- | --- |
| 22 | SSH (acceso remoto) |
| 80 | HTTP |
| 443 | HTTPS |
| 1433 | SQL Server |
| 1521 | Oracle |
| 3306 | MySQL |
| 5432 | PostgreSQL |

## DNS

Traduce nombres (`datos.banco.cl`) a direcciones IP. Es la agenda de contactos de la red.

## TCP y UDP

- **TCP**: establece una conexión, confirma la entrega y mantiene el orden. Web, bases de datos, archivos.
- **UDP**: envía sin confirmar. Más liviano; sirve donde perder un paquete importa menos que esperar (llamadas, juegos, consultas DNS).

## El viaje de una petición

1. Escribes `https://portal.banco.cl`.
2. Se consulta el **DNS** para obtener la IP.
3. Se abre una conexión **TCP** al puerto **443**.
4. Se acuerda el cifrado (**TLS**).
5. Se envía la petición **HTTP**.
6. El servidor la procesa (quizá consultando una base de datos).
7. Vuelve la respuesta y el navegador la muestra.

## Diagnosticar

| Síntoma | Dónde mirar |
| --- | --- |
| "No se pudo resolver el nombre" | DNS o nombre mal escrito |
| "Connection refused" | El equipo responde, pero nada escucha en ese puerto |
| "Timeout" | No hay respuesta: firewall, red o servidor caído |
| "401" o "403" | Llegaste bien; falta identificarte o no tienes permiso |

Herramientas: `ping` (¿responde?), `nslookup` (DNS), `curl` (peticiones HTTP).

## Errores comunes

- Usar `localhost` para conectarte a un servidor que está en **otro** equipo (o en otro contenedor).
- Culpar a la base de datos cuando el problema es un firewall.
- Creer que si `ping` falla el servidor está caído: muchos bloquean `ping`.

## Para profundizar

- Ejecuta `nslookup` con el nombre de un sitio que uses y mira qué direcciones devuelve.
