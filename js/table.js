// Table Manager
class TableManager {
    constructor() {
        this.tableContainer = document.querySelector('#ordersTable tbody');
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.sortColumn = 'date';
        this.sortDirection = 'desc';
        this.filteredData = [];
    }

    render() {
        this.filteredData = this.getFilteredData();
        this.sortData();
        this.renderTable();
        this.updatePagination();
    }

    getFilteredData() {
        let data = [...window.mockData.orders];

        // Apply filters from filter manager
        if (window.filterManager) {
            data = window.filterManager.getFilteredOrders();
        }

        return data;
    }

    sortData() {
        this.filteredData.sort((a, b) => {
            let aVal, bVal;

            switch (this.sortColumn) {
                case 'date':
                    aVal = new Date(a.date);
                    bVal = new Date(b.date);
                    break;
                case 'revenue':
                    aVal = a.revenue;
                    bVal = b.revenue;
                    break;
                case 'status':
                    aVal = a.status;
                    bVal = b.status;
                    break;
                case 'customer':
                    aVal = a.customer.toLowerCase();
                    bVal = b.customer.toLowerCase();
                    break;
                default:
                    return 0;
            }

            if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
            if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }

    renderTable() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = this.filteredData.slice(startIndex, endIndex);

        this.tableContainer.innerHTML = '';

        pageData.forEach((order, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td><span class="status-badge ${order.status}">${order.status}</span></td>
                <td>$${order.revenue.toFixed(2)}</td>
                <td>${order.region}</td>
            `;

            // Add animation delay
            row.style.animationDelay = `${index * 0.05}s`;
            row.classList.add('animate-fade-in');

            this.tableContainer.appendChild(row);
        });
    }

    updatePagination() {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        const pageInfo = document.getElementById('pageInfo');
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');

        pageInfo.textContent = `Page ${this.currentPage} of ${totalPages}`;

        prevBtn.disabled = this.currentPage === 1;
        nextBtn.disabled = this.currentPage === totalPages;
    }

    changePage(direction) {
        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);

        if (direction === -1 && this.currentPage > 1) {
            this.currentPage--;
        } else if (direction === 1 && this.currentPage < totalPages) {
            this.currentPage++;
        }

        this.renderTable();
        this.updatePagination();
    }

    setSort(column) {
        if (this.sortColumn === column) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortColumn = column;
            this.sortDirection = 'desc';
        }

        this.render();
    }

    search(query) {
        // Filter is handled by filter manager, but we can add table-specific search
        if (!query) {
            this.render();
            return;
        }

        const searchData = this.filteredData.filter(order =>
            order.id.toLowerCase().includes(query.toLowerCase()) ||
            order.customer.toLowerCase().includes(query.toLowerCase()) ||
            order.status.toLowerCase().includes(query.toLowerCase()) ||
            order.region.toLowerCase().includes(query.toLowerCase())
        );

        this.filteredData = searchData;
        this.currentPage = 1;
        this.renderTable();
        this.updatePagination();
    }

    addOrder(order) {
        window.mockData.orders.unshift(order);
        this.currentPage = 1;

        if (window.filterManager) {
            window.filterManager.applyFiltersToData();
        } else {
            this.render();
        }
    }

    exportToExcel() {
        const data = this.getFilteredData();

        if (!data.length) {
            window.notificationManager.show({
                type: 'warning',
                title: 'No Orders',
                message: 'There are no orders to export.'
            });
            return;
        }

        const headers = ['Order ID', 'Customer', 'Date', 'Status', 'Revenue', 'Region', 'Payment Method', 'Profit'];
        const rows = data.map(order => [
            order.id,
            order.customer,
            order.date,
            order.status,
            order.revenue.toFixed(2),
            order.region,
            order.paymentMethod || '',
            order.profit != null ? order.profit.toFixed(2) : ''
        ]);

        const xlsContent = '\uFEFF' + [headers.join('\t'), ...rows.map(row => row.join('\t'))].join('\n');
        const blob = new Blob([xlsContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `orders-${new Date().toISOString().split('T')[0]}.xls`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        window.notificationManager.show({
            type: 'success',
            title: 'Excel Downloaded',
            message: 'Your order data is downloading as an XLS file.'
        });
    }

    exportToCSV() {
        const headers = ['Order ID', 'Customer', 'Date', 'Status', 'Revenue', 'Region'];
        const csvContent = [
            headers.join(','),
            ...this.filteredData.map(order => [
                order.id,
                `"${order.customer}"`,
                order.date,
                order.status,
                order.revenue,
                order.region
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `orders-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Insights Manager
class InsightsManager {
    constructor() {
        this.container = document.getElementById('insightsList');
    }

    render() {
        const insights = this.generateInsights();
        this.container.innerHTML = '';

        insights.forEach((insight, index) => {
            const insightElement = document.createElement('div');
            insightElement.className = 'insight-item';
            insightElement.style.animationDelay = `${index * 0.1}s`;

            insightElement.innerHTML = `
                <div class="insight-icon ${insight.type}">
                    <i class="${this.getInsightIcon(insight.type)}"></i>
                </div>
                <div class="insight-content">
                    <p>${insight.message}</p>
                    <div class="insight-meta">
                        <i class="fas fa-clock"></i>
                        ${insight.time}
                    </div>
                </div>
            `;

            this.container.appendChild(insightElement);
        });
    }

    generateInsights() {
        const data = window.mockData;
        const insights = [];

        // Revenue insights
        const totalRevenue = data.orders.reduce((sum, order) => sum + order.revenue, 0);
        const lastMonthRevenue = data.timeSeries.slice(-30).reduce((sum, day) => sum + day.revenue, 0);
        const prevMonthRevenue = data.timeSeries.slice(-60, -30).reduce((sum, day) => sum + day.revenue, 0);
        const revenueChange = ((lastMonthRevenue - prevMonthRevenue) / prevMonthRevenue) * 100;

        insights.push({
            type: revenueChange >= 0 ? 'trend-up' : 'trend-down',
            message: `Revenue ${revenueChange >= 0 ? 'increased' : 'decreased'} by ${Math.abs(revenueChange).toFixed(1)}% compared to last month.`,
            time: '2 hours ago'
        });

        // Customer insights
        const newCustomers = data.customers.filter(c => {
            const customerDate = new Date(c.purchaseFrequency * 30 * 24 * 60 * 60 * 1000); // Mock date
            return customerDate > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        }).length;

        if (newCustomers > 0) {
            insights.push({
                type: 'trend-up',
                message: `${newCustomers} new customers acquired this week.`,
                time: '1 day ago'
            });
        }

        // Inventory insights
        const lowStockProducts = data.products.filter(p => p.stock < 50);
        if (lowStockProducts.length > 0) {
            insights.push({
                type: 'info',
                message: `${lowStockProducts.length} products are running low on inventory.`,
                time: '3 hours ago'
            });
        }

        // Order insights
        const pendingOrders = data.orders.filter(o => o.status === 'pending').length;
        if (pendingOrders > 0) {
            insights.push({
                type: 'warning',
                message: `${pendingOrders} orders are still pending fulfillment.`,
                time: '4 hours ago'
            });
        }

        // Marketing insights
        const topSource = data.marketing.reduce((prev, current) =>
            (prev.conversions > current.conversions) ? prev : current
        );

        insights.push({
            type: 'info',
            message: `${topSource.source} is performing best with ${topSource.conversions} conversions.`,
            time: '6 hours ago'
        });

        return insights.slice(0, 5); // Limit to 5 insights
    }

    getInsightIcon(type) {
        switch (type) {
            case 'trend-up':
                return 'fas fa-arrow-up';
            case 'trend-down':
                return 'fas fa-arrow-down';
            case 'info':
                return 'fas fa-info-circle';
            case 'warning':
                return 'fas fa-exclamation-triangle';
            default:
                return 'fas fa-chart-line';
        }
    }
}

// Initialize managers
window.tableManager = new TableManager();
window.insightsManager = new InsightsManager();