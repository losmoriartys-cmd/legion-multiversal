# DIRECTIVA MAESTRA DE CONTINUIDAD — LEGIÓN MULTIVERSAL

**Estado:** directiva operativa consolidada  
**Última consolidación:** 30 de noviembre de 2026  
**Proyecto:** `losmoriartys-cmd/legion-multiversal`  
**Sitio:** https://legion-multiversal.pages.dev

> Este documento existe para que las decisiones ya aprobadas no se vuelvan a preguntar, reinterpretar ni perder entre conversaciones, ramas o pull requests. Es una instrucción de trabajo, no una propuesta estética ni una lista de ideas.

## 1. Regla de continuidad y autoridad

1. El usuario es el único responsable de decidir y autorizar integraciones, merges y cambios de alcance. No exigir un segundo aprobador para su propia autorización.
2. No volver a pedir autorización para una acción que ya fue autorizada expresamente y sigue dentro del mismo alcance. La autorización para una PR o acción concreta no se extiende automáticamente a otras PR ni a producción.
3. No usar bypass, no rebajar protecciones, no debilitar pruebas y no integrar a ciegas.
4. Antes de preguntar algo, consultar esta directiva, las biblias y directivas vinculadas, el historial de decisiones y el estado real del repositorio.
5. No pedir que el usuario repita especificaciones que ya están documentadas. Si hay contradicciones entre documentos, identificar la fecha y el alcance, aplicar la decisión explícita más reciente y conservar el resto como antecedente.
6. No afirmar que algo fue implementado, probado, integrado o publicado sin evidencia verificable. Distinguir siempre: propuesto, implementado en rama, validado, integrado y desplegado.
7. Priorizar el resultado visible y funcional solicitado. No sustituir avance de producto por tareas administrativas, hashes, checks o PR auxiliares.
8. No crear PRs paralelas ni dividir el trabajo en fases administrativas innecesarias. Mantener una línea de implementación coherente y explicar cualquier separación inevitable.
9. No realizar cambios en producción ni integrar una PR sin la autorización correspondiente del usuario.

## 2. Visión del producto

Legión Multiversal debe sentirse como el primer número de un cómic y un media kit profesional de una comunidad de creadores: una experiencia editorial, oscura, expresiva y reconocible. No debe parecer una plantilla corporativa genérica ni una colección de tarjetas empresariales.

Slogan oficial: **«DIFERENTES MUNDOS. UNA MISMA LEGIÓN.»**

La web debe ofrecer dos recorridos complementarios:
- **Institucional/narrativo:** identidad, historia, valores, integrantes, comunidad y funcionamiento.
- **Comercial:** capacidades, estadísticas verificables, alianzas, colaboraciones, arsenal y contacto.

El sistema visual debe unificar toda la web. No crear una capa nueva que conviva como un segundo sitio con el diseño viejo. Conservar y evolucionar EN VIVO, Roster y Bitácora; incorporar el lenguaje visual actualizado a estadísticas, POV, clips, banners, tablas, métricas y demás capítulos.

## 3. Dirección visual vigente — referencia Base44

La dirección vigente es la de las capturas y referencias Base44 compartidas por el usuario. Esas referencias son el criterio visual, no una inspiración opcional.

- Fondo negro/oscuro editorial, superficies oscuras diferenciadas, jerarquía tipográfica clara, blanco y grises para lectura y acentos de color controlados.
- Diseño con composición, ritmo, profundidad y carácter editorial. Evitar tarjetas corporativas genéricas, paneles uniformes y adornos sin función.
- El Roster debe mostrar retratos inicialmente monocromáticos y revelar el color oficial del creador en hover y focus. Debe funcionar también con teclado y en móvil, donde no existe hover.
- Los colores de perfiles son los ya establecidos y registrados en `data/creator-colors.json`. No inventar, reasignar ni aproximar colores. El acento lima fue rechazado explícitamente; no reintroducirlo.
- Los expedientes individuales deben seguir la referencia de perfil/streamer aportada por el usuario, manteniendo identidad, datos y enlaces reales.
- Portada, tablas, paneles, métricas, banners de juegos, formularios, contacto y media kit deben compartir el mismo lenguaje visual.
- Mantener las ilustraciones y fotografías existentes salvo instrucción expresa. No reemplazarlas por imágenes inventadas, placeholders ni retratos de cuerpo entero donde se indicó usar carnet/retrato.
- No inventar integrantes, biografías, métricas, alianzas, campañas, enlaces, juegos ni estados.

## 4. Orden oficial de capítulos

Mantener este orden y evitar duplicar contenido entre secciones:

| Capítulo | Contenido |
|---|---|
| 00 | Inicio |
| 01 | Origen |
| 02 | Valores / Quiénes Somos: historia, valores, filosofía, funcionamiento, incorporación y transparencia |
| 03 | Roster |
| 04 | Estadísticas |
| 05 | Comunidad |
| 06 | Alianzas |
| 07 | Colaboraciones |
| 08 | Arsenal |
| 09 | EN VIVO |
| 10 | Reclutamiento |

