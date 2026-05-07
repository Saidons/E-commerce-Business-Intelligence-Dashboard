// Filter Manager
class FilterManager {
    constructor() {
        this.filters = {
            dateRange: '30d',
            region: 'all',
            category: 'all',
            status: 'all',
            source: 'all'
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSavedFilters();
    }

    setupEventListeners() {
        // Date range filter
        const dateRangeSelect = document.getElementById('dateRange');
        if (dateRangeSelect) {
            dateRangeSelect.addEventListener('change', (e) => {
                this.filters.dateRange = e.target.value;
                this.applyFilters();
                this.saveFilters();
            });
        }

        // Region filter
        const regionFilter = document.getElementById('regionFilter');
        if (regionFilter) {
            regionFilter.addEventListener('change', (e) => {
                this.filters.region = e.target.value;
                this.applyFilters();
                this.saveFilters();
            });
        }

        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.applyFilters();
                this.saveFilters();
            });
        }

        // Additional filters that might be added later
        this.setupAdvancedFilters();
    }

    setupAdvancedFilters() {
        // Status filter (for orders)
        const statusFilter = document.createElement('select');
        statusFilter.id = 'statusFilter';
        statusFilter.innerHTML = `
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
        `;

        // Traffic source filter
        const sourceFilter = document.createElement('select');
        sourceFilter.id = 'sourceFilter';
        sourceFilter.innerHTML = `
            <option value="all">All Sources</option>
            <option value="organic">Organic Search</option>
            <option value="direct">Direct</option>
            <option value="social">Social Media</option>
            <option value="email">Email</option>
            <option value="paid">Paid Ads</option>
        `;

        // Add event listeners
        statusFilter.addEventListener('change', (e) => {
            this.filters.status = e.target.value;
            this.applyFilters();
            this.saveFilters();
        });

        sourceFilter.addEventListener('change', (e) => {
            this.filters.source = e.target.value;
            this.applyFilters();
            this.saveFilters();
        });

        // Store references for later use
        this.statusFilter = statusFilter;
        this.sourceFilter = sourceFilter;
    }

    loadSavedFilters() {
        const saved = localStorage.getItem('dashboardFilters');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                this.filters = { ...this.filters, ...parsed };

                // Update UI elements
                this.updateFilterUI();
            } catch (e) {
                console.warn('Failed to load saved filters:', e);
            }
        }
    }

    saveFilters() {
        localStorage.setItem('dashboardFilters', JSON.stringify(this.filters));
    }

    updateFilterUI() {
        // Update select elements with saved values
        const dateRangeSelect = document.getElementById('dateRange');
        const regionFilter = document.getElementById('regionFilter');
        const categoryFilter = document.getElementById('categoryFilter');

        if (dateRangeSelect) dateRangeSelect.value = this.filters.dateRange;
        if (regionFilter) regionFilter.value = this.filters.region;
        if (categoryFilter) categoryFilter.value = this.filters.category;

        if (this.statusFilter) this.statusFilter.value = this.filters.status;
        if (this.sourceFilter) this.sourceFilter.value = this.filters.source;
    }

    applyFilters() {
        // Show loading state
        this.showLoadingState();

        // Apply filters to all components
        setTimeout(() => {
            this.applyFiltersToData();
            this.hideLoadingState();

            // Show notification
            window.notificationManager.show({
                type: 'success',
                title: 'Filters Applied',
                message: 'Dashboard updated with new filters'
            });
        }, 300); // Simulate processing time
    }

    applyFiltersToData() {
        // Update KPIs
        if (window.kpiManager) {
            window.kpiManager.render();
        }

        // Update charts
        if (window.chartManager) {
            window.chartManager.render();
        }

        // Update table
        if (window.tableManager) {
            window.tableManager.render();
        }

        // Update insights
        if (window.insightsManager) {
            window.insightsManager.render();
        }
    }

    getFilteredOrders() {
        let orders = [...window.mockData.orders];

        // Date range filter
        if (this.filters.dateRange !== 'all') {
            const days = this.getDaysFromRange(this.filters.dateRange);
            if (days > 0) {
                const cutoffDate = new Date();
                cutoffDate.setDate(cutoffDate.getDate() - days);
                orders = orders.filter(order => new Date(order.date) >= cutoffDate);
            }
        }

        // Region filter
        if (this.filters.region !== 'all') {
            orders = orders.filter(order =>
                order.region.toLowerCase() === this.filters.region.toLowerCase()
            );
        }

        // Status filter
        if (this.filters.status !== 'all') {
            orders = orders.filter(order =>
                order.status.toLowerCase() === this.filters.status.toLowerCase()
            );
        }

        return orders;
    }

    getFilteredProducts() {
        let products = [...window.mockData.products];

        // Category filter
        if (this.filters.category !== 'all') {
            products = products.filter(product =>
                product.category.toLowerCase().includes(this.filters.category.toLowerCase())
            );
        }

        return products;
    }

    getFilteredMarketing() {
        let marketing = [...window.mockData.marketing];

        // Source filter
        if (this.filters.source !== 'all') {
            const sourceMap = {
                'organic': 'Organic Search',
                'direct': 'Direct',
                'social': 'Social Media',
                'email': 'Email Marketing',
                'paid': 'Paid Ads'
            };

            const sourceName = sourceMap[this.filters.source];
            if (sourceName) {
                marketing = marketing.filter(item => item.source === sourceName);
            }
        }

        return marketing;
    }

    getFilteredTimeSeries() {
        let data = [...window.mockData.timeSeries];

        // Date range filter
        if (this.filters.dateRange !== 'all') {
            const days = this.getDaysFromRange(this.filters.dateRange);
            if (days > 0) {
                data = data.slice(-days);
            }
        }

        return data;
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

    showLoadingState() {
        // Add loading class to main containers
        const containers = [
            '.kpi-grid',
            '.charts-section',
            '.table-section',
            '.insights-section'
        ];

        containers.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.classList.add('loading');
            }
        });

        // Show loading skeletons
        this.showLoadingSkeletons();
    }

    hideLoadingState() {
        // Remove loading class
        const containers = [
            '.kpi-grid',
            '.charts-section',
            '.table-section',
            '.insights-section'
        ];

        containers.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.classList.remove('loading');
            }
        });

        // Hide loading skeletons
        this.hideLoadingSkeletons();
    }

    showLoadingSkeletons() {
        // KPI skeletons
        const kpiGrid = document.getElementById('kpiGrid');
        if (kpiGrid) {
            kpiGrid.innerHTML = '';
            for (let i = 0; i < 6; i++) {
                const skeleton = document.createElement('div');
                skeleton.className = 'kpi-card skeleton-card';
                skeleton.innerHTML = `
                    <div class="skeleton skeleton-text"></div>
                    <div class="skeleton skeleton-text" style="width: 60%; height: 2rem; margin: 1rem 0;"></div>
                    <div class="skeleton skeleton-text" style="width: 40%;"></div>
                `;
                kpiGrid.appendChild(skeleton);
            }
        }

        // Chart skeletons
        const chartContainers = document.querySelectorAll('.chart-container');
        chartContainers.forEach(container => {
            const canvas = container.querySelector('canvas');
            if (canvas) {
                canvas.style.display = 'none';
            }

            let skeleton = container.querySelector('.chart-skeleton');
            if (!skeleton) {
                skeleton = document.createElement('div');
                skeleton.className = 'chart-skeleton';
                skeleton.innerHTML = `
                    <div class="skeleton" style="height: 300px; border-radius: 1rem;"></div>
                `;
                container.appendChild(skeleton);
            }
            skeleton.style.display = 'block';
        });
    }

    hideLoadingSkeletons() {
        // Hide KPI skeletons
        const kpiGrid = document.getElementById('kpiGrid');
        if (kpiGrid) {
            const skeletons = kpiGrid.querySelectorAll('.skeleton-card');
            skeletons.forEach(skeleton => skeleton.remove());
        }

        // Hide chart skeletons
        const chartContainers = document.querySelectorAll('.chart-container');
        chartContainers.forEach(container => {
            const canvas = container.querySelector('canvas');
            if (canvas) {
                canvas.style.display = 'block';
            }

            const skeleton = container.querySelector('.chart-skeleton');
            if (skeleton) {
                skeleton.style.display = 'none';
            }
        });
    }

    resetFilters() {
        this.filters = {
            dateRange: '30d',
            region: 'all',
            category: 'all',
            status: 'all',
            source: 'all'
        };

        this.updateFilterUI();
        this.applyFilters();
        this.saveFilters();

        window.notificationManager.show({
            type: 'info',
            title: 'Filters Reset',
            message: 'All filters have been reset to default values'
        });
    }

    getActiveFilters() {
        const active = {};
        Object.entries(this.filters).forEach(([key, value]) => {
            if (value !== 'all' && value !== '30d') {
                active[key] = value;
            }
        });
        return active;
    }

    exportFilteredData() {
        const orders = this.getFilteredOrders();

        if (!orders.length) {
            window.notificationManager.show({
                type: 'warning',
                title: 'No Orders',
                message: 'There are no filtered orders to export.'
            });
            return;
        }

        const headers = ['Order ID', 'Customer', 'Date', 'Status', 'Revenue', 'Region', 'Payment Method', 'Profit'];
        const rows = orders.map(order => [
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
        const dataBlob = new Blob([xlsContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `dashboard-data-${new Date().toISOString().split('T')[0]}.xls`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        window.notificationManager.show({
            type: 'success',
            title: 'Excel Downloaded',
            message: 'Filtered dashboard data has been downloaded as an XLS file.'
        });
    }
}

// Initialize Filter Manager
window.filterManager = new FilterManager();