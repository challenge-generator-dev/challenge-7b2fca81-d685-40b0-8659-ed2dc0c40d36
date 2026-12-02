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