**No tocar el Capítulo 01 — Origen** como parte de rediseños no relacionados. Comunidad y Roster no deben duplicar información. EN VIVO conserva sus funciones y sus pestañas Programación / Semana de la Legión; el estado en vivo se comunica con un indicador discreto blanco/ink pulsante, no con una transformación completa del diseño.

## 5. Roster, integrantes y expedientes

- Mantener la composición y clasificación vigente documentada en `BIBLIA_ROSTER_INTEGRAL.md` y `DIRECTIVA_ROSTER_EXPEDIENTES.md`.
- No incorporar a ElGabii ni Capy como roster actual. No recuperar S3X-MEN en portada; su mención queda limitada a Origen cuando corresponda.
- No inventar tarjetas vacías ni duplicar información. La composición puede distinguir integrantes y colaboradores según la documentación vigente.
- Pato/Oratoris es colaborador; su canal indicado es YouTube `@patoteexplica`, no Twitch. Habitos figura como `Habitos_Atomicos`. Ardipi/Ardipii es integrante. Verificar siempre identificadores y plataformas contra los datos del repositorio.
- Dave no debe presentarse como streamer regular por el mero hecho de tener contenido o directos esporádicos en Twitch.
- En expedientes: carnet/retrato primero, luego datos y estadísticas; no usar fotografías de cuerpo entero. La sección «Juegos y Ritmo» contiene juegos, no relleno.
- Separar claramente Twitch, YouTube y otras plataformas. No inferir actividad de una plataforma a partir de otra.
- Conservar navegación directa, historial del navegador, foco accesible, tabs y enlaces profundos del expediente.

### Métricas y calidad de datos

Aplicar el contrato de datos de la Biblia del Roster. No presentar cifras como actuales si son históricas, incompletas, provisionales o no verificadas. Mostrar fuente, período, metodología y frescura cuando corresponda.

Criterios de ritmo ya acordados:
- 15 o más días con actividad: Muy constante.
- 8–14: Regular.
- 3–7: Ocasional.
- 1–2: Esporádico.
- 0: Sin actividad reciente.

Para clasificar con confianza se requiere la muestra mínima y ventana temporal definidas en la Biblia (20 muestras y 14 días); si no se cumple, indicar estado provisional internamente y no presentar una conclusión firme. Mantener bandas de audiencia acordadas: hasta 25, 25–99, 100–499 y 500+. No convertir muestras parciales en promedios engañosos.

No borrar el histórico de snapshots ni reducir la ventana histórica del colector para acelerar la portada. La portada puede consumir `data-resumen.json` para estado, seguidores y próximo horario; Estadísticas debe conservar el historial completo en `data.json`. Las cargas diferidas deben seguir funcionando y no duplicar solicitudes innecesarias.

## 6. Identidad, contenido y credenciales

- Conservar la identidad de Los Moriartys, Demian/Moriarty, Aricita/Lady Moriarty y la mascota Clarita la gata cuando corresponda a contenido documentado.
- No publicar Keymailer como credencial pública del media kit. La información histórica o interna de Keymailer puede permanecer documentada en el área correspondiente si el usuario no ordena eliminarla.
- Lurkit y las campañas deben representarse con información verificable y alcance correcto.
- No convertir datos de campañas, estadísticas o actividad histórica en afirmaciones vigentes sin fecha y fuente.

## 7. Funcionalidad y calidad pública

- No publicar placeholders como «pendiente», «sin verificar» o «ARTE OFICIAL PENDIENTE».
- Los formularios de contacto deben funcionar realmente mediante el endpoint acordado (`/api/contact`) y controles anti-spam como Turnstile solo si están implementados y configurados. No afirmar que funcionan si no se verificó el envío real.
- Mantener enlaces, navegación, anclas, tabs, expedientes, EN VIVO, datos y automatizaciones existentes. Un rediseño CSS no debe romper contratos funcionales.
- Preservar accesibilidad: foco visible, teclado, contraste, textos alternativos, jerarquía de encabezados, reduced motion y comportamiento móvil.
- No ocultar solicitudes de red ni eliminar recursos necesarios para aparentar mejoras.
- Rendimiento: optimizar imágenes y carga, sin borrar assets ni degradar calidad visual. Medir escritorio y móvil; vigilar LCP, bytes transferidos, solicitudes, caché y carga diferida.
- Mantener SEO técnico: canonical, datos estructurados, robots, sitemap y rutas coherentes.

## 8. Sistema compartido y migración visual

La unificación abarca tokens semánticos, fondos, superficies, bordes, acentos, tipografía, espaciado, radios, sombras, estados y componentes. Debe haber una sola fuente visual compartida con variantes justificadas por capítulo.

