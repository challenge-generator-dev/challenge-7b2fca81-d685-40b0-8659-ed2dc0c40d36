# Implementación de Operaciones CRUD en Bases de Datos SQL y NoSQL

El sistema de gestión de productos de una tienda en línea requiere la implementación de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) en bases de datos SQL y NoSQL. Debes construir las APIs necesarias para interactuar con las bases de datos MySQL y SQL Server, asegurando la correcta manipulación de datos (DDL y DML).

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| **Nivel** | trainee-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del Entorno y Creación de la Base de Datos

**Objetivo:** Configurar el entorno de desarrollo y crear la estructura de la base de datos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Provisiona los recursos de base de datos en `infra-local` usando Docker Compose.
- Declara las tablas en MySQL y SQL Server mediante scripts DDL en el componente `api`.
- Verifica la creación de las tablas con pruebas de aceptación que validen la estructura.

**Entregable:** Base de datos configurada y tablas creadas en MySQL y SQL Server.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda utilizar sentencias DDL para definir la estructura de la base de datos.
- Asegúrate de que las tablas tengan los campos necesarios para almacenar información de productos.

</details>

### Fase 2: Implementación de Operaciones CRUD en MySQL

**Objetivo:** Implementar las operaciones CRUD para interactuar con la base de datos MySQL.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa las APIs para crear, leer, actualizar y eliminar productos en la base de datos MySQL.
- Asegúrate de manejar correctamente los errores y validaciones.

**Entregable:** APIs funcionales para operaciones CRUD en MySQL.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza sentencias DML para manipular los datos en la base de datos.
- Maneja los errores y validaciones para asegurar la integridad de los datos.

</details>

### Fase 3: Implementación de Operaciones CRUD en SQL Server

**Objetivo:** Implementar las operaciones CRUD para interactuar con la base de datos SQL Server.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa las APIs para crear, leer, actualizar y eliminar productos en la base de datos SQL Server.
- Asegúrate de manejar correctamente los errores y validaciones.

**Entregable:** APIs funcionales para operaciones CRUD en SQL Server.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza sentencias DML para manipular los datos en la base de datos.
- Maneja los errores y validaciones para asegurar la integridad de los datos.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en el manejo de bases de datos?
- **paraQueSirve**: ¿Para qué sirven las operaciones CRUD en el contexto de una aplicación de gestión de productos?
- **comoSeUsa**: ¿Cómo se implementan las operaciones CRUD en bases de datos SQL y NoSQL?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se pueden evitar?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo y creación de la base de datos.
- Implementación funcional de las operaciones CRUD en MySQL.
- Implementación funcional de las operaciones CRUD en SQL Server.
- Manejo correcto de errores y validaciones en las operaciones CRUD.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del Entorno y Creación de la Base de Datos | Definición de esquemas con DDL en MySQL | — | La base de datos MySQL tiene la tabla `products` con los campos definidos.; La base de datos SQL Server tiene la tabla `products` con los campos definidos. | — | — |
| f1 — Configuración del Entorno y Creación de la Base de Datos | Definición de esquemas con DDL en SQL Server | — | La base de datos MySQL tiene la tabla `products` con los campos definidos.; La base de datos SQL Server tiene la tabla `products` con los campos definidos. | — | — |
| f2 — Implementación de Operaciones CRUD en MySQL | Implementación de operaciones CRUD en MySQL | `api/src/application/services/product-mysql.service.ts:ProductMySQLService` | La API permite crear, leer, actualizar y eliminar registros en MySQL.; Los datos devueltos por la API coinciden con los almacenados en MySQL. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Operaciones CRUD en MySQL | Exposición de APIs para operaciones CRUD en MySQL | `api/src/infrastructure/controllers/product-mysql.controller.ts:ProductMySQLController` | La API permite crear, leer, actualizar y eliminar registros en MySQL.; Los datos devueltos por la API coinciden con los almacenados en MySQL. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de Operaciones CRUD en MySQL | Consumo de APIs CRUD de MySQL desde el frontend | `client/src/features/products/ProductMySQLView.tsx:ProductMySQLView` | La API permite crear, leer, actualizar y eliminar registros en MySQL.; Los datos devueltos por la API coinciden con los almacenados en MySQL. | — | — |
| f3 — Implementación de Operaciones CRUD en SQL Server | Implementación de operaciones CRUD en SQL Server | `api/src/application/services/product-sqlserver.service.ts:ProductSQLServerService` | La API permite crear, leer, actualizar y eliminar registros en SQL Server.; Los datos devueltos por la API coinciden con los almacenados en SQL Server. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Implementación de Operaciones CRUD en SQL Server | Exposición de APIs para operaciones CRUD en SQL Server | `api/src/infrastructure/controllers/product-sqlserver.controller.ts:ProductSQLServerController` | La API permite crear, leer, actualizar y eliminar registros en SQL Server.; Los datos devueltos por la API coinciden con los almacenados en SQL Server. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | MySQL, SQL Server |
| `client` | `client/` | chapter, support | client | React | - |
| `infra-local` | (raiz) | support | infra | Compose local | MySQL, SQL Server |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
3. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /api/mysql/products`
  - `GET /api/mysql/products/:id`
  - `PUT /api/mysql/products/:id`
  - `DELETE /api/mysql/products/:id`
  - `POST /api/sqlserver/products`
  - `GET /api/sqlserver/products/:id`
  - `PUT /api/sqlserver/products/:id`
  - `DELETE /api/sqlserver/products/:id`

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
