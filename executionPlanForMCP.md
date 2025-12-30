MCP Server for SQL Server - Development Guide
Project Overview
Create a TypeScript-based Model Context Protocol (MCP) server that connects to SQL Server databases using Prisma connection strings, providing comprehensive database interaction capabilities including data querying, reporting, and chart generation.

Technical Requirements
Core Features
SQL Server Connection

Accept Prisma-style connection strings

Support multiple database connections

Handle connection pooling and error management

Database Operations

Execute SQL queries

List tables and schemas

Read table structures and metadata

Perform CRUD operations

Reporting & Analytics

Generate data reports

Create various chart types (bar, line, pie, scatter)

Export data in multiple formats

Custom query builder

Technical Stack
Language: TypeScript

Database ORM: Prisma

MCP Framework: @modelcontextprotocol/sdk

Charting: Chart.js or similar

Additional Dependencies:

sql-server Prisma adapter

Express.js for HTTP server

Data transformation libraries

Implementation Plan
Phase 1: Project Setup
typescript
// Initialize project structure
mcp-sql-server/
├── src/
│   ├── server/
│   ├── database/
│   ├── reporting/
│   └── charts/
├── prisma/
├── package.json
└── tsconfig.json
Phase 2: MCP Server Implementation
typescript
// Core MCP server with SQL Server integration
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { PrismaClient } from '@prisma/client';
Phase 3: Database Connection Handler
typescript
// Connection management with Prisma
class SQLServerConnection {
  private connections: Map<string, PrismaClient> = new Map();
  
  async connect(connectionString: string): Promise<void> {
    // Parse Prisma connection string and establish connection
  }
  
  async executeQuery(connectionId: string, query: string): Promise<any> {
    // Execute SQL queries safely
  }
}
Phase 4: Reporting Engine
typescript
// Report generation system
class ReportGenerator {
  async generateTableReport(tableName: string, filters?: any): Promise<Report> {
    // Generate structured reports from table data
  }
  
  async createChart(data: any, chartType: ChartType): Promise<Chart> {
    // Create various chart types
  }
}
Key Implementation Details
1. Prisma Schema Configuration
prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlserver"
  url      = env("DATABASE_URL")
}
2. MCP Resource Definitions
typescript
// Define MCP resources for database operations
const resources: Resource[] = [
  {
    uri: 'mcp://sql-server/tables',
    name: 'Database Tables',
    description: 'List all tables in the connected database',
    mimeType: 'application/json'
  },
  {
    uri: 'mcp://sql-server/query',
    name: 'SQL Query Executor',
    description: 'Execute SQL queries on the database',
    mimeType: 'application/json'
  }
];
3. Tool Definitions
typescript
// MCP tools for various operations
const tools: Tool[] = [
  {
    name: 'execute_query',
    description: 'Execute SQL query on connected database',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
        connectionId: { type: 'string' }
      },
      required: ['query', 'connectionId']
    }
  },
  {
    name: 'generate_report',
    description: 'Generate data report from specified table',
    inputSchema: {
      type: 'object',
      properties: {
        tableName: { type: 'string' },
        reportType: { type: 'string' }
      },
      required: ['tableName']
    }
  }
];
Usage Examples
Connection String Format
text
sqlserver://server:port;database=dbname;user=username;password=password;encrypt=true
Sample Operations
Connect to Database

typescript
await mcpServer.connectToDatabase(connectionString);
Execute Query

typescript
const result = await mcpServer.executeQuery(
  'SELECT * FROM customers WHERE country = ?',
  ['USA']
);
Generate Chart

typescript
const chart = await mcpServer.generateChart({
  type: 'bar',
  data: salesData,
  options: { title: 'Monthly Sales' }
});
Error Handling & Security
Validate all SQL inputs to prevent injection attacks

Implement connection timeout and retry logic

Handle database connection errors gracefully

Validate chart configuration inputs

Implement proper resource cleanup

Testing Strategy
Unit tests for database operations

Integration tests for MCP server

End-to-end tests for reporting features

Performance testing for large datasets

Deployment for Cursor
Build TypeScript project

Configure MCP server in Cursor settings

Test connection with sample database

Verify all tools and resources are accessible

This MD file provides comprehensive guidance for your auto agent to implement a full-featured SQL Server MCP server with reporting and charting capabilities.

