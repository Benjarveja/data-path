# CURRÍCULO: de cero a experto

Este archivo dice **qué se enseña**. El avance se marca en `04_CHECKLIST.md`, usando el mismo ID de módulo.

**El orden de la ruta es el orden en que aparecen los módulos.** En la etapa 2 el número sigue ese orden (renumerada el 31-12-2026); en las demás etapas el ID todavía es solo un nombre y no indica el orden.

La app lee este archivo para armar su mapa, así que hay que respetar el formato de los títulos de etapa y de módulo.

## Niveles

| Marca | Nivel | Qué sabe hacer |
|---|---|---|
| `[T]` | Trainee | Usa el computador y la terminal, programa cosas simples y consulta datos con ayuda |
| `[J]` | Junior | Construye un pipeline sencillo con SQL, Python y Git, con pruebas básicas |
| `[SSR]` | Semi-senior | Diseña, orquesta y opera pipelines en la nube; optimiza y resuelve incidentes |
| `[SR]` | Senior | Decide arquitecturas, cuida costos, calidad y seguridad, y guía a otros |
| `[X]` | Experto | Define la estrategia de datos y de plataforma de una organización |

## Tipos de práctica

**App** (se ejecuta en el navegador) · **Simulador** · **Misión** (herramienta real) · **Caso** (decisiones) · **Diseño** (con pauta).

---

## Etapa 0 · El computador
Al terminar: entiendes qué pasa cuando abres un archivo o ejecutas un programa.

### M0.1 Qué es un computador `[T]`
- Temas: hardware y software; entrada, proceso, salida y almacenamiento; componentes; servidores y computadores personales.
- Práctica: App, armar un computador arrastrando piezas.

### M0.2 Bits, bytes y sistemas numéricos `[T]`
- Temas: binario, decimal, hexadecimal; bit y byte; KB, MB, GB, TB, PB; potencias de 2 y de 10.
- Práctica: App, juego de conversiones y estimación de tamaños.

### M0.7 Lógica y matemática para datos `[T]`
- Temas: lógica booleana (y, o, no) y tablas de verdad; conjuntos y sus operaciones; porcentajes y proporciones; promedios; funciones; potencias y nociones de logaritmo.
- Práctica: App, juegos de tablas de verdad y conjuntos.

### M0.3 Procesador, memoria y almacenamiento `[T]`
- Temas: CPU y núcleos; RAM frente a disco; SSD y HDD; caché; diferencias de velocidad; qué pasa si falta memoria.
- Práctica: App, ordenar componentes por velocidad y diagnosticar lentitud.

### M0.4 Sistemas operativos `[T]`
- Temas: función del sistema operativo; procesos e hilos; usuarios y permisos; Windows, Linux y macOS.
- Práctica: App, administrador de procesos simulado.

### M0.5 Archivos, carpetas y codificaciones `[T]`
- Temas: rutas absolutas y relativas; extensiones; texto y binario; UTF-8; compresión.
- Práctica: App, explorador de archivos con misiones.

### M0.8 Herramientas del día a día `[T]`
- Temas: editor de código (VS Code) y extensiones; texto plano frente a documento con formato; Markdown básico; instalar programas; atajos de teclado.
- Práctica: App y Caso.

### M0.9 Seguridad personal básica `[T]`
- Temas: contraseñas y gestores; verificación en dos pasos; phishing e ingeniería social; actualizaciones; respaldos.
- Práctica: Caso, detectar correos y enlaces falsos.

### M0.6 Pensamiento computacional y pedir ayuda `[T]`
- Temas: dividir problemas; algoritmos; leer mensajes de error; buscar en documentación; usar asistentes de IA y verificar lo que responden; cómo estudiar (práctica deliberada y repaso).
- Práctica: Caso, investigar y resolver errores.

### M0.10 Inglés técnico `[T]`
- Temas: vocabulario del oficio; leer documentación y mensajes de error; nombres en inglés en el código.
- Práctica: App, tarjetas de vocabulario y lectura de errores.

---

## Etapa 1 · Terminal, redes e internet
Al terminar: te mueves en la terminal y entiendes cómo dos computadores se comunican.

### M1.1 Terminal básica `[T]`
- Temas: shell; `pwd`, `ls`, `cd`, `mkdir`, `touch`, `cp`, `mv`, `rm`; autocompletar e historial; ayuda; equivalentes en PowerShell y WSL.
- Práctica: Simulador, ordenar el servidor del banco.

### M1.2 Procesar texto en Linux `[J]`
- Temas: `cat`, `head`, `tail`, `grep`, `wc`, `sort`, `uniq`, `cut`, `find`; tuberías y redirecciones; nociones de `sed` y `awk`.
- Práctica: Simulador, investigar un archivo de registros.

### M1.7 Expresiones regulares `[J]`
- Temas: literales, clases, cuantificadores, grupos y anclas; validar formatos; usarlas en grep, Python y SQL.
- Práctica: App, probador de expresiones.

### M1.3 Scripts y automatización `[J]`
- Temas: scripts de Bash; variables y argumentos; `chmod`; códigos de salida; variables de entorno; `cron`.
- Práctica: Simulador y Misión en Codespaces.

### M1.4 Fundamentos de redes `[T]`
- Temas: cliente y servidor; IP; puertos; DNS; TCP y UDP; red local e internet.
- Práctica: App, seguir el viaje de una petición.

### M1.5 HTTP y APIs `[J]`
- Temas: métodos; códigos de estado; cabeceras; JSON; REST; claves y OAuth; paginación; límites de uso; webhooks.
- Práctica: App, consultar una API simulada.

