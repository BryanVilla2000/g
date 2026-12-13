# PR 19 · Exigir 4 marcaciones en los reportes de asistencia

**Responsable:** Integrante 3 · **Issue:** el que crea `crear_issue_19.sh` · **Rama:** `fix/19-regla-cuatro-marcaciones`
**Revisa y aprueba:** Integrante 1

Corrección posterior a los PR 10 y 12. En sus respuestas por escrito, NETTplus confirmó que los horarios tienen jornada
matutina y vespertina, así que **cada día laborable lleva 4 marcaciones**: entrada, salida al almuerzo, regreso y salida.
Los reportes de los PR 10 y 12 solo marcaban como incompleto un día con un número **impar** de marcaciones, así que un día
con 2 marcaciones salía como completo.

| | Antes | Ahora |
|---|---|---|
| Día laborable con 2 marcaciones | Presente / "Solo 2 marcaciones" | **Marcación incompleta** |
| Día laborable con 4 marcaciones | Presente | Presente |
| Sábado, domingo o feriado con 2 marcaciones | Presente | Presente (los turnos de esos días son de media jornada) |
| Número impar de marcaciones | Incompleta | Incompleta |

Este PR:

- **Reporte diario (PR 10):** un día laborable con menos de 4 marcaciones queda como `incompleta`. Cada fila trae
  `esperadas` (4 o 2) y la tabla muestra la nueva columna **Marcaciones** (por ejemplo `2/4`, en rojo si está incompleta).
- **Marcaciones por empleado (PR 12):** se elimina el estado `parcial` ("Solo 2 marcaciones"). El día es `completa` o
  `incompleta` según la misma regla; los feriados se toman de la tabla `feriados`.

## Antes de empezar

- El PR 18 ya debe estar **fusionado en main**.
- Crea el issue con `./crear_issue_19.sh BryanVilla2000/proyecto-netplus-nomina` (o a mano, copiando su texto de
  `ISSUES_PARA_LA_WEB.md`). Como en GitHub los issues y los PR comparten numeración, **no será el #19**: el script muestra
  el número asignado.
- Cada carpeta `commit-N/` tiene los archivos con su ruta dentro del repositorio: se copian tal cual a la raíz del repo y
  **reemplazan** a los del PR 10 y el PR 12.
- Usa la terminal **Git Bash** si estás en Windows.

## Commits de este PR

1. `fix(reportes): exigir 4 marcaciones en los días laborables` → carpeta `commit-1/` (2 archivos)
2. `feat(reportes): mostrar las marcaciones del día frente a las esperadas` → carpeta `commit-2/` (4 archivos)

> El commit 2 también actualiza el `README.md` con lo que agrega este PR: el README crece con cada PR.

## Comandos

Define una vez la ruta de esta entrega (ajústala a tu computadora):

```bash
export ENTREGA="/ruta/a/entrega-colaborativa"
export ISSUE=38   # el número que mostró crear_issue_19.sh
cd /ruta/a/proyecto-netplus-nomina
```

```bash
# 1) Partir de main actualizado
git checkout main
git pull origin main
git checkout -b fix/19-regla-cuatro-marcaciones

# 2.1) Commit 1 de 2
cp -r "$ENTREGA/integrante-3/PR19_regla-cuatro-marcaciones/commit-1/." .
git add -A
git status   # deben aparecer como modificados reportesController.js y marcacionesEmpleadoService.js
git commit -m "fix(reportes): exigir 4 marcaciones en los días laborables" -m "Refs #$ISSUE"

# 2.2) Commit 2 de 2
cp -r "$ENTREGA/integrante-3/PR19_regla-cuatro-marcaciones/commit-2/." .
git add -A
git status   # deben aparecer como modificados TablaAsistencia.jsx, ReporteEmpleados.jsx, ReporteEmpleados.css y README.md
git commit -m "feat(reportes): mostrar las marcaciones del día frente a las esperadas" -m "Refs #$ISSUE"

# 3) Subir la rama
git push -u origin fix/19-regla-cuatro-marcaciones

# 4) En GitHub: abrir el Pull Request hacia main (ver datos abajo)

# 5) Después del merge
git checkout main
git pull origin main
git branch -d fix/19-regla-cuatro-marcaciones
```

No hay migraciones nuevas: no hace falta `npm run migrate`.

## Datos del Pull Request

- **Título:** `Exigir 4 marcaciones en los reportes de asistencia`
- **Base:** `main` ← **Compara:** `fix/19-regla-cuatro-marcaciones`
- **Revisor:** Integrante 1
- **Descripción:**

```
Closes #<número del issue>

NETTplus confirmó que cada día laborable lleva 4 marcaciones (entrada, salida al almuerzo, regreso y
salida). Los reportes solo marcaban como incompleto un día con un número impar de marcaciones, así que un
día con 2 marcaciones salía como completo.

Cambios:
- Reporte diario: un día laborable con menos de 4 marcaciones queda como "Marcación incompleta". En
  sábado, domingo o feriado bastan 2 (turnos de media jornada).
- Reporte diario: nueva columna "Marcaciones" con lo registrado frente a lo esperado (por ejemplo 2/4).
- Marcaciones por empleado: se quita el estado "Solo 2 marcaciones"; el día es Completa o Incompleta
  con la misma regla.

Cómo probar (con Reporte_de_Marcaciones_ejemplo.xlsx importado):
- Reporte diario del 18/11/2026 (laborable): 7 marcaciones incompletas, 3 de ellas con 2/4
- Reporte diario del 21/11/2026 (sábado): las 27 personas con 2 marcaciones salen como Presente 2/2
- Reporte diario del 02/11/2026 (feriado): las personas con 2 marcaciones salen como Presente 2/2
- Marcaciones por empleado: ya no aparece "Solo 2 marcaciones"
```

- Al fusionar usa **"Create a merge commit"** (no "Squash"), para que se vean todos los commits.