Orden de migración acordado:
1. Tarjetas y paneles.
2. Botones, navegación y formularios.
3. Métricas, tablas y estados.
4. Variantes de capítulo: cómic, archivo, arcade, alianzas y colaboraciones.
5. Comparación visual completa escritorio/móvil.

No duplicar componentes ni hojas de estilo globales que compitan entre sí. No agregar CSS global como «última capa» sin comprobar cascada, especificidad, regresiones y coherencia con el sistema existente.

## 9. Validación obligatoria

Una validación debe probar el comportamiento real, no solo que el pipeline esté verde.

- Ejecutar CI sobre el head actualizado y registrar el SHA exacto.
- Probar escritorio y móvil con capturas reales del mismo entorno, viewport y estado de datos.
- Para Roster: verificar los ocho perfiles, colores oficiales, monocromo→color en hover y focus, fallback táctil/móvil, expedientes, enlaces, navegación y ausencia de duplicados.
- Verificar todos los capítulos afectados y sus contratos funcionales. Una prueba común de capítulos no reemplaza pruebas específicas de módulos.
- No declarar validación visual con solo capturas estáticas si el criterio requiere hover, focus, tabs, navegación o interacción.
- No fabricar artefactos, capturas, métricas, resultados ni hashes. Si un artefacto no está disponible para inspección, decirlo.
- Las tolerancias visuales deben respetar el contrato concreto de cada tarea; no aumentarlas para hacer pasar pruebas.
- Después de integrar, verificar la rama objetivo, el despliegue y el sitio público. Un merge no equivale a producción.

## 10. Flujo de trabajo y PR

- Trabajar sobre la implementación que realmente contiene el rediseño aprobado. No confundir PRs de hashes, validación o Roster parcial con la implementación visual global.
- Antes de modificar una rama, revisar su base, head, commits, archivos, diff, conflictos y CI actual. Sincronizar con el `main` vigente sin descartar trabajo.
- No declarar una PR integrable si GitHub informa conflictos/estado dirty o si faltan pruebas visuales.
- No abrir PRs de trámite para cada paso. Mantener el cambio coherente, con alcance claro y evidencia.
- No cerrar ni fusionar PRs por conveniencia administrativa. No perder cambios previos ni sustituirlos por una reconstrucción paralela sin comparación.
- Al informar estado, usar hechos verificables y separar bloqueos reales de tareas opcionales.

## 11. Prioridad operativa vigente al 30/11/2026

La prioridad es que el rediseño Base44 integral llegue a una implementación real, fiel a las referencias y comprobable en pantalla. No seguir desplazando ese objetivo con administración de PRs auxiliares.

Estado de referencia que debe revalidarse antes de actuar:
- PR #166: «Rediseño visual global Base44 · primera implementación transversal», rama `redesign/base44-global-visual-2026-11-29`, abierta y no integrada; su descripción declara la implementación visual transversal. GitHub la reportó no mergeable en la consulta del 30/11/2026. Requiere reconciliación y validación visual; no integrar a ciegas.
- PR #171: «Reconstrucción de experiencia Base44 · navegación, portada y capítulos», abierta y no integrada; también reportada no mergeable. Comparar su contenido real con #166 antes de decidir qué conservar. No asumir que reemplaza o complementa a #166 sin revisar el diff.
- PR #173: trabajo parcial de sistema compartido/Roster. No confundir su validación con el rediseño integral. Revisar los pendientes de credenciales públicas y pruebas de hover/focus en /marcas si ese alcance sigue vigente.
- PR #177: integración de hashes; no equivale a implementar el rediseño visual.

El objetivo no es acumular PRs verdes: es entregar la experiencia visual aprobada, conservar la funcionalidad existente, validar y recién entonces solicitar la autorización de integración que corresponda.

## 12. Documentos fuente que forman parte de esta directiva

Esta directiva no reemplaza ni borra los documentos especializados. Se leen conjuntamente:

- `BIBLIA_EVOLUCION_LEGION_MULTIVERSAL.md` — visión, principios, arquitectura editorial, recorrido comercial e institucional y hoja de ruta.
- `BIBLIA_ROSTER_INTEGRAL.md` — composición, experiencia, datos, perfiles, fases y criterios de aceptación del Roster.
- `DIRECTIVA_ROSTER_EXPEDIENTES.md` — diseño y funcionamiento de perfiles/expedientes y estadísticas.
- `BITACORA.md` — decisiones y evolución del trabajo.
- `README.md` — protocolo operativo, publicación y verificación.
- `PLAN_CIERRE_IMPLEMENTACION_PRODUCCION.md` — cierre técnico y producción.
- `CLOUDFLARE_PAGES.md` — despliegue y operación de Pages.

**Regla final:** ante una nueva tarea, primero recuperar y aplicar estas decisiones. Preguntar solo si existe una ambigüedad nueva que no pueda resolverse con la documentación o el estado real del repositorio. Nunca pedir al usuario que vuelva a explicar el proyecto desde cero.


## 13. Revisión de arquitectura pública y contenido — decisión 30/11/2026