### M1.6 Conexiones seguras `[SSR]`
- Temas: TLS y certificados; SSH y llaves; firewalls; redes privadas y subredes; VPN; proxies y balanceadores de carga.
- Práctica: Caso y Simulador.

### M1.8 Administrar un servidor Linux `[SSR]`
- Temas: procesos y servicios (systemd); disco y memoria (df, du, top); paquetes; usuarios y grupos; registros del sistema.
- Práctica: Simulador y Misión en Codespaces.

---

## Etapa 2 · Programación y Python
Al terminar: escribes programas ordenados, probados y sin copiar a ciegas.

### M2.1 Lógica de programación `[T]`
- Temas: instrucciones, variables, condiciones, ciclos, pseudocódigo y diagramas de flujo.
- Práctica: App, puzles de ordenar bloques.

### M2.2 Primeros pasos en Python `[T]`
- Temas: tipos y conversiones; operadores y asignación aumentada (`+=`); texto (índices, porciones, `join`, `replace`, `find`, `startswith`); formato en f-strings; entrada y salida; `if`, `for`, `while`; `range` con paso; ciclos anidados; `break`, `continue`, `pass`; comentarios y estilo (PEP 8); errores de sintaxis, de ejecución y de lógica.
- Práctica: App.

### M2.3 Estructuras de datos `[T]`
- Temas: listas, tuplas, diccionarios, conjuntos; recorrer y acumular; comprensiones.
- Práctica: App, resumir ventas sin librerías.

### M2.4 Funciones y módulos `[T]`
- Temas: parámetros y retorno; argumentos por nombre y valores por defecto; alcance; `import`; crear módulos y paquetes propios; `__name__ == "__main__"`; biblioteca estándar; `copy.deepcopy`.
- Práctica: App.

### M2.5 Herramientas de Python del día a día `[J]`
- Temas: `lambda`; `sorted`, `min` y `max` con `key`; `enumerate` y `zip`; `map` y `filter`; `*args` y `**kwargs`; expresiones generadoras; closures y decoradores; `match`; listas de listas; `collections` (`Counter`, `defaultdict`, `deque`); `random`.
- Práctica: App.

### M2.6 Errores y depuración `[J]`
- Temas: excepciones; `try`/`except`; excepciones propias; estilo EAFP; leer el traceback; depurador; leer código ajeno.
- Práctica: App, arreglar programas rotos.

### M2.7 Archivos y formatos desde Python `[J]`
- Temas: `pathlib`; `with`; `csv`; `json`; codificaciones; `str` frente a `bytes`; archivos grandes por partes.
- Práctica: App, limpiar y combinar archivos.

### M2.8 Logging y configuración `[J]`
- Temas: `logging` y niveles; configuración; variables de entorno; manejo de secretos.
- Práctica: App.

### M2.9 Programación orientada a objetos `[J]`
- Temas: clases y objetos; métodos; atributos de clase; `__str__`; encapsulamiento y polimorfismo; composición y herencia; `super()`; `dataclass`.
- Práctica: App.

### M2.10 Entornos y dependencias `[J]`
- Temas: entornos virtuales; `pip` y `uv`; `pyproject.toml`; versiones fijadas; conda; reconocer Poetry y pyenv.
- Práctica: Simulador y Misión en Codespaces.

### M2.11 Pruebas `[J]`
- Temas: `pytest`; casos límite; fixtures; mocks; pruebas unitarias y de integración; reconocer `unittest`.
- Práctica: App, escribir pruebas que detecten errores sembrados.

### M2.12 Python y bases de datos `[J]`
- Temas: controladores (psycopg); SQLAlchemy; consultas con parámetros; transacciones desde el código; cargas masivas; pools de conexiones.
- Práctica: App.

### M2.13 Consumir APIs con Python `[J]`
- Temas: requests y httpx; autenticación; paginación; reintentos con espera creciente; límites de uso; web scraping y sus límites legales; BeautifulSoup y Scrapy.
- Práctica: App con API simulada.

### M2.14 Notebooks y exploración `[J]`
- Temas: Jupyter; explorar datos; buenas prácticas; cuándo pasar de notebook a script; JupyterLab y Google Colab.
- Práctica: Misión en Codespaces.

### M2.15 Programas de línea de comandos y validación `[J]`
- Temas: argumentos con argparse o Typer; validar datos con Pydantic; códigos de salida.
- Práctica: App.

### M2.16 Calidad de código `[SSR]`
- Temas: tipado y `mypy`; `ruff`; formato; nombres; funciones pequeñas; principios de diseño; refactorizar.
- Práctica: App y Diseño.

### M2.17 Algoritmos y complejidad `[SSR]`
- Temas: notación Big O; búsqueda y ordenamiento; recursión; tablas hash; colas, pilas, árboles y grafos.
- Práctica: App, problemas de entrevista.

### M2.18 Generadores y memoria `[SSR]`
- Temas: iteradores; `yield`; procesamiento en flujo; uso de memoria.
- Práctica: App.

### M2.19 Crear APIs para entregar datos `[SSR]`
- Temas: FastAPI; validación; paginación; autenticación; documentación automática.
- Práctica: Misión.

### M2.20 Patrones de diseño para pipelines `[SSR]`
- Temas: separar lógica de entrada y salida; configuración en vez de código repetido; ingesta dirigida por metadatos; patrones factory, strategy y adapter; declarativo frente a imperativo.
- Práctica: Diseño.

