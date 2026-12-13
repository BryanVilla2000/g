# PR 14 · Reporte de vacaciones

**Responsable:** Integrante 3 · **Issue:** #15 · **Rama:** `feature/14-reporte-vacaciones`
**Revisa y aprueba:** Integrante 1

Endpoint con las vacaciones aprobadas y la pantalla con pestañas "De vacaciones ahora", "Próximas" y "Ya tomadas" y buscador.

## Antes de empezar

- El PR anterior en el orden general (PR 13) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(vacaciones): endpoint de vacaciones aprobadas` → carpeta `commit-1/` (4 entrada(s))
2. `feat(frontend): servicio y hook de vacaciones` → carpeta `commit-2/` (2 entrada(s))
3. `feat(vacaciones): pantalla de vacaciones con pestañas y buscador` → carpeta `commit-3/` (4 entrada(s))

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
git checkout -b feature/14-reporte-vacaciones

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-3/PR14_reporte-vacaciones/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(vacaciones): endpoint de vacaciones aprobadas" -m "Refs #15"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-3/PR14_reporte-vacaciones/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hook de vacaciones" -m "Refs #15"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-3/PR14_reporte-vacaciones/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(vacaciones): pantalla de vacaciones con pestañas y buscador" -m "Refs #15"

# 3) Subir la rama
git push -u origin feature/14-reporte-vacaciones

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/14-reporte-vacaciones
```

## Datos del Pull Request

- **Título:** `Reporte de vacaciones`
- **Base:** `main` ← **Compara:** `feature/14-reporte-vacaciones`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #15

Endpoint con las vacaciones aprobadas y la pantalla con pestañas "De vacaciones ahora", "Próximas" y "Ya tomadas" y buscador.

Cómo probar:
- Cada pestaña muestra su cantidad
- El buscador filtra por colaborador o departamento
- Solo se listan vacaciones aprobadas
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
