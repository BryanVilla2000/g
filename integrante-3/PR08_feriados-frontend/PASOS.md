# PR 08 · Pantalla de feriados

**Responsable:** Integrante 3 · **Issue:** #9 · **Rama:** `feature/08-feriados-frontend`
**Revisa y aprueba:** Integrante 1

Servicio y hook de feriados y la pantalla con el calendario por año, formulario para agregar o editar y confirmación para eliminar.

## Antes de empezar

- El PR anterior en el orden general (PR 07) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(frontend): servicio y hook de feriados` → carpeta `commit-1/` (2 entrada(s))
2. `feat(feriados): calendario con formulario y confirmación de eliminación` → carpeta `commit-2/` (1 entrada(s))
3. `feat(rutas): registrar la pantalla de feriados` → carpeta `commit-3/` (3 entrada(s))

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
git checkout -b feature/08-feriados-frontend

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-3/PR08_feriados-frontend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hook de feriados" -m "Refs #9"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-3/PR08_feriados-frontend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(feriados): calendario con formulario y confirmación de eliminación" -m "Refs #9"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-3/PR08_feriados-frontend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(rutas): registrar la pantalla de feriados" -m "Refs #9"

# 3) Subir la rama
git push -u origin feature/08-feriados-frontend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/08-feriados-frontend
```

## Datos del Pull Request

- **Título:** `Pantalla de feriados`
- **Base:** `main` ← **Compara:** `feature/08-feriados-frontend`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #9

Servicio y hook de feriados y la pantalla con el calendario por año, formulario para agregar o editar y confirmación para eliminar.

Cómo probar:
- Se puede cambiar de año
- Agregar y Editar abren el formulario y guardan
- Eliminar pide confirmación
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