### M2.21 Concurrencia y paralelismo `[SR]`
- Temas: hilos, procesos y `asyncio`; GIL; tareas de CPU y de entrada/salida.
- Práctica: Simulador y Misión.

### M2.22 Rendimiento y perfilado `[SR]`
- Temas: medir antes de optimizar; perfiladores; cuellos de botella; vectorización.
- Práctica: Misión.

### M2.23 Librerías internas y empaquetado `[SR]`
- Temas: diseño de APIs; versionado semántico; publicar paquetes; documentación.
- Práctica: Misión.

### M2.24 Otros lenguajes del oficio `[SR]`
- Temas: leer Java y Scala; cuándo importan en Spark, Kafka y Flink.
- Práctica: Caso.

---

## Etapa 3 · Datos
Al terminar: reconoces, limpias, analizas y comunicas datos.

### M3.1 Qué es un dato `[T]`
- Temas: dato, información y conocimiento; tipos; ciclo de vida del dato; roles en un equipo de datos.
- Práctica: Caso.

### M3.9 El ciclo de la ingeniería de datos `[T]`
- Temas: generación, ingesta, almacenamiento, transformación y entrega; aspectos transversales (seguridad, gestión, DataOps, arquitectura, orquestación); qué hace cada rol.
- Práctica: Caso, ubicar tareas en el ciclo.

### M3.2 Estructurados y no estructurados `[T]`
- Temas: tablas, documentos, registros, imágenes, audio y texto.
- Práctica: App, clasificar fuentes.

### M3.10 Hojas de cálculo `[T]`
- Temas: fórmulas; referencias; búsquedas; tablas dinámicas; límites y errores típicos al usar planillas como fuente de datos; leer y escribir Excel desde Python.
- Práctica: App.

### M3.11 Sistemas de origen `[J]`
- Temas: aplicaciones transaccionales, ERP, CRM y SaaS; registros, eventos y sensores; qué preguntar al dueño de un sistema.
- Práctica: Caso.

### M3.3 Formatos de texto `[J]`
- Temas: CSV, JSON, JSON Lines, XML, YAML; delimitadores, escapes y esquemas.
- Práctica: App, reparar archivos mal formados.

### M3.14 NumPy `[J]`
- Temas: arreglos y tipos; operaciones vectorizadas frente a ciclos; formas y ejes; máscaras; broadcasting; agregaciones.
- Práctica: App.

### M3.4 Formatos para analítica `[SSR]`
- Temas: Parquet, ORC, Avro, Arrow y Protocol Buffers; filas y columnas; compresión; evolución de esquema.
- Práctica: App, comparar tamaño y velocidad.

### M3.5 Manipulación con pandas y Polars `[J]`
- Temas: filtrar, unir, agrupar, pivotar; nulos; duplicados; tipos; Dask para datos que no caben en memoria.
- Práctica: App.

### M3.15 Análisis exploratorio y limpieza `[J]`
- Temas: conocer un conjunto de datos; nulos e imputación (incluido rellenar hacia adelante y hacia atrás); atípicos (rango intercuartílico y puntaje z); variables categóricas y su codificación; tipos mal leídos; documentar cada decisión.
- Práctica: App.

### M3.6 Estadística para datos `[J]`
- Temas: media, mediana, dispersión, percentiles, distribuciones, atípicos, muestreo, correlación y causalidad; pruebas A/B.
- Práctica: App.

### M3.18 Álgebra lineal y probabilidad para datos `[SSR]`
- Temas: vectores y matrices; producto punto; probabilidad y probabilidad condicional; distribuciones; nociones que usan los modelos.
- Práctica: App.

### M3.7 Visualización y comunicación `[J]`
- Temas: elegir gráficos; tableros; métricas; contar una historia; herramientas de BI; Power BI, Tableau y Looker.
- Práctica: App y Caso.

### M3.16 Gráficos con matplotlib y seaborn `[J]`
- Temas: líneas, barras, histogramas, dispersión, cajas y mapas de calor; títulos, ejes y leyendas; subgráficos; no engañar con el gráfico; guardar imágenes.
- Práctica: App (la app debe poder mostrar gráficos generados con Python).

### M3.17 Gráficos interactivos y tableros `[J]`
- Temas: Plotly y Altair; Streamlit y Dash; filtros; publicar un tablero; cuándo conviene una herramienta de BI.
- Práctica: App y Misión.

### M3.12 Power BI y modelado para BI `[J]`
- Temas: Power Query; modelo en estrella; DAX básico; publicar y actualizar informes; medidas y relaciones con ejercicios propios.
- Práctica: App (modelo y DAX en preguntas), Caso y Misión (Power BI Desktop requiere Windows).

### M3.8 Fechas, texto y dinero `[J]`
- Temas: zonas horarias y horario de verano; formatos de fecha; decimales frente a flotantes; redondeo; normalizar texto.
- Práctica: App, cuadrar transacciones que no suman.

### M3.13 Series de tiempo y datos geoespaciales `[SSR]`
- Temas: remuestreo y huecos; bases de series de tiempo (TimescaleDB); coordenadas y consultas espaciales (PostGIS); GeoPandas.
- Práctica: App y Caso.

---

## Etapa 4 · Git, equipo y negocio
Al terminar: colaboras sin perder trabajo, entiendes lo que el negocio necesita y documentas lo que haces.

### M4.1 Git básico `[T]`
- Temas: repositorio; `init`, `status`, `add`, `commit`, `log`, `diff`; deshacer cambios.
- Práctica: Simulador con grafo.