Esta sección registra la revisión recibida sobre la versión actual del sitio. Complementa las decisiones anteriores; no las invalida salvo donde lo indique expresamente.

### 13.1 Principio de simplificación

Simplificar la experiencia y reducir duplicaciones **sin borrar la identidad de cómic, los universos, el tono editorial ni el contenido histórico**. La reducción de opciones de navegación no implica eliminar capítulos, expedientes, sesiones ni registros.

### 13.2 Fuente única de estadísticas

- El capítulo **Estadísticas** es el único lugar para tablas, rankings, comparativas y desglose de métricas.
- El carnet del Roster muestra exactamente **dos cifras ejecutivas**, tomadas de la misma fuente de datos que Estadísticas. No crear cálculos ni valores paralelos.
- `/marcas/` muestra **cuatro indicadores de cabecera** con fecha de actualización/fuente y un CTA **«Ver estadísticas completas»** hacia el capítulo Estadísticas.
- Eliminar de `/marcas/` la tabla de canales y las fichas breves por canal; no moverlas a otra sección si solo replican datos.
- La metodología extensa vive en `/metodologia/`; los paneles muestran una explicación breve y enlazan a esa página.
- Ninguna cifra se publica sin su fecha, período, plataforma y naturaleza (dato oficial, observación por muestreo, dato declarado o no disponible). No sumar audiencias entre plataformas.

### 13.3 Contrato único del carnet del Roster

- Ocho perfiles en una sola grilla de cuatro columnas por dos filas en escritorio, adaptada a tablet/móvil sin perder legibilidad.
- Cada carnet muestra únicamente retrato oficial, nombre y dos datos ejecutivos compartidos con Estadísticas.
- El retrato parte monocromático y revela el color oficial del creador en hover/focus. En táctil, el color y el estado deben ser accesibles sin hover.
- El detalle (ritmo, directos, días activos, redes, bitácora, credenciales, clips y métricas) vive dentro del expediente individual, no en la tarjeta resumen.
- Hábitos y Patricio ocupan sus lugares en la grilla de ocho. Si se conserva la distinción entre integrantes y colaboradores, usar una etiqueta breve y discreta en el carnet, no separar la grilla.
- No crear logos o avatares ficticios. Usar retratos oficiales existentes. Los logos de Twitch/YouTube solo representan plataforma y no sustituyen la fotografía de identidad del creador.

### 13.4 `/marcas/` como puerta comercial, no duplicación

- La página para marcas debe resumir y enlazar a las fuentes internas: estadísticas, expedientes, alianzas/credenciales, experiencias y contacto.
- Incorporar una sección **«Ejemplos y comprobaciones»** con casos reales, verificables y enlaces a sus evidencias. No volver a publicar una tabla de canales ni fichas individuales.
- Mantener cuatro indicadores ejecutivos, CTA a estadísticas completas, servicios/formatos comerciales y un contacto claro.
- No presentar una credencial como patrocinio o partnership si solo representa acceso a campañas o claves.
- No publicar Keymailer como credencial comercial pública ni como badge de roster. Cualquier mención histórica o editorial debe ser precisa, contextualizada y no dar a entender patrocinio.
- Lurkit y Keymailer se registran en la bitácora de los perfiles únicamente conforme a las atribuciones respaldadas por los registros y confirmaciones existentes. No mover ni reasignar credenciales por inferencia.

### 13.5 Credenciales y atribución respaldada por los registros consultados

En el estado de `data/creator-records.json` consultado el 30/11/2026 figuran:
- **Los Moriartys:** Partner · Enshrouded y Partner · Cinderia; además, acceso a keys mediante Lurkit y Keymailer. Fuente consignada: información confirmada por Demi.
- **Lady Moriarty, ROD3R1K, Hábitos y Akuma:** acceso a keys mediante Lurkit y Keymailer; fuente consignada: confirmación del usuario del 18/11/2026.
- **Ardipii, Dave Nexus y Pato Oratoris:** no tienen registros de esas colaboraciones en el archivo consultado.

Estos registros son evidencia de lo que contiene el repositorio, no autorización para publicar todas esas plataformas como credenciales. Antes de mover o editar atribuciones, contrastar la bitácora individual y respetar la regla de no publicar Keymailer como credencial pública.

### 13.6 Juegos y experiencias: catálogo editorial único

- Unificar el acceso público a juegos, sesiones y POV bajo un capítulo/ruta **«Juegos y experiencias»**.
- Una tarjeta por juego; dentro de ella se organizan sus sesiones, participantes, VOD y POV de cada creador.
- La Bitácora deja de funcionar como un catálogo paralelo de juegos; su contenido histórico se conserva y se integra en la ficha del juego o en el expediente que corresponda.
- No borrar juegos sin sesiones: conservar su registro si representa catálogo o actividad documentada, pero no simular que tiene sesiones, POV o resultados.
- Las colaboraciones comerciales y credenciales se enlazan desde las experiencias pertinentes, sin duplicar el registro completo.

