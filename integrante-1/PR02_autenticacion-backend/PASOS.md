# PR 02 · Autenticación y roles en el backend

**Responsable:** Integrante 1 · **Issue:** #2 · **Rama:** `feature/02-autenticacion-backend`
**Revisa y aprueba:** Integrante 2

Tablas de roles, usuarios y empleados; semilla con los usuarios iniciales; middleware de sesión con JWT, permisos por rol y límite de intentos; endpoints de login, sesión actual y cambio de contraseña.

## Antes de empezar

- El PR anterior en el orden general (PR 01) ya debe estar **fusionado en main**.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `feat(db): migraciones de roles, usuarios y empleados` → carpeta `commit-1/` (2 entrada(s))
2. `feat(db): semilla de roles y usuarios iniciales` → carpeta `commit-2/` (1 entrada(s))
3. `feat(auth): middleware de sesión, permisos por rol y límite de intentos` → carpeta `commit-3/` (3 entrada(s))
4. `feat(auth): endpoints de login, sesión y cambio de contraseña` → carpeta `commit-4/` (3 entrada(s))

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
git checkout -b feature/02-autenticacion-backend

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-1/PR02_autenticacion-backend/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): migraciones de roles, usuarios y empleados" -m "Refs #2"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-1/PR02_autenticacion-backend/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(db): semilla de roles y usuarios iniciales" -m "Refs #2"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-1/PR02_autenticacion-backend/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(auth): middleware de sesión, permisos por rol y límite de intentos" -m "Refs #2"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-1/PR02_autenticacion-backend/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(auth): endpoints de login, sesión y cambio de contraseña" -m "Refs #2"

# 3) Subir la rama
git push -u origin feature/02-autenticacion-backend

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/02-autenticacion-backend
```

## Datos del Pull Request

- **Título:** `Autenticación y roles en el backend`
- **Base:** `main` ← **Compara:** `feature/02-autenticacion-backend`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #2

Tablas de roles, usuarios y empleados; semilla con los usuarios iniciales; middleware de sesión con JWT, permisos por rol y límite de intentos; endpoints de login, sesión actual y cambio de contraseña.

Cómo probar:
- `npm run migrate` y `npm run seed` crean las tablas y los usuarios
- `POST /api/auth/login` devuelve un token
- Tras 5 intentos fallidos el usuario queda bloqueado 15 minutos
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