### M4.2 Ramas y fusiones `[J]`
- Temas: ramas; `merge`; conflictos; `rebase`; etiquetas.
- Práctica: Simulador.

### M4.3 GitHub y colaboración `[J]`
- Temas: remotos; `push` y `pull`; pull requests; revisión de código; issues.
- Práctica: Misión.

### M4.4 Flujos de trabajo `[SSR]`
- Temas: trunk-based y GitFlow; convenciones de commits; `.gitignore`; secretos filtrados.
- Práctica: Caso y Simulador.

### M4.5 Metodologías y documentación `[J]`
- Temas: Scrum y Kanban; tareas y estimación; README; diagramas; registros de decisiones (ADR).
- Práctica: Caso y Diseño.

### M4.6 Levantar requisitos `[J]`
- Temas: entrevistar al negocio; convertir preguntas en datos; métricas (KPI); criterios de aceptación; documentar acuerdos.
- Práctica: Caso, entrevista con decisiones.

### M4.7 Comunicación y trabajo profesional `[J]`
- Temas: escribir mensajes claros; pedir ayuda con contexto; reportar avances y bloqueos; recibir revisiones; estimar y organizar el tiempo.
- Práctica: Caso.

### M4.8 Negocio bancario y otras industrias `[J]`
- Temas: cuentas, tarjetas y créditos; riesgo, fraude y prevención de lavado de activos; contabilidad básica; nociones de retail y seguros.
- Práctica: Caso.

---

## Etapa 5 · Bases de datos y SQL
Al terminar: escribes, optimizas y administras consultas y bases.

### M5.1 Qué es una base de datos `[T]`
- Temas: tablas, filas, columnas, claves; motor; cliente y servidor; bases relacionales; clientes como psql y DBeaver.
- Práctica: App, explorar el banco ficticio.

### M5.2 Consultas básicas `[T]`
- Temas: `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `DISTINCT`, operadores, `LIKE`, `IN`, `BETWEEN`.
- Práctica: App.

### M5.3 Funciones, CASE y NULL `[T]`
- Temas: funciones de texto, número y fecha; conversiones; `CASE`; lógica de tres valores; `COALESCE`.
- Práctica: App.

### M5.4 Agregaciones `[T]`
- Temas: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`; `GROUP BY`; `HAVING`; orden lógico de ejecución.
- Práctica: App.

### M5.5 JOIN `[J]`
- Temas: inner, left, right, full, cross, self; anti y semi join; duplicación de filas.
- Práctica: App.

### M5.6 Subconsultas y conjuntos `[J]`
- Temas: subconsultas correlacionadas; `EXISTS`; `UNION`, `INTERSECT`, `EXCEPT`.
- Práctica: App.

### M5.7 CTE y recursión `[J]`
- Temas: `WITH`; dividir consultas; CTE recursivas; jerarquías.
- Práctica: App.

### M5.8 Funciones de ventana `[J]`
- Temas: `OVER`, `PARTITION BY`; `ROW_NUMBER`, `RANK`; `LAG`, `LEAD`; marcos; acumulados y promedios móviles.
- Práctica: App, deduplicar y calcular saldos.

### M5.9 Crear y modificar datos `[J]`
- Temas: DDL y DML; `INSERT`, `UPDATE`, `DELETE`, `MERGE`; restricciones; tipos; `TRUNCATE`, `ALTER` y `DROP`.
- Práctica: App.

### M5.20 Patrones de SQL `[J]`
- Temas: deduplicar; huecos e islas; armar sesiones; primeros N por grupo; pivotar; comparar dos tablas; `UNPIVOT`.
- Práctica: App, problemas tipo entrevista.

### M5.22 Estilo, pruebas y revisión de SQL `[J]`
- Temas: nombres y formato; SQLFluff; consultas legibles; cómo probar una consulta.
- Práctica: App.

### M5.18 Dialectos de SQL `[J]`
- Temas: PostgreSQL, SQL Server, Oracle y MySQL: fechas, texto, paginación, tipos y nulos.
- Práctica: App, traducir consultas entre dialectos.

### M5.10 Transacciones `[SSR]`
- Temas: ACID; niveles de aislamiento; bloqueos; interbloqueos; MVCC; `SAVEPOINT`.
- Práctica: App y Simulador de dos sesiones.

### M5.11 Índices y planes `[SSR]`
- Temas: B-tree y otros índices; `EXPLAIN`; recorridos; cuándo un índice estorba.
- Práctica: App, acelerar consultas lentas.

### M5.12 Optimización avanzada `[SR]`
- Temas: estadísticas; cardinalidad; algoritmos de join; poda de particiones; reescritura.
- Práctica: App y Caso.

### M5.13 Vistas y lógica en la base `[SSR]`
- Temas: vistas y vistas materializadas; funciones; procedimientos; triggers; SQL dinámico.
- Práctica: App.

### M5.19 PL/SQL y T-SQL `[SSR]`
- Temas: bloques y procedimientos; cursores; manejo de errores; paquetes; mantener código heredado.
- Práctica: Caso y Misión.

### M5.21 SQL con datos semiestructurados `[SSR]`
- Temas: columnas JSON; arreglos; aplanar estructuras.
- Práctica: App.

### M5.23 Cambios de esquema controlados `[SSR]`
- Temas: migraciones versionadas (Flyway, Liquibase); volver atrás; cambiar sin detener el servicio.
- Práctica: Simulador.

### M5.14 Administración de bases `[SSR]`
- Temas: usuarios y roles; respaldos y recuperación; réplicas; alta disponibilidad; mantenimiento; `GRANT` y `REVOKE`.
- Práctica: Simulador y Caso.

