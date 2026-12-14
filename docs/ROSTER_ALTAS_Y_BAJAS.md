# Altas y bajas del Roster

Regla del proyecto: **quien sale no se borra, se archiva.** Así conserva sus estadísticas, sus colaboraciones y su historial por si vuelve.

## Baja (archivar) — automatizado

```bash
python3 scripts/roster_member.py list
python3 scripts/roster_member.py archive dave-nexus --date 2027-03-01 --note "pausa por inactividad"
python3 scripts/roster_member.py restore dave-nexus     # si vuelve
```

El script solo marca `public_status: "archived"` y `archived_at` en `data/roster.json`, y corre los validadores. Con eso:

- **Sale de lo actual:** grilla y selector del Roster, portada, Quiénes somos, media kit de `/marcas/`, estadísticas y EN VIVO.
- **Se conserva:** las sesiones de colaboración donde participó, sus métricas y sus registros. El recolector sigue leyendo su canal (el integrante no se quita del archivo).

Después de archivar a alguien real, revisar a mano los datos precalculados de `index.html` (por ejemplo, "7 canales Twitch en seguimiento") y abrir el PR de autorización de recursos si cambia un `.html`.

## Alta (sumar a alguien nuevo) — en dos pasos

Un alta toca varios archivos que deben coincidir entre sí, y parte de ellos los genera el recolector, que corre solo desde `main`. Por eso el alta se hace en **dos PRs**, usando el estado `public_status: "draft"` (alta en preparación):

### Paso 1 — PR del alta en preparación
1. `data/roster.json`: la ficha (copiar la estructura de un integrante existente) con `"public_status": "draft"`, y su entrada en `name_registry`.
2. `data/creator-colors.json`: un color nuevo (el validador exige contraste y distancia mínima con los demás) y luego `python3 scripts/build_creator_colors.py`.
3. `data/creator-records.json`: la entrada vacía en `channels`.
4. Retrato y arte aprobados en `assets/` (material visual: requiere autorización explícita y la entrada de hash en `data/resource-change-authorizations.json`, en un PR previo).

Con `draft` el integrante **no figura en el sitio** (grilla, portada, media kit, estadísticas) y los validadores no exigen todavía sus datos medidos: `data.json`, `clips-data.json`, `creator-metrics.json` y `platform-stats.json` pueden no incluirlo (o incluirlo, si el recolector ya lo recogió). Los archivos manuales de los puntos 1 a 3 sí se exigen completos.

### Paso 2 — dejar que el recolector lo incluya y activar
1. Unir el PR del paso 1. El recolector (`actualizar-stats.yml`, cada ~15 minutos desde `main`) empieza a incluir su canal.
2. Cuando `data.json`, `clips-data.json`, `creator-metrics.json` y `platform-stats.json` ya lo contengan, abrir un PR que corra `python3 scripts/roster_member.py activate <id>`.
3. El validador exige el conjunto completo al activar: si faltan datos medidos, el PR no pasa. Es lo esperado.

Comandos: `python3 scripts/roster_member.py draft <id>` deja a alguien en preparación; `activate <id>` lo activa. Un integrante en preparación no se puede archivar: primero se activa o se quita el alta.

### Esquemas
Los esquemas aceptan hasta 16 integrantes en `name_registry` y `creator-records.json` (antes, exactamente 8). Si el Roster supera ese número, subir `maxProperties` en `schemas/roster-data.schema.json` y `schemas/creator-records.schema.json` (cambio con autorización de hash).

### Pendiente de ajustar cuando haya un alta real
Varias pruebas y textos mencionan "ocho" integrantes canónicos (`tests/test_base_data_layout.py`, `tests/test_roster_editorial_contract.py`, `tests/test_roster_selector_contract.py`, `scripts/validate_data_contracts.py`). Protegen a los ocho originales y siguen válidas, pero al activar a un noveno puede hacer falta pasarlas a "estos ocho como mínimo".
