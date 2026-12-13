# PR 11 · Importación de horas extra (backend)

**Responsable:** Integrante 2 · **Issue:** #12 · **Rama:** `feature/11-importar-horas-extra-backend`
**Revisa y aprueba:** Integrante 3

Tabla de horas extra, lectura y normalización del reporte de horas extra de Z-BioTime y endpoint para importarlo.

## Antes de empezar

- El PR anterior en el orden general (PR 10) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migración de horas extra` → carpeta `commit-1/` (1 entrada(s))
2. `feat(horas-extra): lectura y normalización del Excel de horas extra` → carpeta `commit-2/` (2 entrada(s))
3. `feat(horas-extra): servicio y endpoint de importación` → carpeta `commit-3/` (5 entrada(s))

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
git checkout -b feature/11-importar-horas-extra-backend

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-2/PR11_importar-horas-extra-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migración de horas extra" -m "Refs #12"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-2/PR11_importar-horas-extra-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(horas-extra): lectura y normalización del Excel de horas extra" -m "Refs #12"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-2/PR11_importar-horas-extra-backend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(horas-extra): servicio y endpoint de importación" -m "Refs #12"

# 3) Subir la rama
git push -u origin feature/11-importar-horas-extra-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/11-importar-horas-extra-backend
```

## Datos del Pull Request

- **Título:** `Importación de horas extra (backend)`
- **Base:** `main` ← **Compara:** `feature/11-importar-horas-extra-backend`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #12

Tabla de horas extra, lectura y normalización del reporte de horas extra de Z-BioTime y endpoint para importarlo.

Cómo probar:
- Se importan las solicitudes con su estado de aprobación
- Volver a importar actualiza la solicitud sin duplicarla
- La carga queda registrada en la bitácora
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