### M5.15 Funcionamiento interno `[X]`
- Temas: páginas; registro WAL; B-tree y LSM; almacenamiento por filas y columnas.
- Práctica: Simulador.

### M5.16 NoSQL `[SSR]`
- Temas: clave-valor, documentos, columnas anchas, grafos, búsqueda y caché; cuándo usar cada una; MongoDB y Redis con práctica; Cassandra, Neo4j y Elasticsearch.
- Práctica: Simulador y Caso.

### M5.17 Bases distribuidas `[SR]`
- Temas: particionado; replicación; consistencia; teorema CAP; consenso.
- Práctica: Simulador.

---

## Etapa 6 · Modelado y almacenamiento analítico
Al terminar: diseñas el modelo de datos de un negocio y eliges dónde guardarlo.

### M6.1 Modelo entidad-relación `[J]`
- Temas: entidades, atributos, relaciones, cardinalidad, claves naturales y sustitutas.
- Práctica: App, editor visual.

### M6.2 Normalización `[J]`
- Temas: 1FN, 2FN, 3FN, BCNF; anomalías; desnormalizar.
- Práctica: App.

### M6.3 OLTP y OLAP `[J]`
- Temas: sistemas transaccionales y analíticos; cargas de trabajo; ODS.
- Práctica: Caso.

### M6.4 Data warehouse `[J]`
- Temas: capas; data marts; enfoques de Kimball e Inmon.
- Práctica: Diseño.

### M6.5 Modelo dimensional `[J]`
- Temas: grano; hechos y medidas; dimensiones; estrella y copo de nieve; matriz de bus.
- Práctica: App, construir una estrella.

### M6.6 Dimensiones que cambian `[SSR]`
- Temas: SCD tipos 0, 1, 2, 3 y 6; vigencias; modelado bitemporal.
- Práctica: App.

### M6.7 Modelado dimensional avanzado `[SSR]`
- Temas: hechos transaccionales, periódicos y acumulativos; dimensiones conformadas, degeneradas y puente.
- Práctica: Diseño.

### M6.15 Modelado para NoSQL, eventos y tablas anchas `[SSR]`
- Temas: modelar según las consultas; claves de partición; una sola tabla ancha (OBT); esquema de eventos.
- Práctica: Diseño.

### M6.8 Data Vault 2.0 `[SR]`
- Temas: hubs, links, satellites; historia y auditoría.
- Práctica: Diseño.

### M6.9 Data lake, lakehouse y medallón `[SSR]`
- Temas: zonas bronze, silver, gold; organización de archivos; pantano de datos.
- Práctica: Simulador.

### M6.10 Formatos de tabla abiertos `[SR]`
- Temas: Delta Lake, Apache Iceberg, Hudi; transacciones sobre archivos; viaje en el tiempo; catálogos (Iceberg REST, Unity, Glue).
- Práctica: Misión.

### M6.11 Rendimiento analítico `[SR]`
- Temas: particionado, clustering, compactación, archivos pequeños.
- Práctica: Simulador.

### M6.12 Capa semántica `[SR]`
- Temas: definición única de métricas; modelos semánticos.
- Práctica: Caso y Diseño.

### M6.13 Warehouses en la nube `[SSR]`
- Temas: separación de cómputo y almacenamiento; Redshift, BigQuery, Databricks SQL; comparación y costos.
- Práctica: Simulador y Caso.

### M6.14 Snowflake `[SSR]`
- Temas: warehouses virtuales; micro-particiones; stages y cargas; roles; clonación y viaje en el tiempo.
- Práctica: Misión.

### M6.16 Hadoop y plataformas heredadas `[SSR]`
- Temas: HDFS, Hive y YARN; Teradata y Exadata; por qué siguen en uso y cómo se migran.
- Práctica: Caso.

### M6.17 Motores de consulta y federación `[SSR]`
- Temas: Trino, Athena y DuckDB; consultar datos sin moverlos.
- Práctica: App y Misión.

### M6.18 Analítica en tiempo real `[SR]`
- Temas: ClickHouse, Druid y Pinot; cuándo se justifican.
- Práctica: Caso.

---

## Etapa 7 · Pipelines, ingesta y dbt
Al terminar: mueves y transformas datos de forma repetible y confiable.

### M7.1 ETL y ELT `[J]`
- Temas: extraer, transformar, cargar; capas; lotes y tiempo real.
- Práctica: Diseño.

### M7.2 Ingesta `[J]`
- Temas: archivos, APIs y bases de datos; validación de entrada; zona de aterrizaje.
- Práctica: App.

### M7.14 Intercambio de archivos `[J]`
- Temas: SFTP; archivos de ancho fijo; convenciones de nombres; archivos de control; ventanas de proceso; reprocesar.
- Práctica: App.

### M7.3 Cargas completas e incrementales `[J]`
- Temas: marcas de agua; upsert; borrados; datos que llegan tarde.
- Práctica: App.

### M7.19 Cuadraturas y controles de carga `[J]`
- Temas: conteos y totales de control; conciliar origen y destino; guardar evidencia.
- Práctica: App, encontrar el peso que no cuadra.

### M7.18 Probar pipelines de datos `[J]`
- Temas: pruebas de transformaciones; datos de prueba; comparar tablas; pruebas de integración con contenedores; pruebas de humo, de carga y de extremo a extremo.
- Práctica: App.

