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
