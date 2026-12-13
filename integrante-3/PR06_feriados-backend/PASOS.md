# PR 06 · Feriados (backend)

**Responsable:** Integrante 3 · **Issue:** #7 · **Rama:** `feature/06-feriados-backend`
**Revisa y aprueba:** Integrante 1

Tablas de turnos y feriados, semilla con los feriados nacionales 2026-2027, validación y endpoints para listar, crear, editar y eliminar feriados.

## Antes de empezar

- El PR anterior en el orden general (PR 05) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migración de turnos y feriados` → carpeta `commit-1/` (1 entrada(s))
2. `feat(db): semilla de feriados nacionales 2026-2027` → carpeta `commit-2/` (1 entrada(s))
3. `feat(feriados): validación y servicio de feriados` → carpeta `commit-3/` (2 entrada(s))
4. `feat(feriados): endpoints para administrar feriados` → carpeta `commit-4/` (4 entrada(s))

> El commit 4 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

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
git checkout -b feature/06-feriados-backend

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-3/PR06_feriados-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migración de turnos y feriados" -m "Refs #7"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-3/PR06_feriados-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): semilla de feriados nacionales 2026-2027" -m "Refs #7"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-3/PR06_feriados-backend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(feriados): validación y servicio de feriados" -m "Refs #7"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-3/PR06_feriados-backend/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(feriados): endpoints para administrar feriados" -m "Refs #7"

# 3) Subir la rama
git push -u origin feature/06-feriados-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/06-feriados-backend
```

## Datos del Pull Request

- **Título:** `Feriados (backend)`
- **Base:** `main` ← **Compara:** `feature/06-feriados-backend`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #7

Tablas de turnos y feriados, semilla con los feriados nacionales 2026-2027, validación y endpoints para listar, crear, editar y eliminar feriados.

Cómo probar:
- `GET /api/feriados` lista los feriados
- No se puede crear un feriado con el mismo nombre y la misma fecha
- Solo el rol RRHH puede crear, editar o eliminar
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
