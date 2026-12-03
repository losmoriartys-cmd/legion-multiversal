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

No se debe desplegar ni ejecutar la migración hasta confirmar qué proyecto sirve producción. La documentación del repositorio todavía contiene referencias contradictorias entre Cloudflare Pages y GitHub Pages.

Cuando se confirme Cloudflare Pages:

1. Confirmar que el proyecto Pages está conectado al repositorio y a la rama de producción acordada.
2. Crear una base D1 y configurar el binding **`ROSTER_DB`** para Production y Preview.
3. Aplicar las migraciones en orden: `0001_roster_platform.sql` y luego `0002_roster_admin.sql`. No ejecutar la segunda aislada.
4. Crear una aplicación de Cloudflare Access para proteger las rutas `/admin.html*` y `/api/admin/*`.
5. Configurar una política Allow para las identidades administrativas autorizadas.
6. Añadir estas variables/secrets en Pages Functions:
   - `CF_ACCESS_TEAM_DOMAIN`: dominio del equipo Access, por ejemplo `equipo.cloudflareaccess.com` (sin protocolo).
   - `CF_ACCESS_AUD`: Audience (AUD) de la aplicación Access.
   - `ROSTER_ADMIN_EMAILS`: lista separada por comas de correos autorizados.
   - `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`: secretos de la aplicación Twitch.
7. Desplegar Functions y verificar primero que una identidad no autorizada reciba 403 y que una sesión sin JWT reciba 401.
8. Abrir `/admin.html`, confirmar la conexión a D1 e iniciar la importación de los ocho perfiles.

Las variables de Twitch son secretos del servidor. No incluirlas en `admin.js`, HTML, JSON público ni repositorio.

## Operación

- **Crear:** usar “Nuevo perfil”, asignar ID y slug estables, editar el JSON del perfil y guardar.
- **Twitch:** escribir el login y usar “Consultar Twitch”. El panel incorpora el identificador Helix y la URL canónica al JSON; guardar el perfil para persistirlo.
- **Editar:** el ID permanece bloqueado para evitar romper referencias.
- **Archivar:** cambia el estado a `archived`; no elimina el expediente ni sus observaciones.
- **Separación:** cambiar el selector de sección para mover un perfil entre integrantes principales y colaboradores.

## Límites conocidos / siguiente integración

La consulta Helix de esta etapa valida y resuelve el canal Twitch y almacena su ID de proveedor. El colector histórico actual de GitHub Actions todavía toma su inventario desde los archivos versionados del repositorio. Antes de prometer que los canales agregados desde el panel entrarán automáticamente en el muestreo periódico, hay que conectar ese colector con el roster D1 (o implementar una sincronización segura D1 → registro del colector) y verificar cuál será el origen real de producción.

El sitio público solo leerá D1 cuando el binding esté instalado y la migración/importación se hayan completado. Hasta entonces, seguirá leyendo el JSON estático, sin perder los ocho perfiles.

## Verificación previa a producción

- [ ] Proyecto/host de producción confirmado.
- [ ] Binding D1 creado en Preview y Production.
- [ ] Migraciones 0001 y 0002 aplicadas en orden.
- [ ] Access protege página y endpoints administrativos.
- [ ] Prueba de rechazo 401/403.
- [ ] Importación inicial informa 8 perfiles: 6 principales y 2 colaboradores.
- [ ] Prueba de alta/edición/archivo y consulta de Twitch.
- [ ] Sitio público muestra ambas secciones y abre los ocho expedientes.
- [ ] Colector periódico sincronizado con D1 y validado antes de activar altas nuevas en producción.
