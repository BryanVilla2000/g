# PR 07 · Pantalla de importar marcaciones

**Responsable:** Integrante 2 · **Issue:** #8 · **Rama:** `feature/07-importar-marcaciones-frontend`
**Revisa y aprueba:** Integrante 3

Servicio y hooks para subir archivos, zona para arrastrar o elegir el Excel con aviso visual del archivo cargado, bitácora de importaciones y la pantalla de importar marcaciones.

## Antes de empezar

- El PR anterior en el orden general (PR 06) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(frontend): servicio y hooks para subir archivos Excel` → carpeta `commit-1/` (4 entrada(s))
2. `feat(frontend): zona para arrastrar o elegir el archivo` → carpeta `commit-2/` (1 entrada(s))
3. `feat(importacion): bitácora de importaciones` → carpeta `commit-3/` (2 entrada(s))
4. `feat(importacion): pantalla de importar marcaciones` → carpeta `commit-4/` (4 entrada(s))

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
git checkout -b feature/07-importar-marcaciones-frontend

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-2/PR07_importar-marcaciones-frontend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hooks para subir archivos Excel" -m "Refs #8"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-2/PR07_importar-marcaciones-frontend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): zona para arrastrar o elegir el archivo" -m "Refs #8"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-2/PR07_importar-marcaciones-frontend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): bitácora de importaciones" -m "Refs #8"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-2/PR07_importar-marcaciones-frontend/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): pantalla de importar marcaciones" -m "Refs #8"

# 3) Subir la rama
git push -u origin feature/07-importar-marcaciones-frontend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/07-importar-marcaciones-frontend
```

## Datos del Pull Request

- **Título:** `Pantalla de importar marcaciones`
- **Base:** `main` ← **Compara:** `feature/07-importar-marcaciones-frontend`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #8

Servicio y hooks para subir archivos, zona para arrastrar o elegir el Excel con aviso visual del archivo cargado, bitácora de importaciones y la pantalla de importar marcaciones.

Cómo probar:
- Al elegir un archivo se ve en verde "Archivo cargado, listo para importar"
- El botón Importar está desactivado sin archivo
- Al terminar se muestran las cifras y la bitácora se actualiza
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