### 13.7 Navegación simplificada, estructura conservada

Objetivo de navegación primaria de seis entradas:
1. Inicio
2. Creadores
3. Juegos y experiencias
4. Estadísticas
5. Comunidad
6. Para marcas

EN VIVO se conserva como acceso visible y estado funcional (puede ser acceso destacado o acción persistente), no se elimina ni se confunde con un estado decorativo.

«Origen» y «Quiénes somos» se agrupan bajo Comunidad/Institucional sin borrar sus contenidos. «Alianzas» y «Colaboraciones» se agrupan en el recorrido Comunidad/Experiencias según su naturaleza, conservando sus anclas y registros. «Arsenal» conserva credenciales y recursos, accesibles desde el recorrido comercial. «Reclutamiento» conserva su CTA y formulario/recorrido. No borrar capítulos ni URLs/anclas hasta completar un mapa de redirecciones y pruebas de enlaces directos, recarga y Atrás/Adelante.

El encabezado principal debe permanecer fijo/visible, ser compacto y marcar la sección activa. En móvil, las opciones prioritarias deben estar visibles y no depender de un desplazamiento horizontal oculto. «Soy marca» y cualquier CTA comercial conducen a una sola ruta canónica: `/marcas/`.

### 13.8 Portada y banner

- Mantener la identidad de cómic/multiverso y priorizar una explicación inicial legible de qué es Legión Multiversal y qué ofrece.
- Jerarquía comunitaria sugerida: CTA principal **«Descubrí a los creadores»**, secundario **«Ver quién está en vivo»**, y acceso comercial separado **«Para marcas»**. Si se aprueba una prioridad comercial distinta, se registra explícitamente antes de alterar la jerarquía.
- Reemplazar el banner grupal obsoleto con un collage de los ocho retratos oficiales existentes, sin generar personajes ni alterar sus identidades. No crear una imagen grupal sintética.
- Mostrar contenido real (creadores, clips y experiencias documentadas) cuando exista fuente y autorización; no llenar huecos con placeholders ni inventar ejemplos.

### 13.9 Tipografía, legibilidad y accesibilidad

- Mantener la personalidad tipográfica de la marca, pero limitar las familias funcionales preferentemente a dos, salvo justificación editorial concreta para una tercera.
- Texto de lectura general objetivo: 16 px o equivalente. Información secundaria: no menos de 14 px salvo microetiquetas puntuales que no contengan información esencial.
- Revisar especialmente navegación móvil, bajadas del logo, credenciales y notas estadísticas.
- Mantener contraste, foco visible, teclado, estados accesibles, descripciones de retratos, cierre con Escape donde corresponda y reduced motion.
- El audio debe permanecer apagado por defecto, no iniciar automáticamente y tener controles funcionales en móvil.
- «En vivo» refleja estado real de datos y frescura: se activa solo con evidencia vigente; si no hay directo o los datos están vencidos, no aparentar que está en vivo.

### 13.10 SEO, HTML inicial, carga y calidad técnica

- La portada debe incluir en el HTML inicial una descripción textual legible de Legión Multiversal; no depender exclusivamente de JavaScript para explicar quiénes somos y qué ofrecemos.
- Mantener title, meta description, canonical, Open Graph, Twitter cards, sitemap, robots y datos estructurados coherentes con el contenido visible.
- Revisar CSS crítico/diferido para evitar saltos de diseño y dependencia frágil de eventos `onload` o `data-href`.
- Consolidar reglas CSS de forma controlada: identificar cascadas duplicadas antes de borrar o mover estilos. No realizar una reescritura masiva sin comparación visual.
- Probar navegación por hash, apertura directa, recarga, Atrás/Adelante, estados de carga/error/datos antiguos/sin directo y comportamiento de móvil.
- Verificar el circuito completo de contacto: validación del servidor, éxito, error, antispam, privacidad y solicitud de eliminación de datos.
- Evaluar CSP de manera gradual con inventario de orígenes externos (Twitch, YouTube, fuentes, APIs) y primero en modo report-only si corresponde.
- Automatizar revisión de enlaces externos a VOD/clips y ofrecer alternativas cuando un recurso deja de estar disponible.
- Medir rendimiento real en móvil y escritorio antes de declarar mejoras; no inventar puntuaciones ni conclusiones visuales si solo se inspeccionó HTML/CSS.

### 13.11 Orden de implementación aprobado para esta revisión

1. Roster unificado 4×2 con carnet de dos datos, retirando de las tarjetas resumen el ritmo, directos y días activos.
2. Estadísticas como fuente única; simplificar `/marcas/` y retirar tabla/fichas duplicadas.
3. Reorganizar Comunidad/Alianzas y credenciales en bitácoras de perfiles con atribución respaldada.
4. Unificar Juegos y experiencias con sesiones y POV por juego.
5. Reemplazar el banner por collage de los ocho retratos oficiales y resolver fichas visuales solo si aportan algo que no duplique el Roster.

