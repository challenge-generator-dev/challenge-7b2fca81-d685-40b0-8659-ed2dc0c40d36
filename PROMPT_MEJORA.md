# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/application/services/product-mysql.service.ts` — La pieza p3 (Implementación de operaciones CRUD en MySQL, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/controllers/product-mysql.controller.ts` — La pieza p4 (Exposición de APIs para operaciones CRUD en MySQL, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/services/product-sqlserver.service.ts` — La pieza p5 (Implementación de operaciones CRUD en SQL Server, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/controllers/product-sqlserver.controller.ts` — La pieza p6 (Exposición de APIs para operaciones CRUD en SQL Server, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/repositories/product-mysql.repository.ts` — absorbida: fuga de la pieza p3
- `api/src/infrastructure/repositories/product-sqlserver.repository.ts` — absorbida: fuga de la pieza p3
- `client/src/features/products/ProductMySQLView.tsx` — La pieza p7 (Consumo de APIs CRUD de MySQL desde el frontend, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `api/src/infrastructure/repositories/product-sqlserver.repository.ts` — `MSSQLClient.executeQuery`: Se invoca `executeQuery` sobre `MSSQLClient`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2

### Brecha de conocimiento
Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

### Reto
- Tema: Construye operaciones CRUD en Bases de Datos SQL y NoSQL
- Seniority: trainee-l2
- Tipo: practical
- Título: Implementación de Operaciones CRUD en Bases de Datos SQL y NoSQL
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del Entorno y Creación de la Base de Datos — objetivo: Configurar el entorno de desarrollo y crear la estructura de la base de datos. — entregable (NO resolver): Base de datos configurada y tablas creadas en MySQL y SQL Server.
- Fase 2: Implementación de Operaciones CRUD en MySQL — objetivo: Implementar las operaciones CRUD para interactuar con la base de datos MySQL. — entregable (NO resolver): APIs funcionales para operaciones CRUD en MySQL.
- Fase 3: Implementación de Operaciones CRUD en SQL Server — objetivo: Implementar las operaciones CRUD para interactuar con la base de datos SQL Server. — entregable (NO resolver): APIs funcionales para operaciones CRUD en SQL Server.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "express": "5.3.0",
    "mssql": "12.8.4",
    "mysql2": "3.26.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2",
    "typeorm": "1.1.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/domain/models/product.model.ts ===
export class Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;

    constructor(id: number, name: string, description: string, price: number, stock: number) {
        if (price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }

        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }
}

export class CreateProductDto {
    name: string;
    description: string;
    price: number;
    stock: number;

    constructor(name: string, description: string, price: number, stock: number) {
        if (price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }

        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }
}

export class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;

    constructor(data: {
        name?: string;
        description?: string;
        price?: number;
        stock?: number;
    }) {
        if (data.price !== undefined && data.price < 0) {
            throw new Error('Price cannot be negative');
        }
        if (data.stock !== undefined && data.stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        if (data.name !== undefined && (!data.name || data.name.trim().length === 0)) {
            throw new Error('Name is required');
        }

        this.name = data.name;
        this.description = data.description;
        this.price = data.price;
        this.stock = data.stock;
    }
}

// === ARCHIVO: api/src/application/services/product.service.ts ===
import { Inject, Injectable } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';

