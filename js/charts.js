// Chart Manager
class ChartManager {
    constructor() {
        this.charts = {};
        this.chartConfigs = {
            revenueChart: {
                type: 'line',
                data: this.getRevenueData(),
                options: this.getLineChartOptions('Revenue Trend ($)', true)
            },
            categoryChart: {
                type: 'bar',
                data: this.getCategoryData(),
                options: this.getBarChartOptions('Sales by Category ($)')
            },
            trafficChart: {
                type: 'doughnut',
                data: this.getTrafficData(),
                options: this.getDoughnutChartOptions()
            },
            retentionChart: {
                type: 'line',
                data: this.getRetentionData(),
                options: this.getAreaChartOptions('Customer Retention (%)')
            }
        };
    }

    render() {
        this.updateChartData();
        this.createCharts();
    }

    updateChartData() {
        // Update chart data based on current filters
        this.chartConfigs.revenueChart.data = this.getRevenueData();
        this.chartConfigs.categoryChart.data = this.getCategoryData();
        this.chartConfigs.trafficChart.data = this.getTrafficData();
        this.chartConfigs.retentionChart.data = this.getRetentionData();
    }

    createCharts() {
        // Destroy existing charts
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });

        // Create new charts
        this.charts.revenueChart = new Chart(
            document.getElementById('revenueChart'),
            this.chartConfigs.revenueChart
        );

        this.charts.categoryChart = new Chart(
            document.getElementById('categoryChart'),
            this.chartConfigs.categoryChart
        );

        this.charts.trafficChart = new Chart(
            document.getElementById('trafficChart'),
            this.chartConfigs.trafficChart
        );

        this.charts.retentionChart = new Chart(
            document.getElementById('retentionChart'),
            this.chartConfigs.retentionChart
        );
    }

    getRevenueData() {
        const data = window.mockData.timeSeries;
        const filteredData = this.filterTimeSeriesData(data);

        return {
            labels: filteredData.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: 'Revenue',
                data: filteredData.map(d => d.revenue),
                borderColor: 'var(--primary-color)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: 'var(--primary-color)',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        };
    }

    getCategoryData() {
        const data = window.mockData.categorySales;

        return {
            labels: data.map(d => d.category),
            datasets: [{
                label: 'Sales',
                data: data.map(d => d.sales),
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(6, 182, 212, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(147, 51, 234, 0.8)'
                ],
                borderColor: [
                    'rgb(99, 102, 241)',
                    'rgb(6, 182, 212)',
                    'rgb(245, 158, 11)',
                    'rgb(16, 185, 129)',
                    'rgb(239, 68, 68)',
                    'rgb(147, 51, 234)'
                ],
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false
            }]
        };
    }

    getTrafficData() {
        const data = window.mockData.trafficSources;

        return {
            labels: data.map(d => d.source),
            datasets: [{
                data: data.map(d => d.percentage),
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(6, 182, 212, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(147, 51, 234, 0.8)'
                ],
                borderColor: [
                    'rgb(99, 102, 241)',
                    'rgb(6, 182, 212)',
                    'rgb(245, 158, 11)',
                    'rgb(16, 185, 129)',
                    'rgb(239, 68, 68)',
                    'rgb(147, 51, 234)'
                ],
                borderWidth: 2,
                hoverBorderWidth: 4
            }]
        };
    }

    getRetentionData() {
        const data = window.mockData.customerRetention;

        return {
            labels: data.map(d => d.month),
            datasets: [
                {
                    label: 'Retained Customers',
                    data: data.map(d => d.retained),
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: 'rgb(16, 185, 129)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                },
                {
                    label: 'New Customers',
                    data: data.map(d => d.new),
                    borderColor: 'rgb(99, 102, 241)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: 'rgb(99, 102, 241)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }
            ]
        };
    }

    filterTimeSeriesData(data) {
        const days = this.getDaysFromRange(window.dashboard && window.dashboard.currentFilters ? window.dashboard.currentFilters.dateRange : '30d');
        if (days === 0) return data;

        return data.slice(-days);
    }

    getDaysFromRange(range) {
        switch (range) {
            case '7d': return 7;
            case '30d': return 30;
            case '90d': return 90;
            case '1y': return 365;
            default: return 0;
        }
    }

    getLineChartOptions(title, showLegend = false) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: showLegend,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `$${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        },
                        font: {
                            size: 11
                        }
                    }
                }
            },
            elements: {
                point: {
                    hoverBorderWidth: 3
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        };
    }

    getBarChartOptions(title) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `$${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        },
                        font: {
                            size: 11
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart',
                delay: function(context) {
                    return context.dataIndex * 100;
                }
            }
        };
    }

    getDoughnutChartOptions() {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutQuart',
                animateRotate: true,
                animateScale: true
            },
            cutout: '60%'
        };
    }

    getAreaChartOptions(title) {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        font: {
                            size: 11
                        }
                    }
                }
            },
            elements: {
                point: {
                    hoverBorderWidth: 3
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        };
    }

    updateTheme() {
        // Update chart colors for theme change
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        // Update chart instances with new theme colors
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.update();
            }
        });
    }
}

// Initialize Chart Manager
window.chartManager = new ChartManager();