Las tareas técnicas transversales (SEO, HTML inicial, navegación, accesibilidad, estados de datos, CSS, formularios, seguridad y rendimiento) se incorporan a la validación de cada bloque afectado; no se dejan como una auditoría abstracta al final.

**Regla para resolver dudas:** aplicar primero los registros existentes, las confirmaciones explícitas del usuario y los documentos fuente. Si hay una atribución contradictoria o una decisión que implique borrar/mover contenido sin respaldo, no inventar: mantener el contenido y señalar el conflicto concreto para resolverlo.


## 14. Auditoría de punto de partida del repositorio — 30/11/2026

Consulta realizada sobre `main` después de registrar la revisión. Este apartado describe el código y los datos encontrados; no afirma que se haya inspeccionado visualmente el sitio en un navegador.

### Hallazgos confirmados

- `index.html` ya contiene `meta description`, canonical, Open Graph, Twitter metadata y un párrafo estático de presentación en `.executive-lead`. Por lo tanto, el comentario de que el HTML inicial no explica qué es Legión no coincide completamente con el HTML actual; se debe revisar la calidad y ubicación de ese texto, no duplicarlo sin necesidad.
- La portada todavía presenta nueve destinos principales: Origen, Quiénes Somos, Roster, Estadísticas, Comunidad, Alianzas, Colaboraciones, En Vivo y Súmate, además del CTA Para marcas. La simplificación del menú sigue siendo necesaria.
- `marcas/index.html` todavía contiene una tabla de canales, una grilla de roster, una bitácora de experiencias y fichas breves imprimibles. También usa `assets/banner-grupal.jpg`. No contiene todavía el CTA «Ver estadísticas completas». Esto confirma la duplicación señalada.
- `marcas/media-kit.js` carga y renderiza la tabla, las ocho tarjetas, la bitácora y las fichas desde varias fuentes de datos. Quitar solo el HTML sin retirar el renderizador y sus solicitudes dejaría código y tráfico innecesarios.
- `app.js`, en `renderRosterSelector()`, sigue construyendo carnets con ritmo, estado de actividad, tipo de creador, último directo, badges comerciales, especialidades, tagline y redes. No corresponde al nuevo contrato resumido de dos cifras.
- `data/roster.json` contiene ocho perfiles canónicos y los ocho retratos de carnet existen en `assets/carnet/`. Los IDs actuales son: `moriartys`, `rod3r1k`, `lady-moriarty`, `ardipii`, `akuma`, `dave-nexus`, `pato-oratoris` y `habitos`.
- En `data/roster.json`, los ocho registros tienen actualmente `role: "member"`, aunque el criterio editorial acordado es seis integrantes y dos colaboradores. Pato aparece como `creator_type: "video_creator"`; el campo `role` no refleja la distinción editorial. Corregir el dato canónico y su esquema antes de mostrar etiquetas de integrante/colaborador; no inferirlo en el renderizador.
- `data/creator-records.json` registra partners Enshrouded y Cinderia para Los Moriartys. También registra acceso a keys de Lurkit y Keymailer para Los Moriartys, Lady Moriarty, ROD3R1K, Hábitos y Akuma; no hay registros equivalentes para Ardipii, Dave Nexus ni Pato Oratoris en el archivo consultado. Esos registros no autorizan a mostrar Keymailer como credencial pública.
- `data/games.json` contiene 18 juegos registrados; algunos tienen sesiones y otros no. La unificación debe conservar catálogo y sesiones por separado, sin inventar actividad para juegos sin sesiones.
- `creator-metrics.json` informa `generated_at: 2026-11-30T04:39:33Z` en la consulta realizada. Las fechas visibles deberán salir de los datos actuales, no de una fecha fija escrita en HTML.

### Límites de esta auditoría

No se inspeccionó la web mediante un navegador gráfico, no se generaron capturas ni se ejecutó Playwright en un entorno local. Por tanto, no se afirma que el sitio se vea de una forma concreta, que los breakpoints funcionen o que las métricas de rendimiento hayan mejorado. Esos puntos requieren artefactos reales y validación visual/funcional.

### Próximo bloque técnico

El primer cambio de código debe ser el Roster 4×2 con dos cifras compartidas, usando los ocho retratos existentes y los colores canónicos. Debe actualizar conjuntamente `app.js`, los estilos realmente activos, el contrato de datos de roles y las pruebas; no debe limitarse a ocultar elementos por CSS. Después se simplifica `/marcas/` retirando tabla, roster y fichas, y limpiando el JavaScript que los alimenta.


## 15. Directiva operativa Legión Multiversal 2.0 — decisión del usuario, 01/12/2026

**Esta sección es la referencia vigente para la evolución 2.0.** Cuando contradiga la estructura anterior de 11 capítulos, las reglas antiguas de presentación del Roster o el alcance previo de credenciales, prevalece esta decisión más reciente. Las reglas generales de seguridad, veracidad, preservación de datos y autorización de la sección 1 siguen vigentes.

