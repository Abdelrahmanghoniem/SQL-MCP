export type ChartType = 'bar' | 'line' | 'pie' | 'scatter' | 'doughnut' | 'area';

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
    borderWidth?: number;
  }>;
}

export interface ChartOptions {
  title?: string;
  responsive?: boolean;
  maintainAspectRatio?: boolean;
  scales?: any;
  plugins?: any;
}

export interface ChartConfig {
  type: ChartType;
  data: ChartData;
  options?: ChartOptions;
}

export class ChartGenerator {
  /**
   * Generate chart configuration from data
   */
  generateChart(config: ChartConfig): any {
    const defaultOptions: ChartOptions = {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        title: {
          display: !!config.options?.title,
          text: config.options?.title || '',
        },
        legend: {
          display: true,
          position: 'top',
        },
      },
    };

    return {
      type: config.type,
      data: config.data,
      options: { ...defaultOptions, ...config.options },
    };
  }

  /**
   * Convert query results to chart data format
   */
  convertQueryResultsToChartData(
    results: any[],
    labelColumn: string,
    dataColumns: string[],
    chartType: ChartType = 'bar'
  ): ChartData {
    const labels = results.map(row => String(row[labelColumn] || ''));
    
    const datasets = dataColumns.map((column, index) => {
      const colors = this.getColorPalette(dataColumns.length);
      return {
        label: column,
        data: results.map(row => {
          const value = row[column];
          return typeof value === 'number' ? value : parseFloat(String(value)) || 0;
        }),
        backgroundColor: chartType === 'pie' || chartType === 'doughnut' 
          ? colors 
          : colors[index],
        borderColor: chartType === 'pie' || chartType === 'doughnut' 
          ? undefined 
          : colors[index],
        borderWidth: 1,
      };
    });

    return { labels, datasets };
  }

  /**
   * Generate color palette
   */
  private getColorPalette(count: number): string[] {
    const colors = [
      'rgba(54, 162, 235, 0.6)',
      'rgba(255, 99, 132, 0.6)',
      'rgba(255, 206, 86, 0.6)',
      'rgba(75, 192, 192, 0.6)',
      'rgba(153, 102, 255, 0.6)',
      'rgba(255, 159, 64, 0.6)',
      'rgba(199, 199, 199, 0.6)',
      'rgba(83, 102, 255, 0.6)',
      'rgba(255, 99, 255, 0.6)',
      'rgba(99, 255, 132, 0.6)',
    ];

    // Repeat colors if needed
    const palette: string[] = [];
    for (let i = 0; i < count; i++) {
      palette.push(colors[i % colors.length]);
    }

    return palette;
  }

  /**
   * Export chart as JSON
   */
  exportChartAsJSON(chartConfig: ChartConfig): string {
    return JSON.stringify(chartConfig, null, 2);
  }

  /**
   * Validate chart configuration
   */
  validateChartConfig(config: ChartConfig): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!config.type) {
      errors.push('Chart type is required');
    }

    if (!config.data) {
      errors.push('Chart data is required');
    } else {
      if (!config.data.labels || config.data.labels.length === 0) {
        errors.push('Chart labels are required');
      }
      if (!config.data.datasets || config.data.datasets.length === 0) {
        errors.push('Chart datasets are required');
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

