# How to Use the SQL Server MCP Server

## Step 1: Setup and Build

1. **Install dependencies:**
   ```bash
   cd SQLMCP
   npm install
   ```

2. **Generate Prisma client:**
   ```bash
   npm run prisma:generate
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

## Step 2: Configure in Cursor

Add the MCP server to your Cursor settings. Open Cursor settings (JSON) and add:

```json
{
  "mcpServers": {
    "sql-server": {
      "command": "node",
      "args": [
        "D:\\Work\\Code\\Projects\\local_MCPs\\SQLMCP\\dist\\index.js"
      ]
    }
  }
}
```

**Note:** Update the path to match your actual project location.

After adding the configuration, restart Cursor to load the MCP server.

## Step 3: Configure Database Connections

### Option A: Automatic Connection via .env File (Recommended)

Create a `.env` file in the project root with your database connections:

```env
# Format: DATABASE_URL_<connectionId>
# The connectionId will be used when calling MCP tools

DATABASE_URL_db1=sqlserver://localhost:1433;database=MyDatabase1;user=sa;password=YourPassword;encrypt=true
DATABASE_URL_db2=sqlserver://localhost:1433;database=MyDatabase2;user=sa;password=YourPassword;encrypt=true
DATABASE_URL_production=sqlserver://prod-server:1433;database=ProdDB;user=admin;password=SecurePassword;encrypt=true
```

**After adding databases to `.env`:**
1. Restart the MCP server (or restart Cursor)
2. Databases will be automatically connected
3. Use the connectionId (e.g., `db1`, `db2`, `production`) when calling MCP tools

### Option B: Manual Connection

You can also connect manually using the `connect_database` tool:

```
Use the connect_database tool with:
- connectionId: "my-db" (any unique name)
- connectionString: "sqlserver://localhost:1433;database=MyDatabase;user=sa;password=YourPassword;encrypt=true"
```

## Step 4: Using the MCP Server

Once configured, you can use the MCP server in Cursor through the MCP tools. Here's how to use each feature:

### 2. List Available Connections

Check which databases are connected:

```
Use the list_connections tool
```

### 3. List Tables

See all tables in your database:

```
Use the list_tables tool with:
- connectionId: "my-db"
- schema: (optional) "dbo"
```

### 4. Get Table Structure

View the structure of a specific table:

```
Use the get_table_structure tool with:
- connectionId: "my-db"
- tableName: "Customers"
- schema: (optional) "dbo"
```

### 5. Execute SQL Queries

Run SQL queries on your database:

```
Use the execute_query tool with:
- connectionId: "my-db"
- query: "SELECT TOP 10 * FROM Customers WHERE Country = 'USA'"
- parameters: (optional) []
```

**Supported query types:** SELECT, INSERT, UPDATE, DELETE, EXEC

### 6. Generate Reports

Create a data report from a table:

```
Use the generate_report tool with:
- connectionId: "my-db"
- tableName: "Sales"
- filters: (optional) {"Year": 2024}
- limit: (optional) 100
```

### 7. Generate Chart Reports

Create a report with chart visualization:

```
Use the generate_chart_report tool with:
- connectionId: "my-db"
- tableName: "MonthlySales"
- labelColumn: "Month"
- dataColumns: ["Revenue", "Profit"]
- chartType: "bar" (options: bar, line, pie, scatter, doughnut, area)
- filters: (optional) {}
- limit: (optional) 12
```

### 8. Export Reports

Export data in different formats:

```
Use the export_report tool with:
- connectionId: "my-db"
- tableName: "Customers"
- format: "json" or "csv"
- filters: (optional) {}
```

### 9. List Schemas

View all schemas in the database:

```
Use the list_schemas tool with:
- connectionId: "my-db"
```

### 10. Disconnect

When done, disconnect from a database:

```
Use the disconnect_database tool with:
- connectionId: "my-db"
```

## Example Workflow

### Using Environment Variables (Recommended)

1. **Add databases to `.env` file:**
   ```env
   DATABASE_URL_production=sqlserver://server:1433;database=ProductionDB;user=admin;password=***;encrypt=true
   DATABASE_URL_staging=sqlserver://server:1433;database=StagingDB;user=admin;password=***;encrypt=true
   ```

2. **Restart MCP server** - databases will auto-connect

3. **List tables:**
   ```
   list_tables({
     "connectionId": "production"
   })
   ```

### Using Manual Connection

1. **Connect to database:**
   ```
   connect_database({
     "connectionId": "production-db",
     "connectionString": "sqlserver://server:1433;database=ProductionDB;user=admin;password=***;encrypt=true"
   })
   ```

2. **List tables:**
   ```
   list_tables({
     "connectionId": "production-db"
   })
   ```

3. **Query data:**
   ```
   execute_query({
     "connectionId": "production-db",
     "query": "SELECT TOP 20 * FROM Orders ORDER BY OrderDate DESC"
   })
   ```

4. **Generate a chart:**
   ```
   generate_chart_report({
     "connectionId": "production-db",
     "tableName": "Sales",
     "labelColumn": "Month",
     "dataColumns": ["TotalSales"],
     "chartType": "bar"
   })
   ```

5. **Export data:**
   ```
   export_report({
     "connectionId": "production-db",
     "tableName": "Customers",
     "format": "csv"
   })
   ```

## Connection String Format

The connection string follows Prisma's SQL Server format:

```
sqlserver://[server]:[port];database=[database];user=[username];password=[password];encrypt=true
```

**Example:**
```
sqlserver://localhost:1433;database=MyDatabase;user=sa;password=MyPassword123;encrypt=true
```

## Tips

- **Multiple Connections:** You can connect to multiple databases simultaneously using different `connectionId` values
- **Security:** Connection strings are handled securely and not logged
- **Error Handling:** All operations include proper error handling and validation
- **SQL Injection Protection:** All queries are validated to prevent SQL injection attacks

## Troubleshooting

1. **Server not starting:** Make sure you've run `npm run build` and the path in Cursor settings is correct
2. **Connection errors:** Verify your connection string format and database credentials
3. **Query errors:** Ensure your SQL syntax is correct and you have proper permissions
4. **Type errors:** Run `npm run prisma:generate` if you see Prisma-related errors

## Resources

The MCP server also provides these resources:
- `mcp://sql-server/tables` - List all tables
- `mcp://sql-server/schemas` - List all schemas  
- `mcp://sql-server/connections` - List active connections

Access these through Cursor's MCP resource browser.

