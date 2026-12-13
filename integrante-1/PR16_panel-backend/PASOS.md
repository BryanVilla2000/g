# PR 16 · Panel principal (backend)

**Responsable:** Integrante 1 · **Issue:** #17 · **Rama:** `feature/16-panel-backend`
**Revisa y aprueba:** Integrante 2

Servicio que resume el período de corte: horas extra aprobadas, ausentismo, marcaciones incompletas, solicitudes pendientes, colaboradores con vacaciones, personal por área y fecha de las últimas cargas.

## Antes de empezar

- El PR anterior en el orden general (PR 15) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(panel): servicio con los indicadores del período de corte` → carpeta `commit-1/` (1 entrada(s))
2. `feat(panel): endpoint del panel principal` → carpeta `commit-2/` (4 entrada(s))

> El commit 2 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

## Comandos

Define una vez la ruta de esta entrega (ajústala a tu computadora):

```bash
export ENTREGA="/ruta/a/entrega-colaborativa"
cd /ruta/a/proyecto-netplus-nomina
```

```bash
# 1) Partir de main actualizado
git checkout main
git pull origin main
git checkout -b feature/16-panel-backend

# 2.1) Commit 1 de 2
cp -r "$ENTREGA/integrante-1/PR16_panel-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(panel): servicio con los indicadores del período de corte" -m "Refs #17"

# 2.2) Commit 2 de 2
cp -r "$ENTREGA/integrante-1/PR16_panel-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(panel): endpoint del panel principal" -m "Refs #17"

# 3) Subir la rama
git push -u origin feature/16-panel-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/16-panel-backend
```

## Datos del Pull Request

- **Título:** `Panel principal (backend)`
- **Base:** `main` ← **Compara:** `feature/16-panel-backend`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #17

Servicio que resume el período de corte: horas extra aprobadas, ausentismo, marcaciones incompletas, solicitudes pendientes, colaboradores con vacaciones, personal por área y fecha de las últimas cargas.

Cómo probar:
- `GET /api/panel?mes=AAAA-MM` devuelve el resumen del período
- Sin mes devuelve el período actual
- Solo accede el rol con permiso ver_panel
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
