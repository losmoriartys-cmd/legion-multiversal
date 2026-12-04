# Administrador del Roster · D1 + Cloudflare Access + Twitch

## Alcance de esta primera implementación

- El panel está en `/admin.html` y permite listar, crear, editar y archivar perfiles.
- Los perfiles completos se conservan en `creators.profile_json`; los campos de identidad, estado, sección y orden tienen columnas propias.
- Los listados públicos se separan por `roster_section`: `main` y `collaborator`.
- La importación inicial lee `data/roster.json` y solo se ejecuta si D1 está vacío. No reemplaza registros existentes.
- La API pública `/api/roster` lee D1. Si D1 no está configurada o todavía no tiene registros, el sitio conserva el fallback estático `data/roster.json`.
- La consulta Twitch se realiza desde `/api/admin/twitch`; las credenciales nunca se envían al navegador.

## Clasificación inicial de los ocho perfiles

Se conservan los ocho expedientes. La narrativa institucional actual identifica a **HABITOS** y **PATO — ORATORIS** como colaboradores, no como integrantes de la formación central; por eso la importación los clasifica en la sección de colaboradores. Los otros seis quedan como integrantes principales. La clasificación puede modificarse desde el panel.

## Requisitos de Cloudflare

La configuración de esta etapa es exclusivamente para el entorno Preview de Cloudflare Pages. No se crea ni enlaza D1 en Production.

1. Crear una base D1 independiente llamada `legion-multiversal-roster-preview` desde Cloudflare Dashboard → **Workers & Pages → D1 SQL Database**. No reutilizar una base de Production.
2. En **Workers & Pages → legion-multiversal → Settings → Bindings**, agregar el binding D1 **`ROSTER_DB`**, seleccionar la base nueva y asignarlo solo a **Preview**. Guardar y redeployar Preview para que el binding llegue a Pages Functions.
3. Aplicar las migraciones `0001_roster_platform.sql`, `0002_roster_admin.sql` y `0003_twitch_collector_sync.sql`, en ese orden, usando Wrangler contra el ID/nombre de esa base Preview. Confirmar las tres entradas en `d1_migrations`.
4. Crear una aplicación Self-hosted de Cloudflare Access para el hostname del Preview de la rama `feature-roster-admin-d1-twit-tral.legion-multiversal.pages.dev`, protegiendo `/admin.html*` y `/api/admin/*`.
5. Crear una política **Allow** limitada a las identidades administrativas autorizadas y dejar denegado el resto.
6. En **Pages → Settings → Variables and Secrets → Preview**, configurar:
   - `CF_ACCESS_TEAM_DOMAIN`: dominio del equipo Access sin protocolo.
   - `CF_ACCESS_AUD`: Audience (AUD) de la aplicación Access.
   - `ROSTER_ADMIN_EMAILS`: lista separada por comas de los correos que podrán administrar el Roster.
   - `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`: credenciales de la aplicación Twitch; el secreto siempre como secret.
7. Redeployar Preview y probar primero 401 sin sesión y 403 para una identidad autenticada que no esté en la allowlist.
8. Abrir `/admin.html` con la identidad autorizada, comprobar la conexión a D1 y ejecutar una sola vez **Importar perfiles**. Debe devolver 8 perfiles: 6 integrantes principales y 2 colaboradores. La importación rechaza D1 si ya contiene registros.

Las variables de Twitch son secretos del servidor. No incluirlas en `admin.js`, HTML, JSON público ni repositorio.


## Sincronización del colector Twitch con D1 (Preview)

La integración usa la API REST de D1 desde GitHub Actions; no expone credenciales en el navegador ni crea un endpoint de escritura público.