// Extrae un mensaje legible de un error desconocido sin asumir su forma.
function describeError(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

// Servicio base de producto: orquesta las operaciones CRUD delegando la persistencia
// en el repositorio inyectado. Las validaciones de entrada viven aquí, no en el controlador.
@Injectable()
export abstract class ProductService {
    protected constructor(
        @Inject('ProductRepository') protected readonly productRepository: ProductRepository,
    ) {}

    async createProduct(productData: CreateProductDto): Promise<Product> {
        const product = new Product(
            0,
            productData.name,
            productData.description,
            productData.price,
            productData.stock
        );

        try {
            return await this.productRepository.create(product);
        } catch (error: unknown) {
            throw new Error(`Failed to create product: ${describeError(error)}`);
        }
    }

    async getProduct(id: number): Promise<Product> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const product = await this.productRepository.findById(id);
            if (!product) {
                throw new Error('Product not found');
            }
            return product;
        } catch (error: unknown) {
            throw new Error(`Failed to retrieve product: ${describeError(error)}`);
        }
    }

    async updateProduct(id: number, updateData: UpdateProductDto): Promise<Product> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const existingProduct = await this.productRepository.findById(id);
            if (!existingProduct) {
                throw new Error('Product not found');
            }

            const updatedProduct = new Product(
                existingProduct.id,
                updateData.name !== undefined ? updateData.name : existingProduct.name,
                updateData.description !== undefined ? updateData.description : existingProduct.description,
                updateData.price !== undefined ? updateData.price : existingProduct.price,
                updateData.stock !== undefined ? updateData.stock : existingProduct.stock
            );

            return await this.productRepository.update(updatedProduct);
        } catch (error: unknown) {
            throw new Error(`Failed to update product: ${describeError(error)}`);
        }
    }

    async deleteProduct(id: number): Promise<void> {
        if (id <= 0) {
            throw new Error('Invalid product ID');
        }

        try {
            const existingProduct = await this.productRepository.findById(id);
            if (!existingProduct) {
                throw new Error('Product not found');
            }

            await this.productRepository.delete(id);
        } catch (error: unknown) {
            throw new Error(`Failed to delete product: ${describeError(error)}`);
        }
    }
}

// === ARCHIVO: api/src/domain/repositories/product.repository.ts ===
import { Product } from '../models/product.model';

export interface ProductRepository {
    create(product: Product): Promise<Product>;
    findById(id: number): Promise<Product | null>;
    update(product: Product): Promise<Product>;
    delete(id: number): Promise<void>;
}

// === ARCHIVO: api/src/infrastructure/repositories/product-mysql.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Product } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';

/**
 * Adaptador de salida para MySQL. Implementa el puerto ProductRepository definido en el dominio.
 * La logica de orquestacion (validaciones, reglas de negocio) vive en los servicios de aplicacion;
 * este adaptador solo traduce operaciones de dominio a SQL parametrizado.
 */
@Injectable()
export class ProductMySQLRepository implements ProductRepository {
    constructor(private readonly dataSource: DataSource) {}

    async create(product: Product): Promise<Product> {
      throw new Error('TODO(reto): create');
    }

    async findById(id: number): Promise<Product | null> {
      throw new Error('TODO(reto): findById');
    }

    async update(product: Product): Promise<Product> {
      throw new Error('TODO(reto): update');
    }

    async delete(id: number): Promise<void> {
        const query = `DELETE FROM products WHERE id = ?`;
        await this.dataSource.query(query, [id]);
    }
}

// === ARCHIVO: api/src/application/services/product-mysql.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Product } from '../../domain/models/product.model';
import { CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductMySQLRepository } from '../../infrastructure/repositories/product-mysql.repository';

@Injectable()
export class ProductMySQLService {
  constructor(private readonly productRepository: ProductMySQLRepository) {}

  async create(productData: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: number): Promise<Product> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, updateData: UpdateProductDto): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: api/src/infrastructure/controllers/product-mysql.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Controller, Post, Get, Put, Delete, Body, Param, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ProductMySQLService } from '../../application/services/product-mysql.service';
import { CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';

@Controller('api/mysql/products')
export class ProductMySQLController {
  constructor(private readonly productService: ProductMySQLService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Post');
  }

  @Get(':id')
  async findById(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Get');
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @Res() res: Response
  ): Promise<void> {
    throw new Error('TODO(reto): Put');
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Delete');
  }
}

// === ARCHIVO: api/src/application/services/product-sqlserver.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';

@Injectable()
export class ProductSQLServerService {
  constructor(@Inject('ProductRepository') private readonly productRepository: ProductRepository) {}

  async create(productData: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: number): Promise<Product> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, updateData: UpdateProductDto): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: api/src/infrastructure/controllers/product-sqlserver.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Controller, Post, Get, Put, Delete, Body, Param, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ProductSQLServerService } from '../../application/services/product-sqlserver.service';
import { CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';

@Controller('api/sqlserver/products')
export class ProductSQLServerController {
  constructor(private readonly productService: ProductSQLServerService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Post');
  }

  @Get(':id')
  async findById(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Get');
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @Res() res: Response
  ): Promise<void> {
    throw new Error('TODO(reto): Put');
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Res() res: Response): Promise<void> {
    throw new Error('TODO(reto): Delete');
  }
}

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { ProductMySQLService } from '../application/services/product-mysql.service';
import { ProductMySQLController } from '../infrastructure/controllers/product-mysql.controller';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';

describe('Fase 2: Pruebas de Aceptación - Operaciones CRUD en MySQL', () => {
  let productService: ProductMySQLService;
  let productController: ProductMySQLController;
  let mockRepository: any;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    productService = new ProductMySQLService(mockRepository);
    productController = new ProductMySQLController(productService);
  });

  describe('Pieza p3: ProductMySQLService', () => {
    describe('Caso de aceptación 1: Crear producto en MySQL', () => {
      it('dado Un producto válido, cuando Se invoca ProductMySQLService.create, entonces El producto se almacena en MySQL y se devuelve con su ID', async () => {
        const createDto = new CreateProductDto('Test Product', 'Description', 100, 10);
        const savedProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockRepository.create.mockResolvedValue(savedProduct);

        const result = await productService.create(createDto);

        expect(mockRepository.create).toHaveBeenCalledTimes(1);
        expect(result.id).toBe(1);
        expect(result.name).toBe('Test Product');
        expect(result.price).toBe(100);
        expect(result.stock).toBe(10);
      });
    });

    describe('Caso de aceptación 2: Obtener producto por ID en MySQL', () => {
      it('dado Un producto almacenado en MySQL, cuando Se invoca ProductMySQLService.findById, entonces Se devuelve el producto correspondiente', async () => {
        const existingProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockRepository.findById.mockResolvedValue(existingProduct);

        const result = await productService.findById(1);

        expect(mockRepository.findById).toHaveBeenCalledWith(1);
        expect(result.id).toBe(1);
        expect(result.name).toBe('Test Product');
      });

      it('dado Un producto que no existe, cuando Se invoca ProductMySQLService.findById, entonces Lanza error', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(productService.findById(999)).rejects.toThrow('Product with id 999 not found');
      });
    });
  });

  describe('Pieza p4: ProductMySQLController', () => {
    describe('Caso de aceptación 1: Endpoint POST /products crea un producto en MySQL', () => {
      it('dado Una solicitud HTTP POST con un producto válido, cuando Se invoca el endpoint POST /products, entonces El producto se crea en MySQL y se devuelve con código 201', async () => {
        const createDto = new CreateProductDto('Test Product', 'Description', 100, 10);
        const savedProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        jest.spyOn(productService, 'create').mockResolvedValue(savedProduct);

        const mockRes: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };

        await productController.create(createDto, mockRes);

        expect(productService.create).toHaveBeenCalledWith(createDto);
        expect(mockRes.status).toHaveBeenCalledWith(201);
        expect(mockRes.json).toHaveBeenCalledWith(savedProduct);
      });
    });

    describe('Caso de aceptación 2: Endpoint GET /products/:id devuelve un producto de MySQL', () => {
      it('dado Un producto almacenado en MySQL, cuando Se invoca el endpoint GET /products/:id, entonces Se devuelve el producto correspondiente con código 200', async () => {
        const existingProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        jest.spyOn(productService, 'findById').mockResolvedValue(existingProduct);

        const mockRes: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };

        await productController.findById('1', mockRes);

        expect(productService.findById).toHaveBeenCalledWith(1);
        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith(existingProduct);
      });

      it('dado Un ID inválido, cuando Se invoca el endpoint GET /products/:id, entonces Devuelve código 400', async () => {
        const mockRes: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };

        await productController.findById('invalid', mockRes);

        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({ message: 'Invalid ID format' });
      });
    });
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { ProductSQLServerService } from '../application/services/product-sqlserver.service';
import { ProductSQLServerController } from '../infrastructure/controllers/product-sqlserver.controller';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';

