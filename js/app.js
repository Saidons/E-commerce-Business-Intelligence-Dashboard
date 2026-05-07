// Main Application Entry Point
class EcommerceDashboard {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.sidebarCollapsed = false;
        this.currentFilters = {
            dateRange: '30d',
            region: 'all',
            category: 'all'
        };

        this.init();
    }

    init() {
        this.setupTheme();
        this.setupEventListeners();
        this.populateOrderFormFields();
        this.updateCurrentTime();
        this.loadDashboard();

        // Update time every minute
        setInterval(() => this.updateCurrentTime(), 60000);
    }

    setupTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        const themeIcon = document.getElementById('themeToggle').querySelector('i');
        themeIcon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    setupEventListeners() {
        // Sidebar toggle
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleNavigation(e);
            });
        });

        // Filters
        document.getElementById('dateRange').addEventListener('change', (e) => {
            this.currentFilters.dateRange = e.target.value;
            this.applyFilters();
        });

        document.getElementById('regionFilter').addEventListener('change', (e) => {
            this.currentFilters.region = e.target.value;
            this.applyFilters();
        });

        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.currentFilters.category = e.target.value;
            this.applyFilters();
        });

        // Table controls
        document.getElementById('tableSearch').addEventListener('input', (e) => {
            this.filterTable(e.target.value);
        });

        document.getElementById('tableSort').addEventListener('change', (e) => {
            this.sortTable(e.target.value);
        });

        document.getElementById('prevPage').addEventListener('click', () => {
            this.changePage(-1);
        });

        document.getElementById('nextPage').addEventListener('click', () => {
            this.changePage(1);
        });

        // Chart expand buttons
        document.querySelectorAll('.chart-expand').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.expandChart(e.target.closest('.chart-container'));
            });
        });

        const orderForm = document.getElementById('orderForm');
        if (orderForm) {
            orderForm.addEventListener('submit', (e) => this.handleOrderFormSubmit(e));
        }

        const customerTypeSelect = document.getElementById('customerTypeSelect');
        if (customerTypeSelect) {
            customerTypeSelect.addEventListener('change', () => this.toggleCustomerFields());
        }

        const helpBtn = document.getElementById('helpBtn');
        if (helpBtn) {
            helpBtn.addEventListener('click', () => this.openHelpPage());
        }

        const profileButton = document.getElementById('profileButton');
        if (profileButton) {
            profileButton.addEventListener('click', () => this.openProfilePage());
        }

        const profilePhotoInput = document.getElementById('profilePhotoInput');
        if (profilePhotoInput) {
            profilePhotoInput.addEventListener('change', (e) => this.handleProfilePhotoUpload(e));
        }

        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => this.saveProfileDetails(e));
        }

        const productSelect = document.getElementById('productSelect');
        if (productSelect) {
            productSelect.addEventListener('change', () => this.fillProductRevenue());
        }

        const downloadXlsBtn = document.getElementById('downloadXlsBtn');
        if (downloadXlsBtn) {
            downloadXlsBtn.addEventListener('click', () => this.handleXlsDownload());
        }

        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    toggleSidebar() {
        this.sidebarCollapsed = !this.sidebarCollapsed;
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');

        if (this.sidebarCollapsed) {
            sidebar.classList.add('collapsed');
            mainContent.style.marginLeft = '80px';
        } else {
            sidebar.classList.remove('collapsed');
            mainContent.style.marginLeft = '280px';
        }

        localStorage.setItem('sidebarCollapsed', this.sidebarCollapsed);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setupTheme();
        localStorage.setItem('theme', this.currentTheme);

        // Re-render charts with new theme
        if (window.chartManager) {
            window.chartManager.updateTheme();
        }

        // Show notification
        window.notificationManager.show({
            type: 'info',
            title: 'Theme Changed',
            message: `Switched to ${this.currentTheme} mode`
        });
    }

    handleNavigation(e) {
        e.preventDefault();
        const targetPage = e.currentTarget.dataset.page;
        this.showPage(targetPage);
    }

    openHelpPage() {
        this.showPage('help');
    }

    openProfilePage() {
        this.showPage('profile');
    }

    showPage(targetPage) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === targetPage);
        });

        document.querySelectorAll('.page-content').forEach(page => {
            page.style.display = 'none';
        });

        const dashboardContent = document.getElementById('dashboardContent');
        if (targetPage === 'dashboard') {
            if (dashboardContent) dashboardContent.style.display = '';
        } else {
            if (dashboardContent) dashboardContent.style.display = 'none';
            const targetElement = document.getElementById(targetPage + 'Page');
            if (targetElement) {
                targetElement.style.display = '';
            }
        }

        if (targetPage !== 'dashboard' && window.pageManager) {
            this.renderPageContent(targetPage);
        }
    }

    handleProfilePhotoUpload(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const preview = document.getElementById('profileImagePreview');
            if (preview) {
                preview.src = reader.result;
            }
            window.userProfile.photo = reader.result;
        };
        reader.readAsDataURL(file);
    }

    saveProfileDetails(e) {
        e.preventDefault();
        window.userProfile.name = document.getElementById('profileNameInput').value.trim();
        window.userProfile.email = document.getElementById('profileEmailInput').value.trim();
        window.userProfile.title = document.getElementById('profileTitleInput').value.trim();
        window.userProfile.company = document.getElementById('profileCompanyInput').value.trim();
        window.userProfile.phone = document.getElementById('profilePhoneInput').value.trim();
        window.userProfile.country = document.getElementById('profileCountryInput').value.trim();
        window.userProfile.bio = document.getElementById('profileBioInput').value.trim();

        const profileLabel = document.querySelector('.user-profile span');
        if (profileLabel) {
            profileLabel.textContent = window.userProfile.name;
        }

        window.notificationManager.show({
            type: 'success',
            title: 'Profile Saved',
            message: 'Your profile details have been updated.'
        });
    }

    populateOrderFormFields() {
        const existingSelect = document.getElementById('existingCustomerSelect');
        const productSelect = document.getElementById('productSelect');

        if (existingSelect && window.mockData && window.mockData.customers) {
            existingSelect.innerHTML = window.mockData.customers
                .slice(0, 50)
                .map(customer => `<option value="${customer.name}">${customer.name}</option>`)
                .join('');
        }

        if (productSelect && window.mockData && window.mockData.products) {
            productSelect.innerHTML = window.mockData.products
                .map(product => `<option value="${product.name}">${product.name}</option>`)
                .join('');
        }

        this.toggleCustomerFields();
    }

    toggleCustomerFields() {
        const customerType = document.getElementById('customerTypeSelect').value;
        const existingWrapper = document.querySelector('.existing-customer-field');
        const newWrapper = document.querySelector('.new-customer-field');

        if (customerType === 'existing') {
            if (existingWrapper) existingWrapper.style.display = '';
            if (newWrapper) newWrapper.style.display = 'none';
            document.getElementById('customerInput').required = false;
        } else {
            if (existingWrapper) existingWrapper.style.display = 'none';
            if (newWrapper) newWrapper.style.display = '';
            document.getElementById('customerInput').required = true;
        }
    }

    fillProductRevenue() {
        const productSelect = document.getElementById('productSelect');
        const revenueInput = document.getElementById('revenueInput');

        if (!productSelect || !revenueInput) return;

        const selectedProduct = window.mockData.products.find(product => product.name === productSelect.value);
        if (selectedProduct) {
            revenueInput.value = selectedProduct.price.toFixed(2);
        }
    }

    getCountryFromRegion(region) {
        switch (region) {
            case 'US': return 'United States';
            case 'EU': return 'Europe';
            case 'Asia': return 'Asia';
            case 'India': return 'India';
            default: return 'Global';
        }
    }

    renderPageContent(page) {
        switch(page) {
            case 'sales':
                if (window.pageManager) {
                    window.pageManager.renderSalesPage();
                }
                break;
            case 'revenue':
                if (window.pageManager) {
                    window.pageManager.renderRevenuePage();
                }
                break;
            case 'customers':
                if (window.pageManager) {
                    window.pageManager.renderCustomersPage();
                }
                break;
            case 'products':
                if (window.pageManager) {
                    window.pageManager.renderProductsPage();
                }
                break;
            case 'inventory':
                if (window.pageManager) {
                    window.pageManager.renderInventoryPage();
                }
                break;
            case 'marketing':
                if (window.pageManager) {
                    window.pageManager.renderMarketingPage();
                }
                break;
            case 'reports':
                if (window.pageManager) {
                    window.pageManager.renderReportsPage();
                }
                break;
            case 'help':
                if (window.pageManager) {
                    window.pageManager.renderHelpPage();
                }
                break;
            case 'profile':
                if (window.pageManager) {
                    window.pageManager.renderProfilePage();
                }
                break;
            case 'orders':
                if (window.pageManager) {
                    window.pageManager.renderOrdersPage();
                }
                break;
            case 'settings':
                if (window.pageManager) {
                    window.pageManager.renderSettingsPage();
                }
                break;
        }
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        document.getElementById('currentTime').textContent = timeString;
    }

    loadDashboard() {
        // Load all dashboard components
        this.renderKPIs();
        this.renderCharts();
        this.renderTable();
        this.renderInsights();
    }

    applyFilters() {
        // Apply filters to all components
        this.renderKPIs();
        this.renderCharts();
        this.renderTable();

        window.notificationManager.show({
            type: 'info',
            title: 'Filters Applied',
            message: 'Dashboard updated with new filters'
        });
    }

    filterTable(searchTerm) {
        const rows = document.querySelectorAll('#ordersTable tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
        });
    }

    sortTable(sortBy) {
        // Simple sort implementation
        const tbody = document.querySelector('#ordersTable tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));

        rows.sort((a, b) => {
            let aVal, bVal;

            switch (sortBy) {
                case 'date':
                    aVal = new Date(a.cells[2].textContent);
                    bVal = new Date(b.cells[2].textContent);
                    return bVal - aVal;
                case 'revenue':
                    aVal = parseFloat(a.cells[4].textContent.replace('₹', '').replace(/,/g, ''));
                    bVal = parseFloat(b.cells[4].textContent.replace('₹', '').replace(/,/g, ''));
                    return bVal - aVal;
                case 'status':
                    aVal = a.cells[3].textContent;
                    bVal = b.cells[3].textContent;
                    return aVal.localeCompare(bVal);
                default:
                    return 0;
            }
        });

        rows.forEach(row => tbody.appendChild(row));
    }

    changePage(direction) {
        // Simple pagination (would need more implementation for full functionality)
        window.notificationManager.show({
            type: 'info',
            title: 'Pagination',
            message: `Moving to ${direction > 0 ? 'next' : 'previous'} page`
        });
    }

    expandChart(chartContainer) {
        const isExpanded = chartContainer.classList.contains('expanded');

        if (isExpanded) {
            chartContainer.classList.remove('expanded');
            chartContainer.style.gridColumn = '';
        } else {
            // Remove expanded class from other charts
            document.querySelectorAll('.chart-container.expanded').forEach(container => {
                container.classList.remove('expanded');
                container.style.gridColumn = '';
            });

            chartContainer.classList.add('expanded');
            chartContainer.style.gridColumn = '1 / -1';
        }
    }

    handleOrderFormSubmit(e) {
        e.preventDefault();

        const customerType = document.getElementById('customerTypeSelect').value;
        const selectedCustomer = document.getElementById('existingCustomerSelect').value;
        const newCustomerName = document.getElementById('customerInput').value.trim();
        const customerName = customerType === 'existing' ? selectedCustomer : newCustomerName;

        const selectedProductName = document.getElementById('productSelect').value;
        const revenueValue = parseFloat(document.getElementById('revenueInput').value);
        const selectedProduct = window.mockData.products.find(product => product.name === selectedProductName);

        const order = {
            id: document.getElementById('orderIdInput').value.trim(),
            customer: customerName,
            product: selectedProductName,
            date: document.getElementById('dateInput').value,
            status: document.getElementById('statusInput').value,
            region: document.getElementById('regionInput').value,
            revenue: !Number.isNaN(revenueValue) && revenueValue > 0 ? revenueValue : (selectedProduct ? selectedProduct.price : 0),
            paymentMethod: 'Manual Entry',
            profit: 0
        };

        if (!order.id || !order.customer || !order.date || !order.product) {
            window.notificationManager.show({
                type: 'error',
                title: 'Missing Information',
                message: 'Please fill in all required fields to add the order.'
            });
            return;
        }

        if (selectedProduct) {
            selectedProduct.stock = Math.max(0, selectedProduct.stock - 1);
            selectedProduct.sales = (selectedProduct.sales || 0) + 1;
            order.revenue = order.revenue || selectedProduct.price;
        }

        order.profit = Math.round(order.revenue * 0.3 * 100) / 100;

        const customer = window.mockData.customers.find(c => c.name === customerName);

        if (customerType === 'existing' && !customer) {
            window.notificationManager.show({
                type: 'error',
                title: 'Customer Not Found',
                message: 'The selected existing customer does not exist.'
            });
            return;
        }

        if (customerType === 'existing') {
            customer.lifetimeValue = (customer.lifetimeValue || 0) + order.revenue;
            customer.purchaseFrequency = (customer.purchaseFrequency || 0) + 1;
            customer.country = customer.country || this.getCountryFromRegion(order.region);
            customer.orders = customer.orders || [];
            customer.orders.push(order);
        } else {
            window.mockData.customers.unshift({
                name: customerName,
                country: this.getCountryFromRegion(order.region),
                lifetimeValue: order.revenue,
                retentionScore: 78,
                purchaseFrequency: 1,
                orders: [order]
            });
        }

        if (window.tableManager) {
            window.tableManager.addOrder(order);
        }

        if (window.pageManager) {
            window.pageManager.renderCustomersPage();
            window.pageManager.renderProductsPage();
            window.pageManager.renderOrdersPage();
            window.pageManager.renderInventoryPage();
        }

        if (window.insightsManager) {
            window.insightsManager.render();
        }

        // Refresh dashboard KPIs and charts to reflect new order
        if (window.kpiManager) {
            window.kpiManager.render();
        }
        if (window.chartManager) {
            window.chartManager.render();
        }

        document.getElementById('orderForm').reset();
        this.populateOrderFormFields();
        this.toggleCustomerFields();

        window.notificationManager.show({
            type: 'success',
            title: 'Order Added',
            message: 'Your new order has been added and customer history has been updated.'
        });
    }

    handleXlsDownload() {
        if (window.tableManager) {
            window.tableManager.exportToExcel();
        } else if (window.filterManager) {
            window.filterManager.exportFilteredData();
        }
    }

    handleResize() {
        // Handle responsive behavior
        const width = window.innerWidth;

        if (width <= 768) {
            // Mobile: collapse sidebar by default
            if (!this.sidebarCollapsed) {
                this.toggleSidebar();
            }
        } else {
            // Desktop: restore sidebar state
            const savedState = localStorage.getItem('sidebarCollapsed') === 'true';
            if (savedState !== this.sidebarCollapsed) {
                this.toggleSidebar();
            }
        }
    }

    // Placeholder methods for components that will be implemented in other files
    renderKPIs() {
        if (window.kpiManager) {
            window.kpiManager.render();
        }
    }

    renderCharts() {
        if (window.chartManager) {
            window.chartManager.render();
        }
    }

    renderTable() {
        if (window.tableManager) {
            window.tableManager.render();
        }
    }

    renderInsights() {
        if (window.insightsManager) {
            window.insightsManager.render();
        }
    }
}

window.userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    title: 'Operations Manager',
    company: 'EcomAnalytics',
    phone: '+1 234 567 8900',
    country: 'United States',
    bio: 'I lead growth and operations for the e-commerce dashboard, helping teams make better decisions with real-time data.',
    photo: 'assets/images/avatar.svg'
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new EcommerceDashboard();
});