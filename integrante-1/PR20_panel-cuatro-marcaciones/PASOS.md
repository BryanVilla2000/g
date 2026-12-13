# PR 20 · Contar en el panel los días con menos de 4 marcaciones

**Responsable:** Integrante 1 · **Issue:** el que crea `crear_issue_20.sh` · **Rama:** `fix/20-panel-cuatro-marcaciones`
**Revisa y aprueba:** Integrante 2

Corrección posterior al PR 16, con la misma regla del PR 19: NETTplus exige **4 marcaciones en cada día laborable**
(entrada, salida al almuerzo, regreso y salida). La tarjeta **"Marcaciones incompletas"** de "Requiere atención" solo
contaba los días con un número impar de marcaciones.

Este PR cambia `marcacionesIncompletas()` en `panelService.js`: un día cuenta como incompleto si tiene un número impar de
marcaciones **o** si es laborable y tiene menos de 4. En sábado, domingo y feriado bastan 2. Para saber qué días son
laborables usa el conjunto que el servicio ya calcula para el ausentismo (sin fines de semana ni feriados).

## Antes de empezar

- El PR 19 ya debe estar **fusionado en main** (así el panel y el reporte diario cuentan igual).
- Crea el issue con `./crear_issue_20.sh BryanVilla2000/proyecto-netplus-nomina` (o a mano, copiando su texto de
  `ISSUES_PARA_LA_WEB.md`). Anota el número que muestra el script.
- La carpeta `commit-1/` tiene el archivo con su ruta dentro del repositorio: se copia tal cual a la raíz del repo y
  **reemplaza** al del PR 16.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `fix(panel): contar como incompletos los días laborables con menos de 4 marcaciones` → carpeta `commit-1/` (2 archivos)

> El commit 1 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

## Comandos

```bash
export ENTREGA="/ruta/a/entrega-colaborativa"
export ISSUE=40   # el número que mostró crear_issue_20.sh
cd /ruta/a/proyecto-netplus-nomina
```

```bash
# 1) Partir de main actualizado
git checkout main
git pull origin main
git checkout -b fix/20-panel-cuatro-marcaciones

# 2) Commit 1 de 1
cp -r "$ENTREGA/integrante-1/PR20_panel-cuatro-marcaciones/commit-1/." .
git add -A
git status   # deben aparecer como modificados panelService.js y README.md
git commit -m "fix(panel): contar como incompletos los días laborables con menos de 4 marcaciones" -m "Refs #$ISSUE"

# 3) Subir la rama
git push -u origin fix/20-panel-cuatro-marcaciones

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d fix/20-panel-cuatro-marcaciones
```

No hay migraciones nuevas: no hace falta `npm run migrate`.

## Datos del Pull Request

- **Título:** `Contar en el panel los días con menos de 4 marcaciones`
- **Base:** `main` ← **Compara:** `fix/20-panel-cuatro-marcaciones`
- **Revisor:** Integrante 2
- **Descripción:**

```
Closes #<número del issue>

La tarjeta "Marcaciones incompletas" del panel solo contaba los días con un número impar de marcaciones.
NETTplus exige 4 marcaciones en cada día laborable, así que un día con 2 no se contaba.

Cambio:
- Un día cuenta como incompleto si tiene un número impar de marcaciones o si es laborable y tiene menos
  de 4. En sábado, domingo y feriado bastan 2. Es la misma regla del reporte diario (PR 19).

Cómo probar (con Reporte_de_Marcaciones_ejemplo.xlsx importado):
- Panel del período 21 nov – 20 dic 2026: "Marcaciones incompletas" pasa de 42 a 67
  (42 días con número impar + 25 días laborables con 2 marcaciones)
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