describe('Fase f3: Pruebas de aceptación para SQL Server', () => {
  describe('Pieza p5: ProductSQLServerService', () => {
    let productService: ProductSQLServerService;
    let mockRepository: any;

    beforeEach(() => {
      mockRepository = {
        create: jest.fn(),
        findById: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      };
      productService = new ProductSQLServerService(mockRepository);
    });

    describe('Caso 1: Crear producto en SQL Server', () => {
      it('dado un producto válido, cuando se invoca ProductSQLServerService.create, entonces el producto se almacena en SQL Server y se devuelve con su ID', async () => {
        const createDto = new CreateProductDto('Test Product', 'Description', 100, 10);
        const expectedProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockRepository.create.mockResolvedValue(expectedProduct);

        const result = await productService.create(createDto);

        expect(mockRepository.create).toHaveBeenCalledTimes(1);
        expect(mockRepository.create).toHaveBeenCalledWith(expect.any(Product));
        expect(result.id).toBe(1);
        expect(result.name).toBe('Test Product');
      });
    });

    describe('Caso 2: Obtener producto por ID en SQL Server', () => {
      it('dado un producto almacenado en SQL Server, cuando se invoca ProductSQLServerService.findById, entonces se devuelve el producto correspondiente', async () => {
        const expectedProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockRepository.findById.mockResolvedValue(expectedProduct);

        const result = await productService.findById(1);

        expect(mockRepository.findById).toHaveBeenCalledTimes(1);
        expect(mockRepository.findById).toHaveBeenCalledWith(1);
        expect(result.id).toBe(1);
        expect(result.name).toBe('Test Product');
      });

      it('dado un producto que no existe, cuando se invoca ProductSQLServerService.findById, entonces lanza error', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(productService.findById(999)).rejects.toThrow('Product with id 999 not found');
      });
    });

    describe('Caso 3: Actualizar producto en SQL Server', () => {
      it('dado un producto existente y datos de actualización válidos, cuando se invoca ProductSQLServerService.update, entonces el producto se actualiza y devuelve', async () => {
        const existingProduct = new Product(1, 'Old Name', 'Old Description', 50, 5);
        const updateData = new UpdateProductDto({ name: 'New Name', price: 75 });
        const updatedProduct = new Product(1, 'New Name', 'Old Description', 75, 5);
        
        mockRepository.findById.mockResolvedValue(existingProduct);
        mockRepository.update.mockResolvedValue(updatedProduct);

        const result = await productService.update(1, updateData);

        expect(mockRepository.findById).toHaveBeenCalledWith(1);
        expect(mockRepository.update).toHaveBeenCalledWith(expect.any(Product));
        expect(result.name).toBe('New Name');
        expect(result.price).toBe(75);
      });

      it('dado un producto que no existe, cuando se invoca ProductSQLServerService.update, entonces lanza error', async () => {
        const updateData = new UpdateProductDto({ name: 'New Name' });
        mockRepository.findById.mockResolvedValue(null);

        await expect(productService.update(999, updateData)).rejects.toThrow('Product with id 999 not found');
      });
    });

    describe('Caso 4: Eliminar producto en SQL Server', () => {
      it('dado un producto existente, cuando se invoca ProductSQLServerService.delete, entonces el producto se elimina', async () => {
        const existingProduct = new Product(1, 'Test', 'Desc', 100, 10);
        mockRepository.findById.mockResolvedValue(existingProduct);
        mockRepository.delete.mockResolvedValue(undefined);

        await productService.delete(1);

        expect(mockRepository.findById).toHaveBeenCalledWith(1);
        expect(mockRepository.delete).toHaveBeenCalledWith(1);
      });

      it('dado un producto que no existe, cuando se invoca ProductSQLServerService.delete, entonces lanza error', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(productService.delete(999)).rejects.toThrow('Product with id 999 not found');
      });
    });
  });

  describe('Pieza p6: ProductSQLServerController', () => {
    let productController: ProductSQLServerController;
    let mockService: any;

    beforeEach(() => {
      mockService = {
        create: jest.fn(),
        findById: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      };
      productController = new ProductSQLServerController(mockService);
    });

    describe('Caso 1: Endpoint POST /sqlserver/products crea un producto en SQL Server', () => {
      it('dado una solicitud HTTP POST con un producto válido, cuando se invoca el endpoint POST /sqlserver/products, entonces el producto se crea en SQL Server y se devuelve con código 201', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        const createDto = new CreateProductDto('Test Product', 'Description', 100, 10);
        const createdProduct = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockService.create.mockResolvedValue(createdProduct);

        await productController.create(createDto, mockResponse);

        expect(mockService.create).toHaveBeenCalledWith(createDto);
        expect(mockResponse.status).toHaveBeenCalledWith(201);
        expect(mockResponse.json).toHaveBeenCalledWith(createdProduct);
      });

      it('dado una solicitud HTTP POST con datos inválidos, cuando se invoca el endpoint, entonces devuelve código 400', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        const invalidDto = new CreateProductDto('', 'Description', 100, 10);
        
        mockService.create.mockRejectedValue(new Error('Name is required'));

        await productController.create(invalidDto, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({ message: 'Name is required' });
      });
    });

    describe('Caso 2: Endpoint GET /sqlserver/products/:id devuelve un producto de SQL Server', () => {
      it('dado un producto almacenado en SQL Server, cuando se invoca el endpoint GET /sqlserver/products/:id, entonces se devuelve el producto correspondiente con código 200', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        const product = new Product(1, 'Test Product', 'Description', 100, 10);
        
        mockService.findById.mockResolvedValue(product);

        await productController.findById('1', mockResponse);

        expect(mockService.findById).toHaveBeenCalledWith(1);
        expect(mockResponse.status).toHaveBeenCalledWith(200);
        expect(mockResponse.json).toHaveBeenCalledWith(product);
      });

      it('dado un ID inválido (no numérico), cuando se invoca el endpoint, entonces devuelve código 400', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };

        await productController.findById('abc', mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({ message: 'Invalid ID format' });
      });

      it('dado un producto que no existe, cuando se invoca el endpoint, entonces devuelve código 404', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        
        mockService.findById.mockRejectedValue(new Error('Product with id 999 not found'));

        await productController.findById('999', mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(404);
        expect(mockResponse.json).toHaveBeenCalledWith({ message: 'Product with id 999 not found' });
      });
    });

    describe('Caso 3: Endpoint PUT /sqlserver/products/:id actualiza un producto', () => {
      it('dado una solicitud válida, cuando se invoca el endpoint PUT, entonces devuelve el producto actualizado con código 200', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        const updateDto = new UpdateProductDto({ name: 'Updated Name' });
        const updatedProduct = new Product(1, 'Updated Name', 'Description', 100, 10);
        
        mockService.update.mockResolvedValue(updatedProduct);

        await productController.update('1', updateDto, mockResponse);

        expect(mockService.update).toHaveBeenCalledWith(1, updateDto);
        expect(mockResponse.status).toHaveBeenCalledWith(200);
        expect(mockResponse.json).toHaveBeenCalledWith(updatedProduct);
      });
    });

    describe('Caso 4: Endpoint DELETE /sqlserver/products/:id elimina un producto', () => {
      it('dado un producto existente, cuando se invoca el endpoint DELETE, entonces devuelve código 204', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          send: jest.fn(),
        };
        
        mockService.delete.mockResolvedValue(undefined);

        await productController.delete('1', mockResponse);

        expect(mockService.delete).toHaveBeenCalledWith(1);
        expect(mockResponse.status).toHaveBeenCalledWith(204);
        expect(mockResponse.send).toHaveBeenCalled();
      });

      it('dado un producto que no existe, cuando se invoca el endpoint, entonces devuelve código 404', async () => {
        const mockResponse: any = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn(),
        };
        
        mockService.delete.mockRejectedValue(new Error('Product with id 999 not found'));

        await productController.delete('999', mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(404);
        expect(mockResponse.json).toHaveBeenCalledWith({ message: 'Product with id 999 not found' });
      });
    });
  });
});

