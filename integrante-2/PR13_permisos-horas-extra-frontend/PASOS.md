# PR 13 · Pantalla de permisos y horas extra

**Responsable:** Integrante 2 · **Issue:** #14 · **Rama:** `feature/13-permisos-horas-extra-frontend`
**Revisa y aprueba:** Integrante 3

Pantalla con dos tarjetas de carga (permisos y horas extra), el estado de la última carga de cada una y la bitácora filtrada.

## Antes de empezar

- El PR anterior en el orden general (PR 12) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(importacion): pantalla de permisos y horas extra` → carpeta `commit-1/` (1 entrada(s))
2. `feat(rutas): registrar la pantalla de permisos y horas extra` → carpeta `commit-2/` (3 entrada(s))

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
git checkout -b feature/13-permisos-horas-extra-frontend

# 2.1) Commit 1 de 2
cp -r "$ENTREGA/integrante-2/PR13_permisos-horas-extra-frontend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(importacion): pantalla de permisos y horas extra" -m "Refs #14"

# 2.2) Commit 2 de 2
cp -r "$ENTREGA/integrante-2/PR13_permisos-horas-extra-frontend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(rutas): registrar la pantalla de permisos y horas extra" -m "Refs #14"

# 3) Subir la rama
git push -u origin feature/13-permisos-horas-extra-frontend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/13-permisos-horas-extra-frontend
```

## Datos del Pull Request

- **Título:** `Pantalla de permisos y horas extra`
- **Base:** `main` ← **Compara:** `feature/13-permisos-horas-extra-frontend`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #14

Pantalla con dos tarjetas de carga (permisos y horas extra), el estado de la última carga de cada una y la bitácora filtrada.

Cómo probar:
- Cada tarjeta muestra el archivo elegido en verde
- La bitácora muestra solo cargas de permisos y horas extra
- Tras importar se ven las cifras de la carga
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
