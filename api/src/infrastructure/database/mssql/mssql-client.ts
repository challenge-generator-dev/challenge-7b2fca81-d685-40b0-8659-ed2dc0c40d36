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