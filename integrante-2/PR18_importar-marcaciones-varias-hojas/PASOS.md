# PR 18 · Importar el reporte de marcaciones con una hoja por empleado

**Responsable:** Integrante 2 · **Issue:** el que crea `crear_issue_18.sh` · **Rama:** `fix/18-importar-marcaciones-varias-hojas`
**Revisa y aprueba:** Integrante 3

Corrección posterior a la entrega del PR 05. NETTplus envió el formato real del reporte de Z-BioTime y no coincide con el
que se usó al construir la importación:

| | Formato usado en el PR 05 | Formato real de Z-BioTime |
|---|---|---|
| Hojas | 1 sola hoja | **una hoja por empleado** (el nombre de la hoja es el ID) |
| Datos del empleado | 10 columnas repetidas en cada fila | una sola vez, en la fila 2: `Id del Empleado: 127,Nombres: ...,ID de Departamento: 6,Departamento: ...,ID del Cargo: 14` |
| Encabezados | fila con las 10 columnas | fila 3: `Fecha, Hora, Tipo de Marcación, Tipo, Fuente de Datos` |

Con el formato real, la importación del PR 05 falla con `COLUMNAS_FALTANTES`, y aunque se adaptara solo leería la primera
hoja (un empleado de 79). Este PR:

- Lee **todas las hojas** del libro y toma los datos del empleado de la fila 2 de cada una.
- Deja de aceptar el formato anterior: un libro con una hoja que no tiene el formato se rechaza con `FORMATO_INVALIDO`.
- Exige que el **tipo de marcación sea Entrada o Salida**. Otro valor (por ejemplo `...`) no detiene la importación: esa
  fila queda en la bitácora de errores.
- Los errores indican la **hoja** además de la fila (`Hoja 61: Tipo de marcación inválido: "..."`).
- La pantalla indica el formato esperado y cuántas hojas se leyeron.

## Antes de empezar

- El PR 17 (el último del orden general) ya debe estar **fusionado en main**.
- Crea el issue con `./crear_issue_18.sh BryanVilla2000/proyecto-netplus-nomina` (o a mano, copiando su texto). Como en GitHub
  los issues y los PR comparten numeración, **no será el #18**: el script muestra el número asignado (si se siguió
  el plan, probablemente #36).
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo y
  **reemplazan** a los del PR 05 y el PR 07.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `fix(importacion): leer todas las hojas del reporte de Z-BioTime` → carpeta `commit-1/` (2 archivos)
2. `fix(importacion): validar el tipo de marcación e indicar la hoja en los errores` → carpeta `commit-2/` (2 archivos)
3. `feat(frontend): indicar el formato de una hoja por empleado al importar` → carpeta `commit-3/` (2 archivos)

> El commit 3 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

## Comandos

Define una vez la ruta de esta entrega (ajústala a tu computadora):

```bash
export ENTREGA="/ruta/a/entrega-colaborativa"
export ISSUE=36   # el número que mostró crear_issue_18.sh
cd /ruta/a/proyecto-netplus-nomina
```

```bash
# 1) Partir de main actualizado
git checkout main
git pull origin main
git checkout -b fix/18-importar-marcaciones-varias-hojas

# 2.1) Commit 1 de 3
cp -r "$ENTREGA/integrante-2/PR18_importar-marcaciones-varias-hojas/commit-1/." .
git add -A
git status   # deben aparecer como modificados leerExcel.js y marcacionesValidator.js
git commit -m "fix(importacion): leer todas las hojas del reporte de Z-BioTime" -m "Refs #$ISSUE"

# 2.2) Commit 2 de 3
cp -r "$ENTREGA/integrante-2/PR18_importar-marcaciones-varias-hojas/commit-2/." .
git add -A
git status   # deben aparecer como modificados normalizarDatos.js y marcacionesController.js
git commit -m "fix(importacion): validar el tipo de marcación e indicar la hoja en los errores" -m "Refs #$ISSUE"

# 2.3) Commit 3 de 3
cp -r "$ENTREGA/integrante-2/PR18_importar-marcaciones-varias-hojas/commit-3/." .
git add -A
git status   # debe aparecer como modificado ImportarMarcaciones.jsx
git commit -m "feat(frontend): indicar el formato de una hoja por empleado al importar" -m "Refs #$ISSUE"

# 3) Subir la rama
git push -u origin fix/18-importar-marcaciones-varias-hojas

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d fix/18-importar-marcaciones-varias-hojas
```

No hay migraciones nuevas: no hace falta `npm run migrate`.

## Datos del Pull Request

- **Título:** `Importar el reporte de marcaciones con una hoja por empleado`
- **Base:** `main` ← **Compara:** `fix/18-importar-marcaciones-varias-hojas`
- **Revisor:** Integrante 3
- **Descripción:**

```
Closes #<número del issue>

NETTplus envió el formato real del reporte de Z-BioTime: un libro con una hoja por empleado, con los datos
del empleado en la fila 2 ("Id del Empleado: X,Nombres: ...") y las marcaciones desde la fila 4. La
importación del PR 05 esperaba una sola hoja con 10 columnas por fila, así que fallaba con COLUMNAS_FALTANTES.

Cambios:
- Se leen todas las hojas del libro; los datos del empleado salen de la fila 2 de cada hoja.
- El formato anterior ya no se acepta (FORMATO_INVALIDO).
- El tipo de marcación debe ser Entrada o Salida; otro valor queda en la bitácora de errores sin
  detener la importación.
- Los errores indican la hoja y la fila.
- La pantalla de importar indica el formato y cuántas hojas se leyeron.

Cómo probar (con Reporte_de_Marcaciones_ejemplo.xlsx, 79 hojas):
- Se leen 79 hojas y 6.059 filas; se importan 6.058 marcaciones de 79 empleados
- Queda 1 error en la bitácora: "Hoja 61: Tipo de marcación inválido: "..." (debe ser Entrada o Salida)", fila 57
- El Excel con el formato anterior (una hoja, 10 columnas) se rechaza con FORMATO_INVALIDO
- Subir el mismo archivo dos veces sigue devolviendo ARCHIVO_REPETIDO
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
