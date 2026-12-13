# PR 12 · Reporte de marcaciones por empleado

**Responsable:** Integrante 3 · **Issue:** #13 · **Rama:** `feature/12-reporte-por-empleado`
**Revisa y aprueba:** Integrante 1

Endpoints para listar colaboradores y ver sus marcaciones por día con paginación y filtro de fechas, y la pantalla con buscador y tabla.

## Antes de empezar

- El PR anterior en el orden general (PR 11) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(reportes): endpoints de marcaciones por empleado` → carpeta `commit-1/` (3 entrada(s))
2. `feat(frontend): servicio y hook del reporte por empleado` → carpeta `commit-2/` (2 entrada(s))
3. `feat(reportes): pantalla de marcaciones por empleado` → carpeta `commit-3/` (4 entrada(s))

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
git checkout -b feature/12-reporte-por-empleado

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-3/PR12_reporte-por-empleado/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): endpoints de marcaciones por empleado" -m "Refs #13"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-3/PR12_reporte-por-empleado/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hook del reporte por empleado" -m "Refs #13"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-3/PR12_reporte-por-empleado/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): pantalla de marcaciones por empleado" -m "Refs #13"

# 3) Subir la rama
git push -u origin feature/12-reporte-por-empleado

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/12-reporte-por-empleado
```

## Datos del Pull Request

- **Título:** `Reporte de marcaciones por empleado`
- **Base:** `main` ← **Compara:** `feature/12-reporte-por-empleado`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #13

Endpoints para listar colaboradores y ver sus marcaciones por día con paginación y filtro de fechas, y la pantalla con buscador y tabla.

Cómo probar:
- El buscador filtra por nombre, código o departamento
- Al elegir un colaborador se ven sus marcaciones por día
- El filtro Desde/Hasta funciona
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