// === ARCHIVO: api/src/infrastructure/repositories/product-sqlserver.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { Product } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { MSSQLClient } from '../database/mssql/mssql-client';

/**
 * Adaptador de salida para SQL Server. Implementa el puerto ProductRepository del dominio
 * usando el cliente MSSQL del proyecto. Las consultas van parametrizadas con @nombre.
 */
@Injectable()
export class ProductSQLServerRepository implements ProductRepository {
    constructor(private readonly mssqlClient: MSSQLClient) {}

    async create(product: Product): Promise<Product> {
      throw new Error('TODO(reto): create');
    }

    async findById(id: number): Promise<Product | null> {
      throw new Error('TODO(reto): findById');
    }

    async update(product: Product): Promise<Product> {
      throw new Error('TODO(reto): update');
    }

    async delete(id: number): Promise<void> {
        const query = 'DELETE FROM products WHERE id = @id';
        await this.mssqlClient.executeQuery(query, { id });
    }
}

// === ARCHIVO: api/src/infrastructure/database/mssql/mssql-client.ts ===
import mssql from 'mssql';

// Contratos estructurales mínimos que usa este cliente. Se declaran aquí para no depender
// de los nombres de tipo internos del paquete mssql, que cambian entre versiones.
export interface MSSQLQueryResult<T = unknown> {
    recordset: T[];
    rowsAffected: number[];
}

