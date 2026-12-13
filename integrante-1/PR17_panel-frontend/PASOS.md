# PR 17 · Pantalla del panel principal

**Responsable:** Integrante 1 · **Issue:** #18 · **Rama:** `feature/17-panel-frontend`
**Revisa y aprueba:** Integrante 2

Pantalla de inicio con selector de período, tarjetas de indicadores, lista "Requiere atención" y gráfico de colaboradores por área.

## Antes de empezar

- El PR anterior en el orden general (PR 16) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(frontend): servicio y hook del panel principal` → carpeta `commit-1/` (2 entrada(s))
2. `feat(panel): pantalla del panel principal` → carpeta `commit-2/` (4 entrada(s))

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
git checkout -b feature/17-panel-frontend

# 2.1) Commit 1 de 2
cp -r "$ENTREGA/integrante-1/PR17_panel-frontend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): servicio y hook del panel principal" -m "Refs #18"

# 2.2) Commit 2 de 2
cp -r "$ENTREGA/integrante-1/PR17_panel-frontend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(panel): pantalla del panel principal" -m "Refs #18"

# 3) Subir la rama
git push -u origin feature/17-panel-frontend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/17-panel-frontend
```

## Datos del Pull Request

- **Título:** `Pantalla del panel principal`
- **Base:** `main` ← **Compara:** `feature/17-panel-frontend`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #18

Pantalla de inicio con selector de período, tarjetas de indicadores, lista "Requiere atención" y gráfico de colaboradores por área.

Cómo probar:
- Al cambiar el período se actualizan los datos
- Las tarjetas de "Requiere atención" llevan a su pantalla
- Se muestra el aviso de datos desactualizados
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