### M7.4 Pipelines confiables `[SSR]`
- Temas: idempotencia; reintentos; puntos de control; registros rechazados; backfill.
- Práctica: App, romper y recuperar un pipeline.

### M7.5 Captura de cambios (CDC) `[SSR]`
- Temas: por consultas, por triggers y por log; Debezium; orden y duplicados.
- Práctica: Simulador.

### M7.6 Herramientas de ingesta `[SSR]`
- Temas: Airbyte, Fivetran, AWS DMS; construir o comprar; dlt.
- Práctica: Caso.

### M7.15 Sistemas heredados y mainframe `[SSR]`
- Temas: core bancario; EBCDIC y copybooks de COBOL; extraer sin afectar producción.
- Práctica: App y Caso.

### M7.16 ETL empresarial y planificadores `[SSR]`
- Temas: SSIS, Informatica, DataStage, Talend y Control-M; leer y migrar procesos existentes.
- Práctica: Caso.

### M7.17 Colas de mensajes y eventos `[SSR]`
- Temas: SQS y RabbitMQ; publicar y suscribir; patrón outbox; mensajes fallidos (DLQ); SNS; comunicación síncrona y asíncrona.
- Práctica: Simulador.

### M7.7 Evolución de esquemas `[SR]`
- Temas: compatibilidad; cambios que rompen; registro de esquemas.
- Práctica: Caso.

### M7.8 dbt: fundamentos `[J]`
- Temas: proyecto; modelos; `ref`, `source`; materializaciones; seeds; grafo de dependencias.
- Práctica: Simulador y Misión.

### M7.9 dbt: pruebas y documentación `[J]`
- Temas: tests genéricos y propios; tests unitarios; descripciones; linaje.
- Práctica: Simulador.

### M7.10 dbt: Jinja, macros y paquetes `[SSR]`
- Temas: variables, ciclos, macros, paquetes.
- Práctica: Misión.

### M7.11 dbt: incrementales y snapshots `[SSR]`
- Temas: estrategias incrementales; reconstrucción; historial.
- Práctica: Simulador y Misión.

### M7.12 dbt en producción `[SR]`
- Temas: entornos; CI/CD; selectores; contratos; versiones; varios proyectos.
- Práctica: Misión.

### M7.13 Entrega de datos `[SSR]`
- Temas: servir datos a BI, APIs y aplicaciones; ETL inverso; compartir datos; Census, Hightouch y Segment.
- Práctica: Misión y Diseño.

### M7.20 DataOps y ambientes `[SSR]`
- Temas: desarrollo, pruebas y producción; promover cambios; datos de prueba sin datos reales; escribir, auditar y publicar.
- Práctica: Diseño.

---

## Etapa 8 · Nube, contenedores e infraestructura
Al terminar: despliegas una solución de datos segura y conoces su costo.

### M8.1 Conceptos de nube `[T]`
- Temas: IaaS, PaaS, SaaS; regiones; responsabilidad compartida; pago por uso.
- Práctica: Caso.

### M8.2 Identidades y permisos `[J]`
- Temas: usuarios, roles, políticas IAM; mínimo privilegio; MFA; llaves y secretos (KMS, Secrets Manager).
- Práctica: Simulador.

### M8.3 Almacenamiento de objetos `[J]`
- Temas: S3; buckets y prefijos; clases; ciclo de vida; cifrado y acceso.
- Práctica: Simulador y Misión.

### M8.4 Cómputo y serverless `[J]`
- Temas: máquinas virtuales, funciones, contenedores administrados; EC2 y Lambda.
- Práctica: Simulador y Misión.

### M8.5 Servicios de datos en AWS `[SSR]`
- Temas: Glue, Athena, Redshift, RDS, DynamoDB, Kinesis, EMR, Step Functions, SQS, Lake Formation.
- Práctica: Caso y Misión.

### M8.6 Panorama de Azure y Google Cloud `[SSR]`
- Temas: servicios equivalentes y diferencias principales.
- Práctica: Caso.

### M8.14 Azure para datos `[SSR]`
- Temas: Data Factory, Synapse, Fabric, Data Lake Storage y Entra ID.
- Práctica: Caso y Misión.

### M8.15 Google Cloud para datos `[SSR]`
- Temas: BigQuery, Dataflow, Pub/Sub y Composer.
- Práctica: Caso y Misión real en BigQuery.

### M8.7 Docker `[J]`
- Temas: imágenes, contenedores, volúmenes, redes, Compose.
- Práctica: Misión en Codespaces.

### M8.8 Kubernetes `[SSR]`
- Temas: pods, deployments, servicios, configuración y secretos.
- Práctica: Simulador y Misión.

### M8.9 Infraestructura como código `[SSR]`
- Temas: Terraform; estado; módulos; planes; entornos; OpenTofu y AWS CDK.
- Práctica: Simulador y Misión.

### M8.10 CI/CD `[SSR]`
- Temas: GitHub Actions; pruebas y despliegues automáticos; volver atrás; GitLab CI y CircleCI.
- Práctica: Misión.

### M8.16 Monitoreo de infraestructura `[SSR]`
- Temas: métricas, registros y trazas; CloudWatch, Prometheus y Grafana; alertas; Datadog, Sentry y New Relic.
- Práctica: Simulador y Misión.

### M8.11 Argo y Rancher `[SR]`
- Temas: Argo Workflows y Argo CD; GitOps; administrar clústeres con Rancher.
- Práctica: Simulador y Caso.

### M8.12 Costos y FinOps `[SR]`
- Temas: qué genera costo; presupuestos y alertas; etiquetas; optimización.
- Práctica: Caso, reducir una cuenta inflada.

