# Integrante 1 (Johan Wang) · Base del sistema, seguridad y panel principal

Construye el inicio de sesión con roles, el menú lateral, la configuración de la cuenta y, al final, el panel principal que resume los datos de todos los módulos.

**Tus números:** 6 issues, 6 Pull Requests y 15 commits.
**Revisas también:** el PR 01 de Bryan (Integrante 2), que deja la estructura del proyecto y Docker.
**Revisas los PR de:** Integrante 3.

| PR | Issue en GitHub | Tema | Rama | Commits | Necesita antes |
|---|---|---|---|---|---|
| 02 | #2 | Autenticación y roles en el backend | `feature/02-autenticacion-backend` | 4 | PR 01 |
| 03 | #4 | Pantalla de inicio de sesión | `feature/03-login-frontend` | 3 | PR 02 |
| 04 | #5 | Menú lateral, estructura de página y configuración de la cuenta | `feature/04-menu-y-configuracion` | 3 | PR 03 |
| 16 | #17 | Panel principal (backend) | `feature/16-panel-backend` | 2 | PR 11, PR 14 |
| 17 | #18 | Pantalla del panel principal | `feature/17-panel-frontend` | 2 | PR 13, PR 15, PR 16 |
| 20 | se crea al final | Contar en el panel los días con menos de 4 marcaciones (corrección) | `fix/20-panel-cuatro-marcaciones` | 1 | PR 19 |

El **PR 20** es una corrección: se hace al final, después del PR 19 de Eimer. Antes de empezarlo crea su issue con
`crear_issue_20.sh` (ver su `PASOS.md`).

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
