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