### M8.13 Redes y resiliencia en la nube `[SR]`
- Temas: VPC; endpoints privados; zonas y regiones; RPO y RTO.
- Práctica: Diseño.

---

## Etapa 9 · Orquestación y gran escala
Al terminar: operas pipelines programados, distribuidos y en tiempo real.

### M9.1 Orquestación y DAG `[J]`
- Temas: dependencias; programación; reintentos; grafos sin ciclos.
- Práctica: Simulador.

### M9.2 Airflow: fundamentos `[J]`
- Temas: DAG, tareas, operadores, horarios, conexiones, interfaz.
- Práctica: Simulador y Misión.

### M9.3 Airflow: avanzado `[SSR]`
- Temas: TaskFlow; XCom; sensores; assets; pools; backfill; pruebas.
- Práctica: Simulador y Misión.

### M9.4 Otros orquestadores `[SR]`
- Temas: Dagster, Prefect; comparación y criterios de elección; Kestra; Luigi como antecedente.
- Práctica: Caso.

### M9.5 Cómputo distribuido `[SSR]`
- Temas: particiones; shuffle; MapReduce; tolerancia a fallos; escalado horizontal y vertical.
- Práctica: Simulador.

### M9.13 Fallos, orden y tiempo en sistemas distribuidos `[SR]`
- Temas: relojes y orden de eventos; reintentos e idempotencia; contrapresión; particiones de red.
- Práctica: Simulador.

### M9.6 Spark: fundamentos `[SSR]`
- Temas: driver y ejecutores; DataFrames; Spark SQL; evaluación perezosa.
- Práctica: Simulador y Misión.

### M9.7 Spark: optimización `[SR]`
- Temas: skew; broadcast; AQE; memoria; cache; interfaz de Spark.
- Práctica: Simulador y Misión.

### M9.8 Databricks `[SSR]`
- Temas: notebooks; Delta; Jobs; Unity Catalog; pipelines declarativos.
- Práctica: Misión.

### M9.9 Streaming: conceptos `[SSR]`
- Temas: eventos; ventanas; tiempo de evento; marcas de agua; estado.
- Práctica: Simulador.

### M9.10 Kafka `[SSR]`
- Temas: tópicos, particiones, offsets, productores, consumidores, grupos, retención, Kafka Connect.
- Práctica: Simulador y Misión.

### M9.11 Procesamiento de flujos `[SR]`
- Temas: Spark Structured Streaming; Flink; uniones de flujos.
- Práctica: Misión.

### M9.12 Arquitecturas en tiempo real `[SR]`
- Temas: lambda y kappa; garantías de entrega; exactamente una vez; detección de fraude.
- Práctica: Diseño.

---

## Etapa 10 · Confianza: calidad, gobierno, privacidad y seguridad
Al terminar: se puede confiar en tus datos y los tratas legal y responsablemente.

### M10.1 Calidad de datos `[J]`
- Temas: exactitud, completitud, consistencia, puntualidad, unicidad, validez; reglas.
- Práctica: App.

### M10.2 Validación automática `[SSR]`
- Temas: Great Expectations, Soda; bloquear o avisar; cuarentena.
- Práctica: App y Misión.

### M10.3 Observabilidad e incidentes `[SSR]`
- Temas: frescura, volumen, esquema; alertas; SLA y SLO; runbooks; postmortem.
- Práctica: Caso, atender una caída de madrugada.

### M10.18 Producción en una empresa `[SSR]`
- Temas: control de cambios y pases a producción; guardias y escalamiento; continuidad del servicio.
- Práctica: Caso.

### M10.4 Gobierno de datos `[J]`
- Temas: DAMA-DMBOK; dueños, custodios y administradores; políticas.
- Práctica: Caso.

### M10.16 Clasificación de datos y control de acceso `[J]`
- Temas: datos públicos, internos, confidenciales y restringidos; RBAC y ABAC; solicitar y revisar accesos; separación de funciones.
- Práctica: Caso.

### M10.5 Metadatos, catálogo y linaje `[SSR]`
- Temas: metadatos técnicos y de negocio; glosario; catálogo; linaje.
- Práctica: Simulador.

### M10.6 Datos maestros y de referencia `[SR]`
- Temas: deduplicar entidades; registro dorado.
- Práctica: App y Caso.

### M10.7 Contratos y productos de datos `[SR]`
- Temas: acuerdos entre productores y consumidores; niveles de servicio.
- Práctica: Diseño.

### M10.8 Estrategia y data mesh `[X]`
- Temas: madurez; dominios; plataforma de autoservicio; gobierno federado; data fabric y data hub frente a data mesh.
- Práctica: Diseño.

### M10.9 Privacidad: conceptos `[T]`
- Temas: dato personal y sensible; tratamiento; titular, responsable y encargado.
- Práctica: Caso, clasificar columnas.

### M10.10 Ley chilena de datos personales `[J]`
- Temas: la Ley 19.628 en su texto actual y los cambios que le hace la Ley 21.719, que rigen desde el 15-10-2027 (postergados por la Ley 21.855): principios, bases de licitud, derechos, deberes, brechas, sanciones y Agencia.
- Práctica: Caso, responder solicitudes de titulares.
- Verificado el 24-12-2026. Revisar el texto oficial antes de escribir la lección.

### M10.20 Otras leyes que afectan tu trabajo `[J]`
- Temas: delitos informáticos (Ley 21.459); Ley Marco de Ciberseguridad (Ley 21.663); finalidad de datos económicos (Ley 20.575); licencias de software y propiedad intelectual.
- Práctica: Caso.
- Confirmar cada norma en BCN antes de escribir la lección.

