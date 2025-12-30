import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { SQLServerConnection } from '../database/connection.js';
import { ReportGenerator } from '../reporting/reportGenerator.js';
import { ChartGenerator } from '../charts/chartGenerator.js';

export class MCPSQLServer {
  private server: Server;
  private connectionManager: SQLServerConnection;
  private reportGenerator: ReportGenerator;
  private chartGenerator: ChartGenerator;

  constructor() {
    this.server = new Server(
      {
        name: 'mcp-sql-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
          resources: {},
        },
      }
    );

    this.connectionManager = new SQLServerConnection();
    this.chartGenerator = new ChartGenerator();
    this.reportGenerator = new ReportGenerator(
      this.connectionManager,
      this.chartGenerator
    );

    this.setupHandlers();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'connect_database',
          description: 'Connect to a SQL Server database using a Prisma connection string',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Unique identifier for this connection',
              },
              connectionString: {
                type: 'string',
                description: 'Prisma connection string (format: sqlserver://server:port;database=dbname;user=username;password=password;encrypt=true)',
              },
            },
            required: ['connectionId', 'connectionString'],
          },
        },
        {
          name: 'execute_query',
          description: 'Execute a SQL query on a connected database',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              query: {
                type: 'string',
                description: 'SQL query to execute (SELECT, INSERT, UPDATE, DELETE, EXEC)',
              },
              parameters: {
                type: 'array',
                description: 'Optional query parameters',
                items: { type: 'string' },
              },
            },
            required: ['connectionId', 'query'],
          },
        },
        {
          name: 'list_tables',
          description: 'List all tables in the connected database',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              schema: {
                type: 'string',
                description: 'Optional schema name to filter tables',
              },
            },
            required: ['connectionId'],
          },
        },
        {
          name: 'get_table_structure',
          description: 'Get the structure and metadata of a table',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              tableName: {
                type: 'string',
                description: 'Name of the table',
              },
              schema: {
                type: 'string',
                description: 'Optional schema name',
              },
            },
            required: ['connectionId', 'tableName'],
          },
        },
        {
          name: 'list_schemas',
          description: 'List all schemas in the database',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
            },
            required: ['connectionId'],
          },
        },
        {
          name: 'generate_report',
          description: 'Generate a data report from a specified table',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              tableName: {
                type: 'string',
                description: 'Name of the table to generate report from',
              },
              filters: {
                type: 'object',
                description: 'Optional filters to apply (key-value pairs)',
              },
              limit: {
                type: 'number',
                description: 'Optional limit on number of rows',
              },
            },
            required: ['connectionId', 'tableName'],
          },
        },
        {
          name: 'generate_chart_report',
          description: 'Generate a report with a chart visualization',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              tableName: {
                type: 'string',
                description: 'Name of the table',
              },
              labelColumn: {
                type: 'string',
                description: 'Column to use for chart labels (x-axis)',
              },
              dataColumns: {
                type: 'array',
                description: 'Columns to use for chart data (y-axis)',
                items: { type: 'string' },
              },
              chartType: {
                type: 'string',
                enum: ['bar', 'line', 'pie', 'scatter', 'doughnut', 'area'],
                description: 'Type of chart to generate',
              },
              filters: {
                type: 'object',
                description: 'Optional filters to apply',
              },
              limit: {
                type: 'number',
                description: 'Optional limit on number of rows',
              },
            },
            required: ['connectionId', 'tableName', 'labelColumn', 'dataColumns'],
          },
        },
        {
          name: 'export_report',
          description: 'Export a report in various formats (JSON, CSV)',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier',
              },
              tableName: {
                type: 'string',
                description: 'Name of the table',
              },
              format: {
                type: 'string',
                enum: ['json', 'csv'],
                description: 'Export format',
              },
              filters: {
                type: 'object',
                description: 'Optional filters to apply',
              },
            },
            required: ['connectionId', 'tableName', 'format'],
          },
        },
        {
          name: 'disconnect_database',
          description: 'Disconnect from a database',
          inputSchema: {
            type: 'object',
            properties: {
              connectionId: {
                type: 'string',
                description: 'Connection identifier to disconnect',
              },
            },
            required: ['connectionId'],
          },
        },
        {
          name: 'list_connections',
          description: 'List all active database connections',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
      ],
    }));

    // List available resources
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => ({
      resources: [
        {
          uri: 'mcp://sql-server/tables',
          name: 'Database Tables',
          description: 'List all tables in connected databases',
          mimeType: 'application/json',
        },
        {
          uri: 'mcp://sql-server/schemas',
          name: 'Database Schemas',
          description: 'List all schemas in connected databases',
          mimeType: 'application/json',
        },
        {
          uri: 'mcp://sql-server/connections',
          name: 'Active Connections',
          description: 'List all active database connections',
          mimeType: 'application/json',
        },
      ],
    }));

    // Read resources
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const { uri } = request.params;

      if (uri === 'mcp://sql-server/connections') {
        const connections = this.connectionManager.getConnectionIds();
        return {
          contents: [
            {
              uri,
              mimeType: 'application/json',
              text: JSON.stringify({ connections }, null, 2),
            },
          ],
        };
      }

      // For tables and schemas, we need a connection ID
      // This is a simplified version - in production, you might want to handle this differently
      return {
        contents: [
          {
            uri,
            mimeType: 'application/json',
            text: JSON.stringify({ 
              message: 'Please use tools to query specific connection',
              availableConnections: this.connectionManager.getConnectionIds(),
            }, null, 2),
          },
        ],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'connect_database': {
            const { connectionId, connectionString } = args as {
              connectionId: string;
              connectionString: string;
            };
            await this.connectionManager.connect(connectionId, connectionString);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({
                    success: true,
                    message: `Connected to database with ID: ${connectionId}`,
                    connectionId,
                  }, null, 2),
                },
              ],
            };
          }

          case 'execute_query': {
            const { connectionId, query, parameters } = args as {
              connectionId: string;
              query: string;
              parameters?: any[];
            };
            const result = await this.connectionManager.executeQuery(
              connectionId,
              query,
              parameters
            );
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ result, rowCount: result.length }, null, 2),
                },
              ],
            };
          }

          case 'list_tables': {
            const { connectionId, schema } = args as {
              connectionId: string;
              schema?: string;
            };
            const tables = await this.connectionManager.listTables(connectionId, schema);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ tables, count: tables.length }, null, 2),
                },
              ],
            };
          }

          case 'get_table_structure': {
            const { connectionId, tableName, schema } = args as {
              connectionId: string;
              tableName: string;
              schema?: string;
            };
            const structure = await this.connectionManager.getTableStructure(
              connectionId,
              tableName,
              schema
            );
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ tableName, structure }, null, 2),
                },
              ],
            };
          }

          case 'list_schemas': {
            const { connectionId } = args as { connectionId: string };
            const schemas = await this.connectionManager.listSchemas(connectionId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ schemas, count: schemas.length }, null, 2),
                },
              ],
            };
          }

          case 'generate_report': {
            const { connectionId, tableName, filters, limit } = args as {
              connectionId: string;
              tableName: string;
              filters?: any;
              limit?: number;
            };
            const report = await this.reportGenerator.generateTableReport(
              connectionId,
              tableName,
              filters,
              limit
            );
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(report, null, 2),
                },
              ],
            };
          }

          case 'generate_chart_report': {
            const {
              connectionId,
              tableName,
              labelColumn,
              dataColumns,
              chartType,
              filters,
              limit,
            } = args as {
              connectionId: string;
              tableName: string;
              labelColumn: string;
              dataColumns: string[];
              chartType?: string;
              filters?: any;
              limit?: number;
            };
            const report = await this.reportGenerator.generateChartReport(
              connectionId,
              tableName,
              labelColumn,
              dataColumns,
              (chartType as any) || 'bar',
              filters,
              limit
            );
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(report, null, 2),
                },
              ],
            };
          }

          case 'export_report': {
            const { connectionId, tableName, format, filters } = args as {
              connectionId: string;
              tableName: string;
              format: string;
              filters?: any;
            };
            const report = await this.reportGenerator.generateTableReport(
              connectionId,
              tableName,
              filters
            );
            let exported: string;
            if (format === 'csv') {
              exported = this.reportGenerator.exportReportAsCSV(report);
            } else {
              exported = this.reportGenerator.exportReportAsJSON(report);
            }
            return {
              content: [
                {
                  type: 'text',
                  text: exported,
                },
              ],
            };
          }

          case 'disconnect_database': {
            const { connectionId } = args as { connectionId: string };
            await this.connectionManager.disconnect(connectionId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({
                    success: true,
                    message: `Disconnected from database: ${connectionId}`,
                  }, null, 2),
                },
              ],
            };
          }

          case 'list_connections': {
            const connections = this.connectionManager.getConnectionIds();
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ connections, count: connections.length }, null, 2),
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                error: true,
                message: error instanceof Error ? error.message : String(error),
              }, null, 2),
            },
          ],
          isError: true,
        };
      }
    });
  }

  /**
   * Auto-connect to databases defined in environment variables
   * Looks for variables matching pattern: DATABASE_URL_<connectionId>
   * Example: DATABASE_URL_db1, DATABASE_URL_production, etc.
   */
  async autoConnectFromEnv(): Promise<void> {
    const env = process.env;
    const connections: Array<{ connectionId: string; connectionString: string }> = [];

    // Find all environment variables that start with DATABASE_URL_
    for (const [key, value] of Object.entries(env)) {
      if (key.startsWith('DATABASE_URL_') && value) {
        // Extract connectionId from key (e.g., DATABASE_URL_db1 -> db1)
        const connectionId = key.replace('DATABASE_URL_', '');
        connections.push({ connectionId, connectionString: value });
      }
    }

    // Connect to each database
    for (const { connectionId, connectionString } of connections) {
      try {
        await this.connectionManager.connect(connectionId, connectionString);
        console.error(`Auto-connected to database: ${connectionId}`);
      } catch (error) {
        console.error(
          `Failed to auto-connect to database ${connectionId}: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    }

    if (connections.length === 0) {
      console.error('No DATABASE_URL_* environment variables found. Use connect_database tool to connect manually.');
    }
  }

  async run() {
    // Auto-connect to databases from environment variables
    await this.autoConnectFromEnv();

    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('MCP SQL Server running on stdio');
  }
}

