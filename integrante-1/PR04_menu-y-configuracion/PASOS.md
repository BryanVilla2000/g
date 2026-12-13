# PR 04 · Menú lateral, estructura de página y configuración de la cuenta

**Responsable:** Integrante 1 · **Issue:** #5 · **Rama:** `feature/04-menu-y-configuracion`
**Revisa y aprueba:** Integrante 2

Menú lateral filtrado por permisos, layout común de las pantallas, pantalla de configuración con cambio de contraseña y registro de las pantallas pendientes como "En construcción".

## Antes de empezar

- El PR anterior en el orden general (PR 03) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(layout): menú lateral y estructura común de las pantallas` → carpeta `commit-1/` (3 entrada(s))
2. `feat(configuracion): pantalla de cuenta y cambio de contraseña` → carpeta `commit-2/` (3 entrada(s))
3. `feat(rutas): layout, configuración y pantallas pendientes en el enrutador` → carpeta `commit-3/` (2 entrada(s))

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
git checkout -b feature/04-menu-y-configuracion

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-1/PR04_menu-y-configuracion/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(layout): menú lateral y estructura común de las pantallas" -m "Refs #5"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-1/PR04_menu-y-configuracion/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(configuracion): pantalla de cuenta y cambio de contraseña" -m "Refs #5"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-1/PR04_menu-y-configuracion/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(rutas): layout, configuración y pantallas pendientes en el enrutador" -m "Refs #5"

# 3) Subir la rama
git push -u origin feature/04-menu-y-configuracion

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/04-menu-y-configuracion
```

## Datos del Pull Request

- **Título:** `Menú lateral, estructura de página y configuración de la cuenta`
- **Base:** `main` ← **Compara:** `feature/04-menu-y-configuracion`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #5

Menú lateral filtrado por permisos, layout común de las pantallas, pantalla de configuración con cambio de contraseña y registro de las pantallas pendientes como "En construcción".

Cómo probar:
- El menú muestra solo las opciones que el rol puede ver
- Las opciones aún no hechas muestran "En construcción"
- El cambio de contraseña valida la clave actual
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
