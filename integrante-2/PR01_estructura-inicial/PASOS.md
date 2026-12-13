# PR 01 · Estructura inicial del proyecto

**Responsable:** Integrante 2 (Bryan Villa) · **Issue:** #1 · **Rama:** `feature/01-estructura-inicial`
**Revisa y aprueba:** Integrante 1 (Johan Wang)

Crear la base del repositorio: servidor Express con configuración validada, conexión a PostgreSQL con Knex, manejo de errores, el proyecto React con Vite y los estilos de la marca, y Docker Compose para levantar la base de datos, la API y el frontend.

## Antes de empezar

- Es el primer PR. El repositorio se creó en GitHub **con README**, así que `main` ya existe: clónalo y parte desde ahí.
- El README que creó GitHub se reemplaza en el commit 1 por el del proyecto.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `chore: estructura base del repositorio` → carpeta `commit-1/` (4 entrada(s))
2. `feat(backend): servidor Express con configuración y manejo de errores` → carpeta `commit-2/` (10 entrada(s))
3. `feat(frontend): proyecto React con Vite y estilos de la marca` → carpeta `commit-3/` (12 entrada(s))
4. `chore(docker): levantar base de datos, API y frontend con Docker Compose` → carpeta `commit-4/` (10 entrada(s))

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
git checkout -b feature/01-estructura-inicial

# 2.1) Commit 1 de 4
cp -r "$ENTREGA/integrante-2/PR01_estructura-inicial/commit-1/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "chore: estructura base del repositorio" -m "Refs #1"

# 2.2) Commit 2 de 4
cp -r "$ENTREGA/integrante-2/PR01_estructura-inicial/commit-2/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(backend): servidor Express con configuración y manejo de errores" -m "Refs #1"

# 2.3) Commit 3 de 4
cp -r "$ENTREGA/integrante-2/PR01_estructura-inicial/commit-3/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "feat(frontend): proyecto React con Vite y estilos de la marca" -m "Refs #1"

# 2.4) Commit 4 de 4
cp -r "$ENTREGA/integrante-2/PR01_estructura-inicial/commit-4/." .
git add -A
git status   # revisa que solo estén los archivos de este commit
git commit -m "chore(docker): levantar base de datos, API y frontend con Docker Compose" -m "Refs #1"

# 3) Subir la rama
git push -u origin feature/01-estructura-inicial

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d feature/01-estructura-inicial
```

## Datos del Pull Request

- **Título:** `Estructura inicial del proyecto`
- **Base:** `main` ← **Compara:** `feature/01-estructura-inicial`
- **Revisor:** Integrante 1 (Johan Wang)
- **Descripción:**

```
Closes #1

Crear la base del repositorio: servidor Express con configuración validada, conexión a PostgreSQL con Knex, manejo de errores, el proyecto React con Vite y los estilos de la marca, y Docker Compose para levantar la base de datos, la API y el frontend.

Cómo probar:
- `npm run dev` levanta el backend en el puerto 4000
- `npm run dev` levanta el frontend en el puerto 5173
- Existe `backend/.env.example` y `.env` está en `.gitignore`
- Con `backend/.env` creado, `docker compose up -d --build` levanta la base, la API (puerto 4000) y el frontend (puerto 5173)
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