### M10.11 Privacidad desde el diseño `[SSR]`
- Temas: minimización; anonimización y seudonimización; evaluación de impacto; retención y borrado.
- Práctica: App y Diseño.

### M10.17 Retención, archivo y gestión documental `[SSR]`
- Temas: plazos de retención; bloqueo por razones legales; archivar y borrar de forma comprobable; documentos y contenidos.
- Práctica: Caso.

### M10.12 Marcos internacionales `[SSR]`
- Temas: GDPR; comparación con la ley chilena; transferencias internacionales; reglamento de IA de la Unión Europea.
- Práctica: Caso.

### M10.13 Seguridad de los datos `[SSR]`
- Temas: cifrado en reposo y en tránsito; secretos; enmascaramiento; permisos por fila y columna; auditoría; inyección SQL; tokenización.
- Práctica: App y Caso.

### M10.19 Auditoría y estándares `[SR]`
- Temas: ISO 27001; PCI DSS para datos de tarjetas; BCBS 239 para datos de riesgo en bancos; SOX; reunir evidencia.
- Práctica: Caso.

### M10.14 Regulación financiera chilena `[SR]`
- Temas: normas de la CMF; secreto y reserva bancaria; ciberseguridad en la banca; Ley Fintec (21.521) y Sistema de Finanzas Abiertas (NCG 514); Basilea III.
- Práctica: Caso.
- Dato del 24-12-2026: la CMF modificó la NCG 514 en junio de 2026 y aplazó las finanzas abiertas a julio de 2027.
- Sin verificar: el resto de las normas y fechas.

### M10.15 Ética de datos `[J]`
- Temas: sesgos; uso responsable; transparencia.
- Práctica: Caso.

### M10.21 Gobierno y riesgos de la IA `[SSR]`
- Temas: uso responsable; datos usados por modelos; reglamento europeo de IA; proyecto chileno de ley de IA (en trámite).
- Práctica: Caso.
- Revisar el estado del proyecto chileno antes de escribir.

---

## Etapa 11 · Experto y carrera
Al terminar: defiendes decisiones de arquitectura y demuestras lo que sabes.

### M11.11 Panorama de arquitecturas de datos `[SSR]`
- Temas: warehouse, lake, lakehouse, mesh y fabric; centralizar o repartir; cómo elegir.
- Práctica: Diseño.

### M11.1 Diseño de sistemas de datos `[SR]`
- Temas: requisitos; estimar volumen; elegir componentes; cuellos de botella.
- Práctica: Diseño.

### M11.2 Decisiones de arquitectura `[SR]`
- Temas: ventajas y costos de cada opción; ADR; deuda técnica.
- Práctica: Diseño.

### M11.3 Plataforma de datos `[X]`
- Temas: autoservicio; estándares; plantillas; experiencia del usuario interno.
- Práctica: Diseño.

### M11.4 Escala y recuperación `[SR]`
- Temas: capacidad; confiabilidad; recuperación ante desastres.
- Práctica: Caso.

### M11.5 Migraciones `[SR]`
- Temas: inventario; convivencia; reconciliación; corte.
- Práctica: Caso.

### M11.6 Datos para aprendizaje automático `[SSR]`
- Temas: features; conjuntos de entrenamiento; fuga de información; nociones de MLOps; SciPy y scikit-learn.
- Práctica: App y Caso.

### M11.7 Datos para IA generativa `[SR]`
- Temas: texto no estructurado; embeddings; bases vectoriales; RAG; evaluación.
- Práctica: Simulador y Misión.

### M11.12 Usar IA en el trabajo de datos `[SSR]`
- Temas: asistentes y agentes para programar; revisar lo que generan; texto a SQL; entregar datos a agentes (MCP); no enviar datos sensibles.
- Práctica: Caso y Misión.

### M11.8 Liderazgo y negocio `[SR]`
- Temas: mentoría; priorizar; comunicar riesgos; valor para el negocio.
- Práctica: Caso.

### M11.9 Entrevistas y portafolio `[J]`
- Temas: CV técnico; portafolio; buscar práctica y primer empleo; SQL, Python, modelado y diseño en entrevistas.
- Práctica: Simulador de entrevistas.

### M11.10 Certificaciones `[J]`
- Temas: AWS Cloud Practitioner, AWS Data Engineer Associate, dbt Analytics Engineering, Databricks Data Engineer Associate y Professional; Microsoft Fabric Data Engineer (DP-700) y Google Professional Data Engineer como opciones.
- Práctica: Simulacros propios.
- Revisar la guía oficial vigente antes de crear cada simulacro.

---

## Proyectos finales

| ID | Nivel | Proyecto | Requiere |
|---|---|---|---|
| PF-1 | T | Ordenar y resumir archivos con un script | Etapas 0 a 2 (lo básico) |
| PF-2 | J | ETL de transferencias a PostgreSQL, con pruebas y Git | Etapas 2 a 5 |
| PF-3 | J | Warehouse en estrella con dbt | Etapas 6 y 7 |
| PF-4 | SSR | Pipeline orquestado en la nube | Etapas 8 y 9 |
| PF-5 | SSR | Transferencias en tiempo real con alertas de anomalías | Etapa 9 |
| PF-6 | SR | Lakehouse con gobierno, privacidad y control de costos | Etapas 6 a 10 |
| PF-7 | X | Diseñar y defender la plataforma de datos del banco | Todas |