export interface MSSQLRequestLike {
    input(name: string, value: unknown): MSSQLRequestLike;
    query<T = unknown>(command: string): Promise<MSSQLQueryResult<T>>;
}

export interface MSSQLPoolLike {
    readonly connected: boolean;
    on(event: 'error', listener: (err: Error) => void): unknown;
    request(): MSSQLRequestLike;
    close(): Promise<void>;
}

export interface MSSQLConnectionConfig {
    server: string;
    database: string;
    user: string;
    password: string;
    port: number;
    options: {
        encrypt: boolean;
        trustServerCertificate: boolean;
    };
    pool: {
        max: number;
        min: number;
        idleTimeoutMillis: number;
    };
}

export class MSSQLClient {
    private pool: MSSQLPoolLike | null = null;
    private readonly config: MSSQLConnectionConfig;

    constructor() {
        // Las credenciales se leen del entorno del servidor; nunca se escriben en el código.
        this.config = {
            server: process.env.MSSQL_HOST || 'localhost',
            database: process.env.MSSQL_DATABASE || 'products_db',
            user: process.env.MSSQL_USER || 'sa',
            password: process.env.MSSQL_PASSWORD || 'YourPassword123!',
            port: parseInt(process.env.MSSQL_PORT || '1433', 10),
            options: {
                encrypt: false,
                trustServerCertificate: true
            },
            pool: {
                max: 10,
                min: 0,
                idleTimeoutMillis: 30000
            }
        };
    }

    async connect(): Promise<void> {
        if (this.pool) {
            return;
        }

        try {
            // El pool real de mssql se expone a través del contrato MSSQLPoolLike.
            const connectedPool = await mssql.connect(this.config);
            this.pool = connectedPool as unknown as MSSQLPoolLike;

            this.pool.on('error', (err: Error) => {
                console.error('MSSQL Pool Error:', err);
            });

            console.log('Connected to MSSQL database');
        } catch (error: unknown) {
            console.error('Failed to connect to MSSQL:', error);
            throw error;
        }
    }

    async executeQuery<T = unknown>(query: string, params: Record<string, unknown> = {}): Promise<MSSQLQueryResult<T>> {
        if (!this.pool) {
            await this.connect();
        }

        const pool = this.pool;
        if (!pool) {
            throw new Error('MSSQL pool is not available');
        }

        let request: MSSQLRequestLike = pool.request();

        for (const [key, value] of Object.entries(params)) {
            request = request.input(key, value);
        }

        return await request.query<T>(query);
    }

    async close(): Promise<void> {
        if (this.pool) {
            await this.pool.close();
            this.pool = null;
            console.log('MSSQL connection closed');
        }
    }

    getPool(): MSSQLPoolLike | null {
        return this.pool;
    }

    isConnected(): boolean {
        return this.pool !== null && this.pool.connected;
    }
}

// === ARCHIVO: api/src/infrastructure/database/mysql/mysql-client.ts ===
import mysql, { Pool, PoolConnection, RowDataPacket, ResultSetHeader } from 'mysql2/promise';

