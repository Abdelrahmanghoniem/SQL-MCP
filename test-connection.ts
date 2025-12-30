import { SQLServerConnection } from './src/database/connection.js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '.env') });

async function testConnection() {
  const connectionManager = new SQLServerConnection();
  const connectionId = process.env.DEFAULT_CONNECTION_ID || 'default';
  let connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('❌ DATABASE_URL not found in .env file');
    process.exit(1);
  }

  // Fix encryption settings if needed
  // Replace encrypt=false with encrypt=true and ensure trustServerCertificate is set
  connectionString = connectionString.replace(/encrypt=false/gi, 'encrypt=true');
  if (!connectionString.includes('trustServerCertificate')) {
    connectionString = connectionString.replace(/;encrypt=true/, ';trustServerCertificate=true;encrypt=true');
  }

  console.log('🔌 Attempting to connect to database...');
  console.log(`   Server: ${connectionString.match(/sqlserver:\/\/([^;]+)/)?.[1] || 'unknown'}`);
  console.log(`   Database: ${connectionString.match(/database=([^;]+)/)?.[1] || 'unknown'}`);
  console.log(`   Connection ID: ${connectionId}\n`);

  try {
    // Connect to the database
    await connectionManager.connect(connectionId, connectionString);
    console.log('✅ Successfully connected to database!\n');

    // Test the connection by listing schemas
    console.log('📋 Listing schemas...');
    const schemas = await connectionManager.listSchemas(connectionId);
    console.log(`   Found ${schemas.length} schemas:`);
    schemas.slice(0, 10).forEach((schema: any) => {
      console.log(`   - ${schema.SCHEMA_NAME}`);
    });
    if (schemas.length > 10) {
      console.log(`   ... and ${schemas.length - 10} more`);
    }
    console.log('');

    // List tables
    console.log('📊 Listing tables...');
    const tables = await connectionManager.listTables(connectionId);
    console.log(`   Found ${tables.length} tables:`);
    tables.slice(0, 10).forEach((table: any) => {
      const schema = table.TABLE_SCHEMA || 'dbo';
      console.log(`   - ${schema}.${table.TABLE_NAME}`);
    });
    if (tables.length > 10) {
      console.log(`   ... and ${tables.length - 10} more`);
    }
    console.log('');

    // Test a simple query
    console.log('🔍 Testing query execution...');
    const testQuery = 'SELECT @@VERSION AS SQLServerVersion, DB_NAME() AS CurrentDatabase';
    const result = await connectionManager.executeQuery(connectionId, testQuery);
    if (result && result.length > 0) {
      console.log('   Query executed successfully!');
      console.log(`   Current Database: ${result[0].CurrentDatabase}`);
      console.log(`   SQL Server Version: ${result[0].SQLServerVersion?.substring(0, 50)}...`);
    }
    console.log('');

    // List active connections
    const connections = connectionManager.getConnectionIds();
    console.log(`🔗 Active connections: ${connections.join(', ')}\n`);

    console.log('✅ Connection test completed successfully!');
    console.log('\n💡 You can now use the MCP server tools to interact with your database.');
    console.log('   Available tools:');
    console.log('   - execute_query: Run SQL queries');
    console.log('   - list_tables: List all tables');
    console.log('   - get_table_structure: Get table metadata');
    console.log('   - generate_report: Generate data reports');
    console.log('   - generate_chart_report: Create chart visualizations');

    // Keep connection alive (optional - remove if you want to disconnect)
    // await connectionManager.disconnect(connectionId);
  } catch (error) {
    console.error('❌ Connection failed:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

testConnection().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

