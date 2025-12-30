import { PrismaClient } from '@prisma/client';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sql: any = require('mssql');

export interface ConnectionConfig {
  connectionId: string;
  connectionString: string;
}

export class SQLServerConnection {
  private connections: Map<string, PrismaClient> = new Map();
  private sqlConnections: Map<string, any> = new Map();
  private connectionConfigs: Map<string, ConnectionConfig> = new Map();

  /**
   * Connect to a SQL Server database using Prisma connection string
   */
  async connect(connectionId: string, connectionString: string): Promise<void> {
    try {
      // Validate connection string format
      if (!connectionString.startsWith('sqlserver://')) {
        throw new Error('Invalid connection string format. Must start with sqlserver://');
      }

      // Create Prisma client with the connection string (for future use)
      // Note: We primarily use mssql for raw queries, but Prisma client is available if needed
      // In Prisma 7+, connection string is passed via datasourceUrl in constructor
      const prisma = new PrismaClient({
        datasourceUrl: connectionString,
      });

      // Test the connection
      await prisma.$connect();

      // Store the connection
      this.connections.set(connectionId, prisma);
      this.connectionConfigs.set(connectionId, {
        connectionId,
        connectionString,
      });

      // Also create a native SQL connection for raw queries
      const sqlConfig = this.parseConnectionString(connectionString);
      const pool = new sql.ConnectionPool(sqlConfig);
      await pool.connect();
      this.sqlConnections.set(connectionId, pool);
    } catch (error) {
      throw new Error(`Failed to connect to database: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Parse Prisma connection string to mssql config
   */
  private parseConnectionString(connectionString: string): any {
    // Remove sqlserver:// prefix
    const url = connectionString.replace('sqlserver://', '');
    
    // Parse connection string: server:port;database=dbname;user=username;password=password;encrypt=true
    const parts = url.split(';');
    const config: any = {
      server: '',
      database: '',
      user: '',
      password: '',
      options: {
        encrypt: true,
        trustServerCertificate: false,
      },
    };

    // Parse server:port
    const serverPart = parts[0];
    if (serverPart.includes(':')) {
      const [server, port] = serverPart.split(':');
      config.server = server;
      config.port = parseInt(port, 10);
    } else {
      config.server = serverPart;
    }

    // Parse other parameters
    for (let i = 1; i < parts.length; i++) {
      const [key, value] = parts[i].split('=');
      if (key && value) {
        switch (key.toLowerCase()) {
          case 'database':
            config.database = value;
            break;
          case 'user':
          case 'username':
            config.user = value;
            break;
          case 'password':
            config.password = value;
            break;
          case 'encrypt':
            config.options.encrypt = value.toLowerCase() === 'true';
            break;
          case 'trustservercertificate':
            config.options.trustServerCertificate = value.toLowerCase() === 'true';
            break;
        }
      }
    }

    return config;
  }

  /**
   * Execute a SQL query safely
   */
  async executeQuery(connectionId: string, query: string, parameters?: any[]): Promise<any> {
    const connection = this.sqlConnections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection ${connectionId} not found. Please connect first.`);
    }

    try {
      // Basic SQL injection prevention - only allow SELECT, INSERT, UPDATE, DELETE statements
      const trimmedQuery = query.trim().toUpperCase();
      const allowedStatements = ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'EXEC', 'EXECUTE'];
      const isAllowed = allowedStatements.some(stmt => trimmedQuery.startsWith(stmt));
      
      if (!isAllowed) {
        throw new Error('Only SELECT, INSERT, UPDATE, DELETE, and EXEC statements are allowed');
      }

      const request = connection.request();
      
      // Add parameters if provided
      if (parameters && parameters.length > 0) {
        parameters.forEach((param, index) => {
          request.input(`param${index}`, param);
        });
      }

      const result = await request.query(query);
      return result.recordset;
    } catch (error) {
      throw new Error(`Query execution failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * List all tables in the database
   */
  async listTables(connectionId: string, schema?: string): Promise<any[]> {
    const query = schema
      ? `SELECT TABLE_SCHEMA, TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = '${schema}' AND TABLE_TYPE = 'BASE TABLE'`
      : `SELECT TABLE_SCHEMA, TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'`;
    
    return this.executeQuery(connectionId, query);
  }

  /**
   * Get table structure and metadata
   */
  async getTableStructure(connectionId: string, tableName: string, schema?: string): Promise<any[]> {
    const fullTableName = schema ? `${schema}.${tableName}` : tableName;
    const query = `
      SELECT 
        COLUMN_NAME,
        DATA_TYPE,
        CHARACTER_MAXIMUM_LENGTH,
        IS_NULLABLE,
        COLUMN_DEFAULT
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_NAME = '${tableName}'
      ${schema ? `AND TABLE_SCHEMA = '${schema}'` : ''}
      ORDER BY ORDINAL_POSITION
    `;
    
    return this.executeQuery(connectionId, query);
  }

  /**
   * List all schemas
   */
  async listSchemas(connectionId: string): Promise<any[]> {
    const query = `SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA`;
    return this.executeQuery(connectionId, query);
  }

  /**
   * Check if connection exists
   */
  hasConnection(connectionId: string): boolean {
    return this.connections.has(connectionId);
  }

  /**
   * Get all connection IDs
   */
  getConnectionIds(): string[] {
    return Array.from(this.connections.keys());
  }

  /**
   * Disconnect from a database
   */
  async disconnect(connectionId: string): Promise<void> {
    const prisma = this.connections.get(connectionId);
    const sqlPool = this.sqlConnections.get(connectionId);

    if (prisma) {
      await prisma.$disconnect();
      this.connections.delete(connectionId);
    }

    if (sqlPool) {
      await sqlPool.close();
      this.sqlConnections.delete(connectionId);
    }

    this.connectionConfigs.delete(connectionId);
  }

  /**
   * Disconnect from all databases
   */
  async disconnectAll(): Promise<void> {
    const connectionIds = Array.from(this.connections.keys());
    await Promise.all(connectionIds.map(id => this.disconnect(id)));
  }
}

