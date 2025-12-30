import { SQLServerConnection } from '../database/connection.js';
import { ChartGenerator, ChartType } from '../charts/chartGenerator.js';

export interface ReportFilters {
  [key: string]: any;
}

export interface Report {
  title: string;
  tableName: string;
  data: any[];
  summary: {
    totalRows: number;
    columns: string[];
    generatedAt: string;
  };
  filters?: ReportFilters;
}

export interface ChartReport extends Report {
  chart: {
    type: ChartType;
    config: any;
  };
}

export class ReportGenerator {
  constructor(
    private connectionManager: SQLServerConnection,
    private chartGenerator: ChartGenerator
  ) {}

  /**
   * Generate a table report
   */
  async generateTableReport(
    connectionId: string,
    tableName: string,
    filters?: ReportFilters,
    limit?: number
  ): Promise<Report> {
    if (!this.connectionManager.hasConnection(connectionId)) {
      throw new Error(`Connection ${connectionId} not found`);
    }

    let query = limit 
      ? `SELECT TOP ${limit} * FROM ${this.sanitizeTableName(tableName)}`
      : `SELECT * FROM ${this.sanitizeTableName(tableName)}`;
    const conditions: string[] = [];

    // Apply filters
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          conditions.push(`${this.sanitizeColumnName(key)} = '${this.sanitizeValue(value)}'`);
        }
      });
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    const data = await this.connectionManager.executeQuery(connectionId, query);

    // Get column names from first row or table structure
    const columns = data.length > 0 
      ? Object.keys(data[0]) 
      : await this.getTableColumns(connectionId, tableName);

    return {
      title: `Report: ${tableName}`,
      tableName,
      data,
      summary: {
        totalRows: data.length,
        columns,
        generatedAt: new Date().toISOString(),
      },
      filters,
    };
  }

  /**
   * Generate a report with chart
   */
  async generateChartReport(
    connectionId: string,
    tableName: string,
    labelColumn: string,
    dataColumns: string[],
    chartType: ChartType = 'bar',
    filters?: ReportFilters,
    limit?: number
  ): Promise<ChartReport> {
    const report = await this.generateTableReport(connectionId, tableName, filters, limit);
    
    const chartData = this.chartGenerator.convertQueryResultsToChartData(
      report.data,
      labelColumn,
      dataColumns,
      chartType
    );

    const chartConfig = this.chartGenerator.generateChart({
      type: chartType,
      data: chartData,
      options: {
        title: report.title,
      },
    });

    return {
      ...report,
      chart: {
        type: chartType,
        config: chartConfig,
      },
    };
  }

  /**
   * Export report as JSON
   */
  exportReportAsJSON(report: Report): string {
    return JSON.stringify(report, null, 2);
  }

  /**
   * Export report as CSV
   */
  exportReportAsCSV(report: Report): string {
    if (report.data.length === 0) {
      return '';
    }

    const columns = report.summary.columns;
    const rows = [columns.join(',')];

    report.data.forEach(row => {
      const values = columns.map(col => {
        const value = row[col];
        // Escape commas and quotes in CSV
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value ?? '';
      });
      rows.push(values.join(','));
    });

    return rows.join('\n');
  }

  /**
   * Get table columns
   */
  private async getTableColumns(connectionId: string, tableName: string): Promise<string[]> {
    const structure = await this.connectionManager.getTableStructure(connectionId, tableName);
    return structure.map(col => col.COLUMN_NAME);
  }

  /**
   * Sanitize table name to prevent SQL injection
   */
  private sanitizeTableName(name: string): string {
    // Remove any characters that aren't alphanumeric, underscore, or dot
    return name.replace(/[^a-zA-Z0-9_.\[\]]/g, '');
  }

  /**
   * Sanitize column name to prevent SQL injection
   */
  private sanitizeColumnName(name: string): string {
    // Remove any characters that aren't alphanumeric or underscore
    return name.replace(/[^a-zA-Z0-9_\[\]]/g, '');
  }

  /**
   * Sanitize value to prevent SQL injection
   */
  private sanitizeValue(value: any): string {
    if (typeof value === 'string') {
      // Escape single quotes
      return value.replace(/'/g, "''");
    }
    return String(value);
  }
}

