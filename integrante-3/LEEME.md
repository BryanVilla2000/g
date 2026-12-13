# Integrante 3 (Eimer Armijos) · Reportes, vacaciones y feriados

Desarrolla el calendario de feriados, el reporte diario de asistencia, el reporte de marcaciones por empleado, el reporte de vacaciones y la base del consolidado por período de corte.

**Tus números:** 7 issues, 7 Pull Requests y 21 commits.
**Revisas los PR de:** Integrante 2.

| PR | Issue en GitHub | Tema | Rama | Commits | Necesita antes |
|---|---|---|---|---|---|
| 06 | #7 | Feriados (backend) | `feature/06-feriados-backend` | 4 | PR 02 |
| 08 | #9 | Pantalla de feriados | `feature/08-feriados-frontend` | 3 | PR 04, PR 06 |
| 10 | #11 | Reporte diario de asistencia | `feature/10-reporte-diario` | 4 | PR 06, PR 09 |
| 12 | #13 | Reporte de marcaciones por empleado | `feature/12-reporte-por-empleado` | 3 | PR 08, PR 10 |
| 14 | #15 | Reporte de vacaciones | `feature/14-reporte-vacaciones` | 3 | PR 09, PR 12 |
| 15 | #16 | Base del consolidado por período | `feature/15-consolidado-base` | 2 | PR 06, PR 14 |
| 19 | se crea al final | Exigir 4 marcaciones en los reportes de asistencia (corrección) | `fix/19-regla-cuatro-marcaciones` | 2 | PR 18 (todo fusionado) |

El **PR 19** es una corrección: se hace al final, después del PR 18 de Bryan. Antes de empezarlo crea su issue con
`crear_issue_19.sh` (ver su `PASOS.md`).

El número de **PR** es el del plan (la carpeta `PRNN_…`). En GitHub tu PR tendrá otro número, porque GitHub numera
issues y PR juntos; lo que importa es poner `Closes #` con el **issue** de esta tabla.

## Cómo trabajar cada PR

1. Espera a que el PR anterior del **orden general** (ver `LEEME.md` de la carpeta principal) esté fusionado.
2. Entra a la carpeta del PR y sigue su `PASOS.md`: crea la rama, haz **un commit por cada carpeta `commit-N/`**, sube la rama y abre el Pull Request con `Closes #número`.
3. Pide la revisión a tu compañero. Cuando lo apruebe, se fusiona con **"Create a merge commit"**.
4. Actualiza tu `main` (`git pull origin main`) antes de empezar el siguiente.

Si se cruza tu turno con el de otro compañero, puedes ir creando tu rama y haciendo los commits que **no** tocan
`backend/src/app.js`, `frontend/src/App.jsx` ni `frontend/src/components/MenuLateral/menu.js`; esos tres archivos
compartidos cópialos solo después de hacer `git pull origin main` con el PR anterior ya fusionado.
