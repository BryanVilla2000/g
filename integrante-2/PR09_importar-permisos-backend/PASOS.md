# PR 09 · Importación de permisos y ausencias (backend)

**Responsable:** Integrante 2 · **Issue:** #10 · **Rama:** `feature/09-importar-permisos-backend`
**Revisa y aprueba:** Integrante 3

Tablas de tipos de permiso y permisos, lectura y normalización del reporte de permisos de Z-BioTime y endpoint para importarlo.

## Antes de empezar

- El PR anterior en el orden general (PR 08) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migración de tipos de permiso y permisos` → carpeta `commit-1/` (1 entrada(s))
2. `feat(permisos): lectura y normalización del Excel de permisos` → carpeta `commit-2/` (2 entrada(s))
3. `feat(permisos): servicio y endpoint de importación de permisos` → carpeta `commit-3/` (5 entrada(s))

> El commit 3 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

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
git checkout -b feature/09-importar-permisos-backend

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-2/PR09_importar-permisos-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migración de tipos de permiso y permisos" -m "Refs #10"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-2/PR09_importar-permisos-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(permisos): lectura y normalización del Excel de permisos" -m "Refs #10"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-2/PR09_importar-permisos-backend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(permisos): servicio y endpoint de importación de permisos" -m "Refs #10"

# 3) Subir la rama
git push -u origin feature/09-importar-permisos-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/09-importar-permisos-backend
```

## Datos del Pull Request

- **Título:** `Importación de permisos y ausencias (backend)`
- **Base:** `main` ← **Compara:** `feature/09-importar-permisos-backend`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #10

Tablas de tipos de permiso y permisos, lectura y normalización del reporte de permisos de Z-BioTime y endpoint para importarlo.

Cómo probar:
- Se importan permisos con estado Aprobado, Pendiente o Rechazado
- Volver a importar actualiza el estado sin duplicar
- La carga queda registrada en la bitácora
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
