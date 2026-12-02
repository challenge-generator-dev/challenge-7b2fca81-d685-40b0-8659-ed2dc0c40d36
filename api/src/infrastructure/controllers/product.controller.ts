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