export interface MySQLConnectionConfig {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
    waitForConnections: boolean;
    connectionLimit: number;
    queueLimit: number;
    enableKeepAlive: boolean;
    keepAliveInitialDelay: number;
}

export class MySQLClient {
    private pool: Pool | null = null;
    private readonly config: MySQLConnectionConfig;

    constructor() {
        this.config = {
            host: process.env.MYSQL_HOST || 'localhost',
            port: parseInt(process.env.MYSQL_PORT || '3306', 10),
            user: process.env.MYSQL_USER || 'root',
            password: process.env.MYSQL_PASSWORD || 'rootpassword',
            database: process.env.MYSQL_DATABASE || 'products_db',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            enableKeepAlive: true,
            keepAliveInitialDelay: 0
        };
    }

    async connect(): Promise<void> {
        if (this.pool) {
            return;
        }

        try {
            this.pool = mysql.createPool(this.config);

            const connection: PoolConnection = await this.pool.getConnection();
            console.log('Connected to MySQL database');
            connection.release();
        } catch (error) {
            console.error('Failed to connect to MySQL:', error);
            throw error;
        }
    }

    async executeQuery<T extends RowDataPacket[]>(
        query: string, 
        params?: any[]
    ): Promise<T> {
        if (!this.pool) {
            await this.connect();
        }

        const [rows] = await this.pool!.execute<T>(query, params);
        return rows;
    }

    async executeInsert(
        query: string, 
        params?: any[]
    ): Promise<ResultSetHeader> {
        if (!this.pool) {
            await this.connect();
        }

        const [result] = await this.pool!.execute<ResultSetHeader>(query, params);
        return result;
    }

    async close(): Promise<void> {
        if (this.pool) {
            await this.pool.end();
            this.pool = null;
            console.log('MySQL connection pool closed');
        }
    }

    getPool(): Pool | null {
        return this.pool;
    }

    isConnected(): boolean {
        return this.pool !== null;
    }

    async query<T extends RowDataPacket[]>(
        query: string, 
        params?: any[]
    ): Promise<T> {
        return this.executeQuery<T>(query, params);
    }

    async getConnection(): Promise<PoolConnection> {
        if (!this.pool) {
            await this.connect();
        }
        return this.pool!.getConnection();
    }
}

// === ARCHIVO: api/src/infrastructure/controllers/product.controller.ts ===
import { Response } from 'express';

/**
 * Base abstracta compartida por los controladores de producto. Solo aporta utilidades transversales:
 * parseo del identificador de ruta y mapeo de errores de dominio a codigos HTTP.
 * Las rutas y los verbos viven en los controladores concretos de cada motor.
 */
export abstract class ProductController {
    protected parseId(rawId: string): number | null {
        const productId = Number.parseInt(rawId, 10);
        return Number.isNaN(productId) ? null : productId;
    }

    protected sendInvalidId(res: Response): void {
        res.status(400).json({ message: 'Invalid ID format' });
    }

    protected sendNotFound(res: Response, message: string = 'Product not found'): void {
        res.status(404).json({ message });
    }

    protected handleError(res: Response, error: unknown): void {
        if (error instanceof Error) {
            if (error.message.includes('not found')) {
                res.status(404).json({ message: error.message });
                return;
            }
            if (error.message.includes('required') || error.message.includes('negative')) {
                res.status(400).json({ message: error.message });
                return;
            }
        }
        res.status(500).json({ message: 'Internal server error' });
    }
}

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api');
  
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}

bootstrap();

// === ARCHIVO: api/src/app.module.ts ===
import { Module } from '@nestjs/common';
import { ProductMySQLController } from './infrastructure/controllers/product-mysql.controller';
import { ProductSQLServerController } from './infrastructure/controllers/product-sqlserver.controller';
import { ProductMySQLService } from './application/services/product-mysql.service';
import { ProductSQLServerService } from './application/services/product-sqlserver.service';
import { ProductMySQLRepository } from './infrastructure/repositories/product-mysql.repository';

@Module({
  imports: [],
  controllers: [
    ProductMySQLController,
    ProductSQLServerController,
  ],
  providers: [ProductMySQLService, ProductSQLServerService, ProductMySQLRepository],
})
export class AppModule {}