### 15.1 Objetivo final

Convertir el sitio en una experiencia unificada de estética negra con seis capítulos, datos sin duplicaciones y una página `/marcas/` liviana que derive a las fuentes completas. No convertirlo en una web corporativa genérica ni perder contenido útil: reorganizar, conservar registros y enlazar desde un único lugar canónico.

### 15.2 Estado declarado por el usuario como ya integrado

Estos estados son el punto de partida declarado en el plan del 01/12/2026; antes de modificar algo, comprobarlos en el `main` vigente y no volver a implementarlos por defecto:

| Cambio | Estado declarado | PR |
|---|---|---|
| Nueva página `/marcas/` (media kit) | Integrada | #167, #169, #172 |
| Tema negro unificado: fondo negro, texto blanco, acento `#7C8DA8`, Archivo + Space Mono | Integrado | #176, #178 |
| Roster en grilla 4×2, carnets con retrato, nombre y dos datos; sin Formación/Colaboradores | Integrado | #183 |
| Estadísticas con fichas en color de creador y foto del canal Twitch | Integrado | #186 |
| Franja EN DIRECTO compacta, menú en una fila y portada visible en primera pantalla | Integrado | #189 |
| Lurkit y Keymailer atribuidos solo a Los Moriartys, Rod3r1k, Lady Moriarty y Akuma | Integrado | #190 |

No confundir «PR integrada» con «resultado visual/funcional comprobado en producción». Verificar el estado real cuando la tarea lo requiera.

### 15.3 Estructura vigente: seis capítulos

1. **Inicio:** portada con nuevo banner, franja EN DIRECTO, accesos a Roster, Marcas y Sumarme. Integra/resume Inicio + Origen.
2. **Roster:** ocho carnets iguales, sin rangos ni títulos; expedientes con redes, juegos y clips. Integra Roster + Valores.
3. **Juegos y experiencias:** una ficha por juego con sesiones, participantes y POV de cada canal. Reúne Colaboraciones + Bitácora + Arsenal + histórico de EN VIVO.
4. **Estadísticas:** único lugar de tablas y comparativas; fichas con color/foto de cada canal y metodología.
5. **Comunidad:** concepto conjunto de comunidad y alianzas; cómo sumarse y credenciales de quienes las tienen. Reúne Comunidad + Alianzas + Reclutamiento.
6. **Para marcas:** conduce a `/marcas/`, que funciona como media kit liviano.

«Soy marca» y el menú comercial deben apuntar a `/marcas/`. EN VIVO permanece como franja/estado dentro de Inicio y el menú, no como capítulo separado. La navegación debe ser fija y compacta, indicar sección activa y adaptarse a móvil con desplazamiento horizontal. Reorganizar no significa borrar registros ni romper enlaces directos sin mapa y pruebas.

### 15.4 Reglas de contenido y fuentes únicas

- Los ocho integrantes se presentan en igualdad: sin rangos, títulos, «Formación» ni «Colaboradores». No separar ni jerarquizar los carnets.
- Estadísticas es el único capítulo con tablas y comparativas. Fuera de allí, solo cifras puntuales: dos en el carnet y cuatro en `/marcas/`, siempre enlazando a «Ver estadísticas completas».
- Cada cifra debe tener una única fuente de verdad y fecha. Los textos extensos de medición van a Metodología.
- No duplicar credenciales, alianzas ni juegos: cada registro completo vive en un solo lugar canónico; el resto enlaza.
- Lurkit y Keymailer solo se atribuyen a Los Moriartys, Rod3r1k, Lady Moriarty y Akuma. No atribuirlos a Hábitos, Pato, Dave ni Ardipii. No insinuar patrocinio ni acuerdo pago.
- Pato no hace directos: mostrar «Solo YouTube» en su carnet, nunca un campo vacío ni un directo inventado.
- Tono humano y empático: comunidad colaborativa, no grupo de apoyo ni dinámica follow x follow.
- Los colores oficiales de cada creador se usan exclusivamente para su identidad y deben conservarse de forma consistente.

### 15.5 Diseño visual y banners

- Un solo tema en todas las rutas, incluidas Metodología y Recursos: negro, blanco, acento `#7C8DA8`, Archivo + Space Mono y navegación persistente.
- El nuevo arte de la sala retro con los ocho integrantes reemplaza `banner-grupal.jpg` (que muestra personas que ya no están). Usarlo en portada y `/marcas/`; reutilizar recortes en los tres actos.
- Los banners de «Quiénes somos», «Lo que hacemos» y «Lo que podemos construir» usan, respectivamente, recortes distintos (izquierda, centro y derecha) de esa ilustración, con el título superpuesto, en lugar del adorno de círculos/cuadrados.
- Roster: retratos monocromáticos que pasan a color al apuntarlos, con la línea del color oficial de cada creador. En teclado y táctil debe existir una experiencia equivalente accesible.
- Expediente: barra de redes ancha, estadísticas, juegos y, en la sección 6, los cuatro clips más vistos. Los banners de sesión usan la portada real del juego.

