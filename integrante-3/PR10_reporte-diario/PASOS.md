# PR 10 · Reporte diario de asistencia

**Responsable:** Integrante 3 · **Issue:** #11 · **Rama:** `feature/10-reporte-diario`
**Revisa y aprueba:** Integrante 1

Endpoint que arma la asistencia de un día (presentes, permisos, vacaciones, feriados, fines de semana y posibles faltas) y la pantalla con filtros por fecha, departamento y colaborador.

## Antes de empezar

- El PR anterior en el orden general (PR 09) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(reportes): endpoint del reporte diario` → carpeta `commit-1/` (3 entrada(s))
2. `feat(frontend): servicio y hook del reporte diario` → carpeta `commit-2/` (2 entrada(s))
3. `feat(reportes): filtros, resumen y tabla del reporte diario` → carpeta `commit-3/` (1 entrada(s))
4. `feat(reportes): pantalla del reporte diario` → carpeta `commit-4/` (5 entrada(s))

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
git checkout -b feature/10-reporte-diario

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-3/PR10_reporte-diario/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): endpoint del reporte diario" -m "Refs #11"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-3/PR10_reporte-diario/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hook del reporte diario" -m "Refs #11"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-3/PR10_reporte-diario/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): filtros, resumen y tabla del reporte diario" -m "Refs #11"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-3/PR10_reporte-diario/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): pantalla del reporte diario" -m "Refs #11"

# 3) Subir la rama
git push -u origin feature/10-reporte-diario

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/10-reporte-diario
```

## Datos del Pull Request

- **Título:** `Reporte diario de asistencia`
- **Base:** `main` ← **Compara:** `feature/10-reporte-diario`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #11

Endpoint que arma la asistencia de un día (presentes, permisos, vacaciones, feriados, fines de semana y posibles faltas) y la pantalla con filtros por fecha, departamento y colaborador.

Cómo probar:
- Se puede ir al día anterior y siguiente
- Filtrar por departamento y buscar por colaborador funciona
- En fin de semana la tarjeta dice "Fin de semana (no laborable)"
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