// === ARCHIVO: api/src/types/mssql.d.ts ===
declare module 'mssql';


// === ARCHIVO: client/src/main.tsx ===
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Punto de entrada de la aplicación React.
// Monta el árbol de componentes en el nodo #root definido en index.html.
// El BrowserRouter provee el contexto de enrutado; App define las vistas.

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento #root en index.html');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build"
  },
  "dependencies": {
    "axios": "1.21.1",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "react-router-dom": "7.18.7"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/models/product.model.ts ===
/**
 * Modelo de datos para Product en el frontend.
 * Representa la estructura de un producto en la aplicación.
 */
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}

// === ARCHIVO: client/src/features/products/ProductMySQLView.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Product, CreateProductDto, UpdateProductDto } from '../../models/product.model';

const API_BASE = 'http://localhost:3000/api/mysql/products';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  stock: string;
}

const initialFormData: ProductFormData = {
  name: '',
  description: '',
  price: '',
  stock: '',
};

export function ProductMySQLView(): JSX.Element {
  throw new Error('TODO(reto): ProductMySQLView');
}

// === ARCHIVO: client/src/services/product.service.ts ===
import axios from 'axios';
import type { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

const API_BASE_URL = 'http://localhost:3000';

const mysqlClient = axios.create({
  baseURL: `${API_BASE_URL}/api/mysql`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const sqlServerClient = axios.create({
  baseURL: `${API_BASE_URL}/api/sqlserver`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  createProductMySQL: async (data: CreateProductDto): Promise<Product> => {
    const response = await mysqlClient.post<Product>('/products', data);
    return response.data;
  },

  getProductMySQL: async (id: number): Promise<Product> => {
    const response = await mysqlClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  updateProductMySQL: async (id: number, data: UpdateProductDto): Promise<Product> => {
    const response = await mysqlClient.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  deleteProductMySQL: async (id: number): Promise<void> => {
    await mysqlClient.delete(`/products/${id}`);
  },

  createProductSQLServer: async (data: CreateProductDto): Promise<Product> => {
    const response = await sqlServerClient.post<Product>('/products', data);
    return response.data;
  },

  getProductSQLServer: async (id: number): Promise<Product> => {
    const response = await sqlServerClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  updateProductSQLServer: async (id: number, data: UpdateProductDto): Promise<Product> => {
    const response = await sqlServerClient.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  deleteProductSQLServer: async (id: number): Promise<void> => {
    await sqlServerClient.delete(`/products/${id}`);
  },
};

// === ARCHIVO: client/src/App.tsx ===
import { Link, Route, Routes } from 'react-router-dom';
import { ProductMySQLView } from './features/products/ProductMySQLView';

// Componente raíz de la aplicación.
// Define el árbol de rutas: la vista de productos sobre MySQL es la pantalla principal.
// Las vistas de presentación viven en src/features; el acceso a datos pasa por src/services.

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Gestión de productos</h1>
        <nav aria-label="Navegación principal">
          <ul>
            <li>
              <Link to="/mysql/products">Productos MySQL</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ProductMySQLView />} />
          <Route path="/mysql/products" element={<ProductMySQLView />} />
          <Route
            path="*"
            element={
              <section>
                <h2>Página no encontrada</h2>
                <p>La ruta solicitada no existe en la aplicación.</p>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  mysql:
    image: "mysql:8.4.2"
    ports:
      - "127.0.0.1:3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: "local-dev-only"
      MYSQL_DATABASE: "app"
      MYSQL_USER: "app"
      MYSQL_PASSWORD: "local-dev-only"
    volumes:
      - "./infra-local/mysql/init.sql:/docker-entrypoint-initdb.d/init.sql:ro"
    healthcheck:
      test: ["CMD-SHELL","mysqladmin ping -h 127.0.0.1 -uroot -plocal-dev-only --silent"]
      interval: 10s
      timeout: 5s
      retries: 12
      start_period: 30s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| MySQL | `mysql:8.4.2` | 3306 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/mysql/init.sql ===
-- DDL de ejemplo; se ejecuta al crear el volumen de MySQL. Ajustalo a tu modelo.
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

```
