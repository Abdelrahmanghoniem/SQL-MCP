// Type declarations for mssql module
// If @types/mssql is installed, this file can be removed

declare module 'mssql' {
  export interface config {
    server: string;
    port?: number;
    database: string;
    user: string;
    password: string;
    options: {
      encrypt: boolean;
      trustServerCertificate: boolean;
      [key: string]: any;
    };
    [key: string]: any;
  }

  export class ConnectionPool {
    constructor(config: config);
    connect(): Promise<void>;
    close(): Promise<void>;
    request(): Request;
  }

  export class Request {
    input(name: string, value: any): Request;
    query(query: string): Promise<{ recordset: any[] }>;
  }

  // Default export
  const mssql: {
    ConnectionPool: typeof ConnectionPool;
    config: typeof config;
  };
  export default mssql;
}

