# Integrante 2 (Bryan Villa) · Estructura inicial e importación de datos desde Z-BioTime

Crea el repositorio y arranca el proyecto con el PR 01 (estructura, librerías y Docker). Después construye todo el flujo de carga de archivos Excel: marcaciones, permisos y ausencias, y horas extra. Incluye la lectura y validación del Excel, el guardado en la base de datos, la bitácora de importaciones y las pantallas para subir archivos.

**Tus números:** 7 issues, 7 Pull Requests y 23 commits.
**Revisas los PR de:** Integrante 1.

| PR | Issue en GitHub | Tema | Rama | Commits | Necesita antes |
|---|---|---|---|---|---|
| 01 | #1 | Estructura inicial del proyecto (con Docker) | `feature/01-estructura-inicial` | 4 | — (es el primero) |
| 05 | #6 | Importación de marcaciones (backend) | `feature/05-importar-marcaciones-backend` | 4 | PR 02 |
| 07 | #8 | Pantalla de importar marcaciones | `feature/07-importar-marcaciones-frontend` | 4 | PR 04, PR 05 |
| 09 | #10 | Importación de permisos y ausencias (backend) | `feature/09-importar-permisos-backend` | 3 | PR 05 |
| 11 | #12 | Importación de horas extra (backend) | `feature/11-importar-horas-extra-backend` | 3 | PR 05 |
| 13 | #14 | Pantalla de permisos y horas extra | `feature/13-permisos-horas-extra-frontend` | 2 | PR 07, PR 09, PR 11 |
| 18 | se crea al final | Importar el reporte de marcaciones con una hoja por empleado (corrección) | `fix/18-importar-marcaciones-varias-hojas` | 3 | PR 17 (todo fusionado) |

El **PR 18** es una corrección: se hace al final, cuando NETTplus envía el formato real del reporte de Z-BioTime.
Antes de empezarlo crea su issue con `crear_issue_18.sh` (ver su `PASOS.md`).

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
