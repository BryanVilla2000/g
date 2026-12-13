# PR 15 · Base del consolidado por período

**Responsable:** Integrante 3 · **Issue:** #16 · **Rama:** `feature/15-consolidado-base`
**Revisa y aprueba:** Integrante 1

Tablas de asistencia diaria y consolidado por período de corte (21 al 20) y la pantalla inicial del reporte por período, visible también para Contabilidad.

## Antes de empezar

- El PR anterior en el orden general (PR 14) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migración de asistencia diaria y consolidado` → carpeta `commit-1/` (1 entrada(s))
2. `feat(reportes): pantalla base del reporte por período` → carpeta `commit-2/` (4 entrada(s))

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
git checkout -b feature/15-consolidado-base

# 2.1) Commit 1 de 2
cp -r "$ENTREGA/integrante-3/PR15_consolidado-base/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migración de asistencia diaria y consolidado" -m "Refs #16"

# 2.2) Commit 2 de 2
cp -r "$ENTREGA/integrante-3/PR15_consolidado-base/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(reportes): pantalla base del reporte por período" -m "Refs #16"

# 3) Subir la rama
git push -u origin feature/15-consolidado-base

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/15-consolidado-base
```

## Datos del Pull Request

- **Título:** `Base del consolidado por período`
- **Base:** `main` ← **Compara:** `feature/15-consolidado-base`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #16

Tablas de asistencia diaria y consolidado por período de corte (21 al 20) y la pantalla inicial del reporte por período, visible también para Contabilidad.

Cómo probar:
- La migración crea las tablas de asistencia y consolidado
- El usuario de Contabilidad entra directo a esta pantalla
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
