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