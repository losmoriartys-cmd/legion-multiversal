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
3. Las migraciones se aplican desde GitHub Actions mediante Wrangler cuando se habilita y ejecuta el workflow de Preview. No ejecutar manualmente una segunda vez ni usar Production.
4. En **Workers & Pages → legion-multiversal → Settings → General**, activar **Enable access policy** para los deployment previews. Esta opción protege los previews; no cambia el tráfico de Production.
5. Abrir la aplicación Access creada por Pages y agregar una política **Allow** para el correo administrativo. El acceso queda denegado por defecto para el resto.
6. Crear un Service Token en **Zero Trust → Access controls → Service credentials → Service Tokens** con nombre `legion-roster-preview-ci`. Agregar una política **Service Auth** para ese token a la aplicación de Preview. El token solo se usa desde GitHub Actions para verificar `GET /api/roster`; no se expone en HTML ni en el navegador.
7. En **Pages → Settings → Variables and Secrets → Preview**, configurar:
   - `CF_ACCESS_TEAM_DOMAIN`: dominio del equipo Access sin protocolo.
   - `CF_ACCESS_AUD`: Audience (AUD) de la aplicación Access.
   - `ROSTER_ADMIN_EMAILS`: lista separada por comas de los correos que podrán administrar el Roster; debe coincidir con la política Allow.
   - `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`: credenciales de la aplicación Twitch; el secreto siempre como secret.
8. En el entorno GitHub Actions `preview`, guardar `CF_ACCESS_CLIENT_ID` y `CF_ACCESS_CLIENT_SECRET` del Service Token junto con los secrets de D1/Twitch.
9. Redeployar Preview y probar 401 sin JWT en los endpoints administrativos y 403 para una identidad autenticada que no figure en `ROSTER_ADMIN_EMAILS`.
10. Abrir `/admin.html` con la identidad autorizada y comprobar la conexión. La importación inicial se realiza automáticamente desde el workflow después de aplicar las migraciones; la acción del panel queda como alternativa manual solo si la base sigue vacía.

Las variables de Twitch son secretos del servidor. No incluirlas en `admin.js`, HTML, JSON público ni repositorio.


## Sincronización del colector Twitch con D1 (Preview)

La integración se ejecuta desde GitHub Actions y nunca publica los datos del runner en Git. Las credenciales no se exponen al navegador.

1. Crear el entorno GitHub Actions **`preview`** y agregar sus secrets:
   - `CLOUDFLARE_API_TOKEN`: token limitado a la cuenta Cloudflare, con permisos D1 Read y D1 Write.
   - `CLOUDFLARE_ACCOUNT_ID`: ID de la cuenta Cloudflare.
   - `ROSTER_D1_DATABASE_ID`: UUID de la base exclusiva de Preview.
   - `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`: credenciales de la aplicación Twitch.
   - `CF_ACCESS_CLIENT_ID` y `CF_ACCESS_CLIENT_SECRET`: Service Token asociado a la política Service Auth del Preview.
2. Crear la variable de repositorio **`ROSTER_D1_PREVIEW_ENABLED=true`** solo después de cargar los secrets y comprobar el binding. Sin ella el workflow termina como `skipped` antes de contactar D1. Ejecutarlo manualmente desde `feature/roster-admin-d1-twitch-v2`; los cambios del colector también lo disparan mientras la variable permanezca habilitada.
3. El workflow genera en el runner una configuración Wrangler temporal apuntada al UUID de Preview y ejecuta `wrangler d1 migrations apply`. Wrangler aplica `0001`, `0002` y `0003` en orden y registra el historial de migraciones; la configuración temporal se elimina al terminar.
4. Ejecuta `scripts/import_initial_roster_d1.py`: si D1 está vacío importa los ocho perfiles y sus cuentas en una sola operación (seis integrantes principales, dos colaboradores y siete canales Twitch públicos). Si ya contiene los ocho perfiles y sus cuentas canónicas, no vuelve a importarlos ni altera perfiles adicionales creados luego. Si detecta un conjunto inicial parcial o incompatible, se detiene sin sobrescribir.
5. Materializa los perfiles activos desde D1 dentro del runner, ejecuta el colector Twitch existente, conserva las muestras históricas disponibles en `data.json` y sincroniza los nuevos estados y capturas a D1. La clave `(account_id, sampled_at_ms)` evita duplicados y la tabla conserva 180 días.
6. Verifica las tres migraciones registradas, los ocho perfiles, las siete cuentas Twitch, estado e histórico por canal, la última ejecución exitosa del colector y que `GET /api/roster` devuelve los mismos IDs y secciones que D1.

El workflow solo ejecuta su job en la rama `feature/roster-admin-d1-twitch-v2` cuando `ROSTER_D1_PREVIEW_ENABLED=true`. No modifica `main`, no hace commit/push de datos ni toca Production. La integración programada de Production queda separada hasta completar Preview y autorizar expresamente ese cambio.

## Operación

- **Crear:** usar “Nuevo perfil”, asignar ID y slug estables, editar el JSON del perfil y guardar.
- **Twitch:** escribir el login y usar “Consultar Twitch”. El panel incorpora el identificador Helix y la URL canónica al JSON; guardar el perfil para persistirlo.
- **Editar:** el ID permanece bloqueado para evitar romper referencias.
- **Archivar:** cambia el estado a `archived`; no elimina el expediente ni sus observaciones.
- **Separación:** cambiar el selector de sección para mover un perfil entre integrantes principales y colaboradores.

## Límites conocidos / siguiente integración

La consulta Helix valida y resuelve el canal Twitch; el panel conserva el ID de proveedor al guardar el perfil. La primera ejecución de Preview importa el roster canónico sólo si D1 está vacío; las siguientes ejecuciones no reemplazan perfiles existentes.

El sitio público solo leerá D1 cuando el binding esté instalado y la migración/importación se hayan completado. Hasta entonces, seguirá leyendo el JSON estático, sin perder los ocho perfiles.

## Verificación previa a producción

- [ ] Proyecto/host de producción confirmado.
- [ ] Binding D1 creado en Preview.
- [ ] Migraciones 0001, 0002 y 0003 aplicadas en orden.
- [ ] Access protege página y endpoints administrativos.
- [ ] Prueba de rechazo 401/403.
- [ ] Importación inicial informa 8 perfiles y sus cuentas: 6 integrantes principales, 2 colaboradores y 7 canales Twitch.
- [ ] Prueba de alta/edición/archivo y consulta de Twitch.
- [ ] Sitio público muestra ambas secciones y abre los ocho expedientes.
- [ ] Colector periódico sincronizado con D1 y validado antes de activar altas nuevas en producción.