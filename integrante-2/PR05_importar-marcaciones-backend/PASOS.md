# PR 05 · Importación de marcaciones (backend)

**Responsable:** Integrante 2 · **Issue:** #6 · **Rama:** `feature/05-importar-marcaciones-backend`
**Revisa y aprueba:** Integrante 3

Tablas de importaciones, errores de importación y marcaciones; lectura y validación del Excel de Z-BioTime; registro de empleados y marcaciones sin duplicados; bitácora de cargas; endpoints para importar y listar la bitácora.

## Antes de empezar

- El PR anterior en el orden general (PR 04) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migración de importaciones y marcaciones` → carpeta `commit-1/` (1 entrada(s))
2. `feat(importacion): lectura y validación del Excel de marcaciones` → carpeta `commit-2/` (5 entrada(s))
3. `feat(importacion): servicios de empleados, marcaciones y bitácora` → carpeta `commit-3/` (4 entrada(s))
4. `feat(importacion): endpoints para importar marcaciones y ver la bitácora` → carpeta `commit-4/` (5 entrada(s))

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
git checkout -b feature/05-importar-marcaciones-backend

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-2/PR05_importar-marcaciones-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migración de importaciones y marcaciones" -m "Refs #6"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-2/PR05_importar-marcaciones-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): lectura y validación del Excel de marcaciones" -m "Refs #6"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-2/PR05_importar-marcaciones-backend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): servicios de empleados, marcaciones y bitácora" -m "Refs #6"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-2/PR05_importar-marcaciones-backend/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): endpoints para importar marcaciones y ver la bitácora" -m "Refs #6"

# 3) Subir la rama
git push -u origin feature/05-importar-marcaciones-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/05-importar-marcaciones-backend
```

## Datos del Pull Request

- **Título:** `Importación de marcaciones (backend)`
- **Base:** `main` ← **Compara:** `feature/05-importar-marcaciones-backend`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #6

Tablas de importaciones, errores de importación y marcaciones; lectura y validación del Excel de Z-BioTime; registro de empleados y marcaciones sin duplicados; bitácora de cargas; endpoints para importar y listar la bitácora.

Cómo probar:
- Un Excel válido se importa y queda en la bitácora
- Subir el mismo archivo dos veces devuelve el error ARCHIVO_REPETIDO
- Un archivo que no es .xlsx o pesa más de 30 MB se rechaza
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
