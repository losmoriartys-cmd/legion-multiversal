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

## Alta (sumar a alguien nuevo) — todavía manual, con una limitación

Hoy un alta toca varios archivos que deben coincidir entre sí:

1. `data/roster.json`: la ficha (copiar la estructura de un integrante existente) y su entrada en `name_registry`.
2. `data/creator-colors.json`: un color nuevo (el validador exige contraste y distancia mínima con los demás) y luego `python3 scripts/build_creator_colors.py`.
3. `data/creator-records.json`: la entrada vacía en `channels`.
4. Retrato y arte aprobados en `assets/` (material visual: requiere autorización explícita y la entrada de hash en `data/resource-change-authorizations.json`).
5. Archivos que genera el recolector de `main`: `data.json`, `clips-data.json`, `creator-metrics.json`, `platform-stats.json`.

**Limitación conocida:** el recolector (`actualizar-stats.yml`) corre solo desde `main` y antes ejecuta toda la batería de tests, que exigen que los puntos 5 ya incluyan al integrante nuevo. Por eso un alta no pasa los controles hasta que esos archivos existan, y no pueden existir hasta que el alta esté en `main`. Resolverlo requiere que los validadores toleren a un integrante "en preparación" (por ejemplo `public_status: "draft"`) sin métricas todavía. Eso relaja controles de integridad de datos, así que se decide aparte antes de implementarlo.
