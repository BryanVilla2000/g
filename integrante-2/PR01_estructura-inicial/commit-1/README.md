# Dashboard de Nómina – NETTplus

Control de asistencia del personal a partir de las marcaciones del biométrico **Z-BioTime**.

**Tecnologías:** React, Vite, Node.js, Express, PostgreSQL, Docker

[Ver el prototipo en Figma »](https://www.figma.com/proto/jNwRc6DI1ZMyOKz4fdVPdn/Nettplus---Dashboard-de-N%C3%B3mina?node-id=2-13&p=f&t=aNenLshZD4AB6bvV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A13&show-proto-sidebar=1)

---

## Descripción

**Dashboard de Nómina NETTplus** es un sistema web que ayuda al área de Recursos Humanos a controlar la asistencia del
personal. Toma los archivos Excel que exporta el biométrico **Z-BioTime** (marcaciones, permisos y horas extra), los
guarda en una base de datos y arma con ellos reportes diarios, reportes por período de corte y un panel principal con
los indicadores más importantes.

## Objetivo

Reemplazar el control manual de asistencia en hojas de Excel por un sistema que importe las marcaciones, aplique las
reglas de la empresa y entregue reportes confiables para Recursos Humanos y Contabilidad.

## Reglas de negocio

Se agregan a medida que el sistema las aplica.

- **Zona horaria:** todas las fechas y horas usan la hora de Ecuador (`America/Guayaquil`).

## Arquitectura

```
  Z-BioTime (biométrico)
          │  exporta Excel
          ▼
  ┌──────────────────┐   HTTP    ┌──────────────────┐   SQL    ┌──────────────┐
  │     Frontend     │ ───────►  │     Backend      │ ───────► │  PostgreSQL  │
  │  React + Vite    │ ◄───────  │ Node.js + Express│ ◄─────── │  (en Docker) │
  └──────────────────┘   JSON    └──────────────────┘          └──────────────┘
```

## Tecnologías

| Capa | Tecnologías | Para qué se usan |
|---|---|---|
| **Frontend** | React con Vite | Construir las pantallas |
| | React Router | Navegar entre páginas |
| | Axios | Comunicar el frontend con el backend |
| | Bootstrap | Diseño, personalizado con los colores de NETTplus |
| | Recharts | Gráficos del panel principal |
| **Backend** | Node.js con Express | Servidor y API |
| | Multer | Subir el Excel, validando tipo y tamaño |
| | ExcelJS | Leer los Excel de Z-BioTime |
| | Zod | Validar los datos de cada fila y de cada formulario |
| | bcrypt y JSON Web Token | Contraseñas cifradas, sesiones y permisos por rol |
| | dotenv y cors | Variables secretas y comunicación con el frontend |
| | dayjs | Fechas y horas con la zona horaria de Ecuador |
| **Base de datos** | PostgreSQL 18 en Docker | Usuarios, empleados, marcaciones, feriados, permisos, horas extra y bitácora |
| | pg y Knex | Conexión, importación por lotes con transacciones y migraciones |
| **Herramientas** | Git y GitHub, VS Code, Postman | Control de versiones, editor y pruebas de la API |

## Modelo de la base de datos

Este es el modelo relacional completo del sistema. Las tablas se crean con migraciones de Knex
(`backend/migrations/`), que se agregan a medida que se programa cada módulo.

```mermaid
erDiagram
    roles ||--o{ usuarios : "tiene"
    usuarios |o--o{ importaciones : "realiza"
    departamentos |o--o{ empleados : "agrupa"
    cargos |o--o{ empleados : "ocupa"
    importaciones ||--o{ errores_importacion : "registra"
    empleados ||--o{ marcaciones : "marca"
    importaciones |o--o{ marcaciones : "carga"
    empleados ||--o{ permisos : "solicita"
    tipos_permisos ||--o{ permisos : "clasifica"
    empleados ||--o{ horas_extra : "solicita"
    importaciones |o--o{ horas_extra : "carga"
    empleados ||--o{ asignaciones_turnos : "recibe"
    turnos ||--o{ asignaciones_turnos : "se asigna"
    empleados ||--o{ asistencias_diarias : "tiene"
    turnos |o--o{ asistencias_diarias : "aplica"
    feriados |o--o{ asistencias_diarias : "marca"

    roles {
        smallint id PK
        varchar codigo UK
        varchar nombre
    }
    usuarios {
        int id PK
        varchar usuario UK
        varchar nombre
        varchar clave_hash
        smallint rol_id FK
        boolean activo
        timestamptz creado_en
    }
    departamentos {
        int id PK
        varchar codigo UK
        varchar nombre UK
        boolean activo
    }
    cargos {
        int id PK
        varchar codigo UK
        varchar nombre UK
        boolean activo
    }
    empleados {
        int id PK
        varchar codigo_biometrico UK
        varchar nombres
        varchar apellidos
        int departamento_id FK
        int cargo_id FK
        boolean activo
    }
    importaciones {
        int id PK
        varchar tipo "marcaciones, permisos u horas extra"
        varchar nombre_archivo
        varchar hash_archivo
        varchar estado
        int total_registros
        int registros_procesados
        int registros_error
        int usuario_id FK
        text observaciones
        timestamptz creado_en
    }
    errores_importacion {
        int id PK
        int importacion_id FK
        int numero_fila
        varchar tipo
        text mensaje
        jsonb datos
    }
    marcaciones {
        int id PK
        int empleado_id FK
        int importacion_id FK
        timestamptz fecha_hora
        varchar tipo_marcacion
        varchar tipo_dispositivo
        varchar fuente_datos
    }
    tipos_permisos {
        int id PK
        varchar codigo UK
        varchar nombre
        boolean activo
    }
    permisos {
        int id PK
        int empleado_id FK
        int tipo_permiso_id FK
        date fecha_inicio
        date fecha_fin
        time hora_inicio
        time hora_fin
        int minutos_solicitados
        text motivo
        varchar estado "pendiente, aprobado o rechazado"
        varchar aprobador_nombre
    }
    horas_extra {
        int id PK
        int empleado_id FK
        int importacion_id FK
        varchar tipo "suplementaria o extraordinaria"
        timestamptz inicio
        timestamptz fin
        int minutos
        text razon
        varchar estado
        timestamptz solicitada_en
    }
    feriados {
        int id PK
        varchar nombre
        date fecha_original
        date fecha_trasladada
        boolean activo
    }
    turnos {
        int id PK
        varchar codigo UK
        varchar nombre
        time hora_entrada
        time hora_salida
        int tolerancia_minutos
        boolean activo
    }
    asignaciones_turnos {
        int id PK
        int empleado_id FK
        int turno_id FK
        date fecha_desde
        date fecha_hasta
    }
    asistencias_diarias {
        int id PK
        int empleado_id FK
        date fecha
        int turno_id FK
        int feriado_id FK
        time primera_entrada
        time ultima_salida
        int minutos_trabajados
        int minutos_atraso
        int minutos_falta
        int minutos_extra
        varchar estado
    }
```

| Grupo | Tablas | Para qué |
|---|---|---|
| **Acceso** | `roles`, `usuarios` | Quién entra al sistema y con qué permisos |
| **Personal** | `departamentos`, `cargos`, `empleados` | Colaboradores, identificados por su código del biométrico |
| **Importación** | `importaciones`, `errores_importacion` | Bitácora de cada carga de Excel y sus errores fila por fila |
| **Datos de Z-BioTime** | `marcaciones`, `tipos_permisos`, `permisos`, `horas_extra` | Lo que se importa de los reportes del biométrico |
| **Calendario y asistencia** | `feriados`, `turnos`, `asignaciones_turnos`, `asistencias_diarias` | Feriados, horarios de cada colaborador y el resumen diario de asistencia |

`empleados` es la tabla central: marcaciones, permisos, horas extra, turnos y asistencia apuntan a un colaborador. Las
tablas `turnos`, `asignaciones_turnos` y `asistencias_diarias` se usarán en los módulos de horarios, atrasos y
consolidado.

## Estructura del proyecto

```
proyecto-netplus-nomina/
├── backend/        # API con Node.js y Express
├── frontend/       # Interfaz con React y Vite
├── .gitignore
└── README.md
```

## Identidad de marca

Colores corporativos de NETTplus, según el Manual de Marca 2026:

| Color | Código |
|---|---|
| Azul | `#233A84` |
| Verde | `#73B542` |
| Amarillo | `#FDEA18` |

## Integrantes

| Integrante | Responsabilidad |
|---|---|
| Johan Wang | Seguridad, menú y panel principal |
| Bryan Michael Villa Camacho | Estructura del proyecto, Docker e importación de datos desde Z-BioTime |
| Eimer Armijos | Feriados, reportes y vacaciones |