### 15.6 Etapas de implementación y cierre obligatorio

Cada etapa se implementa y valida de forma independiente. No empezar la siguiente hasta cerrar la anterior con evidencia. Las rutas/archivos sensibles (`index.html`, `/marcas/` e imágenes) requieren la autorización de repositorio correspondiente a esa etapa, asociada al hash exacto del archivo final. No reutilizar una autorización para otro contenido/hash.

1. **Banners y `/marcas/` liviano:** autorización y aplicación; nuevo arte y banners de los tres actos/portada; `/marcas/` solo con cuatro cifras, CTA a estadísticas completas y una línea contextual de Lurkit/Keymailer, sin tablas, fichas breves ni credenciales duplicadas.
2. **Menú de seis capítulos:** navegación compacta/fija, CTA «Soy marca» a `/marcas/` y actos reordenados.
3. **Comunidad + Alianzas:** capítulo unificado; Lurkit/Keymailer en bitácoras únicamente de Los Moriartys, Rod3r1k, Lady Moriarty y Akuma, con atribución comprobada.
4. **Juegos y experiencias:** una tarjeta por juego con sesiones, participantes, POV y portada real; integra Colaboraciones, Bitácora y catálogo sin perder histórico.
5. **Una sola vara de datos:** cifra por fuente y fecha; textos largos a Metodología; Pato como «Solo YouTube».
6. **Expedientes y subpáginas:** rediseñar expedientes; aplicar el mismo tema a Metodología y Recursos; retirar el archivo de excepción visual para volver a la comparación exacta de pruebas.

### 15.7 Checklist interno obligatorio para cada tarea y etapa

Antes de trabajar:
- [ ] Leer esta directiva completa y los documentos especializados pertinentes; consultar la bitácora y decisiones más recientes.
- [ ] Revisar el estado real de `main`, archivos, datos, PRs y pruebas que afecten el alcance. No asumir que el estado declarado sigue vigente.
- [ ] Identificar el objetivo visible, alcance exacto, dependencias y autorización necesaria. No abrir trabajo administrativo que no desbloquee el resultado.
- [ ] Comprobar si el cambio ya existe. No rehacer ni duplicar trabajo integrado.

Durante el trabajo:
- [ ] Respetar las seis secciones, la fuente única de cada dato y las atribuciones exactas.
- [ ] Preservar contenido histórico, enlaces, navegación, contratos, datos y assets no autorizados para eliminación.
- [ ] No inventar imágenes, personas, cifras, sesiones, POV, credenciales, patrocinios ni estados.
- [ ] No ampliar el alcance ni introducir cambios ajenos a la etapa.

Al cerrar cada tarea:
- [ ] Revisar el diff completo y confirmar que solo contiene los archivos/efectos previstos.
- [ ] Ejecutar las pruebas pertinentes y CI sobre el SHA exacto; no debilitar pruebas ni tolerancias.
- [ ] Probar escritorio y móvil con capturas reales; inspeccionar visualmente los artefactos y estados/interacciones relevantes (hover, focus, teclado, táctil, navegación, enlaces y carga de datos).
- [ ] Verificar no duplicación, fuentes/fechas de cifras, atribución de credenciales y conservación de contenido.
- [ ] Confirmar que no hay regresiones en rutas, enlaces directos, recarga, Atrás/Adelante, formularios o EN VIVO según el alcance afectado.
- [ ] Registrar evidencia, SHA, pruebas ejecutadas, resultado y pendientes reales en la documentación/bitácora.
- [ ] Marcar la etapa como cerrada solo si todos los checks obligatorios pasan. Si alguno no puede ejecutarse, dejarlo explícitamente pendiente; nunca marcarlo en verde por inferencia.
- [ ] No comenzar la etapa siguiente hasta el cierre anterior y la autorización que corresponda.

El asistente debe ejecutar este checklist como control interno en cada intervención de implementación, revisión o cierre, no esperar a que el usuario lo recuerde. Si el trabajo continúa en otra conversación, volver a leer esta directiva antes de actuar.

### 15.8 Backlog posterior — no bloquea las seis etapas

- Bitácora automática que detecte colaboraciones desde títulos de directos.
- «Armá tu propuesta»: recomendador para marcas.
- Versión en inglés y URL propia por capítulo.
- Accesibilidad, CSP/encabezados, Lighthouse en CI y `og:image` por capítulo.
- Corregir fecha «27-11» del horario de creadores y revisar el flujo de backup que falla.
- Decidir si se cierran los PRs antiguos #148 y #149.

**Regla de prioridad:** primero completar las seis etapas de la 2.0. El backlog posterior no debe convertirse en bloqueo ni desplazar la implementación visible, salvo que aparezca un riesgo real de seguridad, pérdida de datos o funcionamiento.