1. Aplicar las tres migraciones en orden. D1 aplica las restricciones de claves foráneas por defecto; la 0001 no debe intentar cambiar `PRAGMA foreign_keys` dentro de una transacción D1.
2. En GitHub, crear el entorno **`preview`** y configurar estos secrets:
   - `CLOUDFLARE_API_TOKEN`: token con permisos D1 Read y D1 Write para la cuenta de la base Preview.
   - `CLOUDFLARE_ACCOUNT_ID`: identificador de la cuenta Cloudflare.
   - `ROSTER_D1_DATABASE_ID`: UUID de la base D1 Preview enlazada como `ROSTER_DB` en Pages Preview.
   - `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`: credenciales de la aplicación Twitch.
   - `TWITCH_FOLLOWERS_REFRESH_TOKEN` y `TWITCH_FOLLOWERS_TOKEN_KEY`: opcionales para consultar el total público de seguidores.
3. En GitHub, crear el entorno **`preview`** y cargar sus secrets. Definir la variable de repositorio `ROSTER_D1_PREVIEW_ENABLED=true`. El workflow se dispara al cambiar los archivos del colector en la rama `feature/roster-admin-d1-twitch-v2` y también admite ejecución manual desde esa rama.
4. El workflow lee el roster activo desde D1, lo materializa temporalmente en el runner, ejecuta el colector existente y sincroniza estado e histórico a D1. El JSON temporal no se commitea ni se publica.
5. El primer ciclo realiza el backfill del histórico disponible en `data.json`; los ciclos posteriores incorporan solo muestras posteriores a la última persistida. La clave `(account_id, sampled_at_ms)` hace idempotente la operación.
6. Cobertura y métricas se validan antes de escribir D1. Este workflow no hace commit ni push, no modifica `main` y no publica datos en producción.

El workflow solo ejecuta su job cuando la rama es `feature/roster-admin-d1-twitch-v2` y `ROSTER_D1_PREVIEW_ENABLED=true`. Si falta la variable, queda omitido sin contactar D1. La integración del colector programado de producción queda separada hasta completar Preview y autorizar el cambio de producción.

La variable `ROSTER_D1_PREVIEW_ENABLED=true` se configura como **Repository variable** de GitHub. Los secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ROSTER_D1_DATABASE_ID`, `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET` se cargan en el entorno GitHub Actions `preview`; los dos secretos opcionales del refresh de seguidores solo se agregan si se van a usar.

## Operación

- **Crear:** usar “Nuevo perfil”, asignar ID y slug estables, editar el JSON del perfil y guardar.
- **Twitch:** escribir el login y usar “Consultar Twitch”. El panel incorpora el identificador Helix y la URL canónica al JSON; guardar el perfil para persistirlo.
- **Editar:** el ID permanece bloqueado para evitar romper referencias.
- **Archivar:** cambia el estado a `archived`; no elimina el expediente ni sus observaciones.
- **Separación:** cambiar el selector de sección para mover un perfil entre integrantes principales y colaboradores.

## Límites conocidos / siguiente integración

La consulta Helix valida y resuelve el canal Twitch; el panel conserva el ID de proveedor al guardar el perfil. El workflow `Roster D1 Preview Collector` materializa el roster activo desde D1 en el runner antes de ejecutar `update_stats.py` y vuelve a sincronizar estados e histórico a D1. Esta ruta se valida únicamente en Preview; no activa el colector programado de Production.

El sitio público solo leerá D1 cuando el binding esté instalado y la migración/importación se hayan completado. Hasta entonces, seguirá leyendo el JSON estático, sin perder los ocho perfiles.

## Verificación previa a producción

- [ ] Proyecto/host de producción confirmado.
- [ ] Binding D1 creado en Preview.
- [ ] Migraciones 0001, 0002 y 0003 aplicadas en orden.
- [ ] Access protege página y endpoints administrativos.
- [ ] Prueba de rechazo 401/403.
- [ ] Importación inicial informa 8 perfiles: 6 principales y 2 colaboradores.
- [ ] Prueba de alta/edición/archivo y consulta de Twitch.
- [ ] Sitio público muestra ambas secciones y abre los ocho expedientes.
- [ ] Colector periódico sincronizado con D1 y validado antes de activar altas nuevas en producción.