import { config } from 'dotenv';
import { MCPSQLServer } from './server/mcpServer.js';

// Load environment variables from .env file
config();

async function main() {
  const server = new MCPSQLServer();
  await server.run();
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

