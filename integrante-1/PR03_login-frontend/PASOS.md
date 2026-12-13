# PR 03 · Pantalla de inicio de sesión

**Responsable:** Integrante 1 · **Issue:** #4 · **Rama:** `feature/03-login-frontend`
**Revisa y aprueba:** Integrante 2

Cliente HTTP con el token, contexto de autenticación, rutas protegidas, pantalla de acceso denegado y la pantalla de login con el logo oficial.

## Antes de empezar

- El PR anterior en el orden general (PR 02) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(frontend): cliente HTTP y contexto de autenticación` → carpeta `commit-1/` (3 entrada(s))
2. `feat(frontend): rutas protegidas, encabezado y pantallas de acceso` → carpeta `commit-2/` (4 entrada(s))
3. `feat(login): pantalla de inicio de sesión` → carpeta `commit-3/` (5 entrada(s))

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
git checkout -b feature/03-login-frontend

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-1/PR03_login-frontend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): cliente HTTP y contexto de autenticación" -m "Refs #4"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-1/PR03_login-frontend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): rutas protegidas, encabezado y pantallas de acceso" -m "Refs #4"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-1/PR03_login-frontend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(login): pantalla de inicio de sesión" -m "Refs #4"

# 3) Subir la rama
git push -u origin feature/03-login-frontend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/03-login-frontend
```

## Datos del Pull Request

- **Título:** `Pantalla de inicio de sesión`
- **Base:** `main` ← **Compara:** `feature/03-login-frontend`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #4

Cliente HTTP con el token, contexto de autenticación, rutas protegidas, pantalla de acceso denegado y la pantalla de login con el logo oficial.

Cómo probar:
- Con credenciales correctas entra al sistema
- Con credenciales incorrectas muestra un mensaje claro
- Sin sesión, cualquier ruta redirige al login
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
