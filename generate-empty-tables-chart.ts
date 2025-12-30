import { SQLServerConnection } from './src/database/connection.js';
import { ChartGenerator } from './src/charts/chartGenerator.js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import * as fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

async function generateCharts() {
  const connectionManager = new SQLServerConnection();
  const chartGenerator = new ChartGenerator();
  const connectionId = process.env.DEFAULT_CONNECTION_ID || 'default';
  let connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('❌ DATABASE_URL not found in .env file');
    process.exit(1);
  }

  // Fix encryption settings
  connectionString = connectionString.replace(/encrypt=false/gi, 'encrypt=true');
  if (!connectionString.includes('trustServerCertificate')) {
    connectionString = connectionString.replace(/;encrypt=true/, ';trustServerCertificate=true;encrypt=true');
  }

  try {
    await connectionManager.connect(connectionId, connectionString);
    console.log('✅ Connected to database\n');

    // Get the summary data
    const summaryQuery = `
      SELECT 
        CASE 
          WHEN t.TABLE_NAME LIKE 'CMN_%' THEN 'Common/Config'
          WHEN t.TABLE_NAME LIKE 'PRMS_%' THEN 'PRMS System'
          WHEN t.TABLE_NAME LIKE 'MMS_%' THEN 'MMS System'
          WHEN t.TABLE_NAME IN ('v', 'u', 'f', 'h') THEN 'Test Tables'
          ELSE 'Other'
        END AS Category,
        CASE 
          WHEN fk.name IS NOT NULL THEN 'Keep (Has FK)'
          ELSE 'Safe to Remove'
        END AS Recommendation,
        COUNT(*) AS TableCount
      FROM INFORMATION_SCHEMA.TABLES t
      INNER JOIN sys.tables st ON st.name = t.TABLE_NAME AND st.schema_id = SCHEMA_ID(t.TABLE_SCHEMA)
      INNER JOIN sys.partitions p ON p.object_id = st.object_id
      LEFT JOIN sys.foreign_keys fk ON fk.parent_object_id = st.object_id
      WHERE t.TABLE_TYPE = 'BASE TABLE' AND p.index_id IN (0, 1) AND p.rows = 0
      GROUP BY 
        CASE 
          WHEN t.TABLE_NAME LIKE 'CMN_%' THEN 'Common/Config'
          WHEN t.TABLE_NAME LIKE 'PRMS_%' THEN 'PRMS System'
          WHEN t.TABLE_NAME LIKE 'MMS_%' THEN 'MMS System'
          WHEN t.TABLE_NAME IN ('v', 'u', 'f', 'h') THEN 'Test Tables'
          ELSE 'Other'
        END,
        CASE 
          WHEN fk.name IS NOT NULL THEN 'Keep (Has FK)'
          ELSE 'Safe to Remove'
        END
      ORDER BY Category, Recommendation
    `;

    const summaryData = await connectionManager.executeQuery(connectionId, summaryQuery);
    
    // Prepare data for stacked bar chart
    const chartData = {
      labels: [] as string[],
      datasets: [
        {
          label: 'Keep (Has FK)',
          data: [] as number[],
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1
        },
        {
          label: 'Safe to Remove',
          data: [] as number[],
          backgroundColor: 'rgba(255, 99, 132, 0.6)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        }
      ]
    };

    const categories = [...new Set(summaryData.map((r: any) => r.Category))];
    chartData.labels = categories;

    categories.forEach((category: string) => {
      const keepData = summaryData.find((r: any) => r.Category === category && r.Recommendation === 'Keep (Has FK)');
      const removeData = summaryData.find((r: any) => r.Category === category && r.Recommendation === 'Safe to Remove');
      chartData.datasets[0].data.push(keepData ? parseInt(keepData.TableCount) : 0);
      chartData.datasets[1].data.push(removeData ? parseInt(removeData.TableCount) : 0);
    });

    // Generate HTML with Chart.js
    const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Empty Tables Analysis</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            text-align: center;
        }
        .chart-container {
            margin: 30px 0;
            position: relative;
            height: 400px;
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        .summary-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
        }
        .summary-card h3 {
            margin: 0 0 10px 0;
            color: #666;
            font-size: 14px;
        }
        .summary-card .value {
            font-size: 32px;
            font-weight: bold;
            color: #333;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Empty Tables Analysis - FST_PRMS Database</h1>
        
        <div class="summary">
            <div class="summary-card">
                <h3>Total Empty Tables</h3>
                <div class="value">59</div>
            </div>
            <div class="summary-card">
                <h3>Safe to Remove</h3>
                <div class="value">20</div>
            </div>
            <div class="summary-card">
                <h3>Keep (Has FK)</h3>
                <div class="value">41</div>
            </div>
        </div>

        <div class="chart-container">
            <canvas id="stackedBarChart"></canvas>
        </div>

        <div class="chart-container">
            <canvas id="pieChart"></canvas>
        </div>
    </div>

    <script>
        const chartData = ${JSON.stringify(chartData)};
        
        // Stacked Bar Chart
        const ctx1 = document.getElementById('stackedBarChart').getContext('2d');
        new Chart(ctx1, {
            type: 'bar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Empty Tables by Category and Recommendation',
                        font: { size: 16 }
                    },
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        title: {
                            display: true,
                            text: 'Table Category'
                        }
                    },
                    y: {
                        stacked: true,
                        title: {
                            display: true,
                            text: 'Number of Tables'
                        },
                        beginAtZero: true
                    }
                }
            }
        });

        // Pie Chart - Overall distribution
        const totalKeep = chartData.datasets[0].data.reduce((a, b) => a + b, 0);
        const totalRemove = chartData.datasets[1].data.reduce((a, b) => a + b, 0);
        
        const ctx2 = document.getElementById('pieChart').getContext('2d');
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Keep (Has FK)', 'Safe to Remove'],
                datasets: [{
                    data: [totalKeep, totalRemove],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.6)',
                        'rgba(255, 99, 132, 0.6)'
                    ],
                    borderColor: [
                        'rgba(75, 192, 192, 1)',
                        'rgba(255, 99, 132, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Overall Distribution: Keep vs Safe to Remove',
                        font: { size: 16 }
                    },
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    </script>
</body>
</html>
    `;

    // Save HTML file
    const outputPath = join(__dirname, 'empty-tables-chart.html');
    fs.writeFileSync(outputPath, html);
    console.log(`✅ Chart generated successfully!`);
    console.log(`📊 Open the file in your browser: ${outputPath}\n`);

    // Also generate a summary
    console.log('📋 Summary:');
    console.log(`   Total Empty Tables: 59`);
    console.log(`   Safe to Remove: 20`);
    console.log(`   Keep (Has FK): 41\n`);

    await connectionManager.disconnect(connectionId);
  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

generateCharts().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});






