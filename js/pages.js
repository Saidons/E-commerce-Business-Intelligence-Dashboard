// Page Manager - Handles different page content
class PageManager {
    constructor() {
        this.charts = {};
        this.currentPage = 'dashboard';
        this.ordersPageListenersInit = false;
        this.productsPageListenersInit = false;
        this.productFormOriginalName = null;
    }

    renderSalesPage() {
        const canvas1 = document.getElementById('salesPerformanceChart');
        const canvas2 = document.getElementById('monthlySalesChart');

        if (canvas1.getContext) {
            if (this.charts.salesPerformance) this.charts.salesPerformance.destroy();
            this.charts.salesPerformance = new Chart(canvas1, {
                type: 'bar',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                    datasets: [{
                        label: 'Sales Revenue',
                        data: [12000, 15000, 13000, 18000],
                        backgroundColor: 'rgba(99, 102, 241, 0.8)',
                        borderColor: 'rgb(99, 102, 241)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }

        if (canvas2.getContext) {
            if (this.charts.monthlySales) this.charts.monthlySales.destroy();
            this.charts.monthlySales = new Chart(canvas2, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Monthly Sales',
                        data: [35000, 42000, 38000, 45000, 52000, 48000],
                        borderColor: 'rgb(6, 182, 212)',
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'top' }
                    }
                }
            });
        }
    }

    renderRevenuePage() {
        const canvas1 = document.getElementById('revenueRegionChart');
        const canvas2 = document.getElementById('profitMarginChart');

        if (canvas1.getContext) {
            if (this.charts.revenueRegion) this.charts.revenueRegion.destroy();
            this.charts.revenueRegion = new Chart(canvas1, {
                type: 'doughnut',
                data: {
                    labels: ['North America', 'Europe', 'Asia', 'South America'],
                    datasets: [{
                        data: [45, 25, 20, 10],
                        backgroundColor: [
                            'rgba(99, 102, 241, 0.8)',
                            'rgba(6, 182, 212, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(16, 185, 129, 0.8)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom' }
                    }
                }
            });
        }

        if (canvas2.getContext) {
            if (this.charts.profitMargin) this.charts.profitMargin.destroy();
            this.charts.profitMargin = new Chart(canvas2, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Profit Margin %',
                        data: [28, 32, 30, 35, 38, 36],
                        borderColor: 'rgb(16, 185, 129)',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'top' }
                    }
                }
            });
        }
    }

    renderCustomersPage() {
        const tbody = document.querySelector('#customersTable tbody');
        tbody.innerHTML = '';

        window.mockData.customers.slice(0, 15).forEach((customer, index) => {
            const row = document.createElement('tr');
            const purchases = customer.orders ? customer.orders.length : customer.purchaseFrequency;
            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.country}</td>
                <td>₹${(customer.lifetimeValue || 0).toFixed(2)}</td>
                <td><span class="retention-badge">${customer.retentionScore}%</span></td>
                <td>${purchases}</td>
            `;
            row.style.animationDelay = `${index * 0.05}s`;
            row.classList.add('animate-fade-in');
            tbody.appendChild(row);
        });

        // Search functionality
        document.getElementById('customersSearch').addEventListener('input', (e) => {
            this.filterCustomersTable(e.target.value);
        });
    }

    filterCustomersTable(query) {
        const rows = document.querySelectorAll('#customersTable tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query.toLowerCase()) ? '' : 'none';
        });
    }

    renderProductsPage() {
        const tbody = document.querySelector('#productsTable tbody');
        tbody.innerHTML = '';

        window.mockData.products.slice(0, 15).forEach((product, index) => {
            const row = document.createElement('tr');
            const returnRatePercent = (product.returnRate * 100).toFixed(1);
            const stockClass = product.stock <= 10 ? 'low' : product.stock <= 30 ? 'warning' : 'high';
            row.innerHTML = `
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td><input class="stock-input ${stockClass}" type="number" min="0" value="${product.stock}" data-product-name="${product.name}"></td>
                <td>${product.sales}</td>
                <td>₹${product.price.toFixed(2)}</td>
                <td>${returnRatePercent}%</td>
                <td><button class="product-edit-btn settings-btn secondary" data-product-name="${product.name}"><i class="fas fa-edit"></i> Edit</button></td>
            `;
            row.style.animationDelay = `${index * 0.05}s`;
            row.classList.add('animate-fade-in');
            tbody.appendChild(row);
        });

        const stockInputs = document.querySelectorAll('.stock-input');
        stockInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const productName = e.target.dataset.productName;
                const newStock = parseInt(e.target.value, 10);
                const product = window.mockData.products.find(p => p.name === productName);
                if (product && !Number.isNaN(newStock)) {
                    product.stock = Math.max(0, newStock);
                    const stockClass = product.stock <= 10 ? 'low' : product.stock <= 30 ? 'warning' : 'high';
                    input.classList.remove('low', 'warning', 'high');
                    input.classList.add(stockClass);

                    if (window.pageManager) {
                        window.pageManager.renderInventoryPage();
                    }

                    window.notificationManager.show({
                        type: product.stock <= 10 ? 'error' : product.stock <= 30 ? 'warning' : 'success',
                        title: 'Stock Updated',
                        message: `${product.name} stock updated to ${product.stock}`
                    });

                    if (product.stock <= 30) {
                        window.notificationManager.show({
                            type: product.stock <= 10 ? 'error' : 'warning',
                            title: 'Low Stock Alert',
                            message: `${product.name} is ${product.stock <= 10 ? 'critically low' : 'running low'} on stock.`
                        });
                    }
                }
            });
        });

        const editButtons = document.querySelectorAll('.product-edit-btn');
        editButtons.forEach(btn => {
            btn.addEventListener('click', () => this.populateProductForm(btn.dataset.productName));
        });

        if (!this.productsPageListenersInit) {
            document.getElementById('productsSearch').addEventListener('input', (e) => {
                this.filterProductsTable(e.target.value);
            });
            document.getElementById('saveProductBtn').addEventListener('click', () => this.saveProductForm());
            document.getElementById('cancelProductEditBtn').addEventListener('click', () => this.clearProductForm());
            this.productsPageListenersInit = true;
        }

        const lowStockProducts = window.mockData.products.filter(product => product.stock <= 30);
        if (lowStockProducts.length) {
            const criticalCount = lowStockProducts.filter(product => product.stock <= 10).length;
            const warningCount = lowStockProducts.length - criticalCount;
            window.notificationManager.show({
                type: criticalCount ? 'error' : 'warning',
                title: 'Low Stock Alert',
                message: criticalCount
                    ? `${criticalCount} product(s) critically low on stock.`
                    : `${warningCount} product(s) running low on stock.`
            });
        }
    }

    filterProductsTable(query) {
        const rows = document.querySelectorAll('#productsTable tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query.toLowerCase()) ? '' : 'none';
        });
    }

    renderInventoryPage() {
        const canvas = document.getElementById('inventoryChart');

        if (canvas.getContext) {
            if (this.charts.inventory) this.charts.inventory.destroy();

            const categories = {};
            window.mockData.products.forEach(product => {
                if (!categories[product.category]) {
                    categories[product.category] = 0;
                }
                categories[product.category] += product.stock;
            });

            this.charts.inventory = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: Object.keys(categories),
                    datasets: [{
                        label: 'Stock Level',
                        data: Object.values(categories),
                        backgroundColor: 'rgba(6, 182, 212, 0.8)',
                        borderColor: 'rgb(6, 182, 212)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }

        // Render low stock items
        const lowStockList = document.getElementById('lowStockList');
        lowStockList.innerHTML = '';

        const lowStockItems = window.mockData.products.filter(p => p.stock < 50);

        if (lowStockItems.length === 0) {
            lowStockList.innerHTML = '<p style="color: var(--success-color);"><i class="fas fa-check-circle"></i> All items are well-stocked</p>';
        } else {
            lowStockItems.forEach(item => {
                const alertClass = item.stock < 20 ? 'critical' : 'warning';
                const div = document.createElement('div');
                div.className = `low-stock-item ${alertClass}`;
                div.innerHTML = `
                    <div>
                        <strong>${item.name}</strong>
                        <p style="font-size: 0.875rem; color: var(--text-secondary);">${item.category}</p>
                    </div>
                    <div style="text-align: right;">
                        <strong>${item.stock} units</strong>
                        <p style="font-size: 0.875rem; color: var(--text-secondary);">In stock</p>
                    </div>
                `;
                lowStockList.appendChild(div);
            });
        }
    }

    renderMarketingPage() {
        const canvas = document.getElementById('campaignROIChart');

        if (canvas.getContext) {
            if (this.charts.campaignROI) this.charts.campaignROI.destroy();
            this.charts.campaignROI = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: window.mockData.marketing.map(m => m.source),
                    datasets: [{
                        label: 'ROI (%)',
                        data: window.mockData.marketing.map(m => m.roi),
                        backgroundColor: [
                            'rgba(99, 102, 241, 0.8)',
                            'rgba(6, 182, 212, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(16, 185, 129, 0.8)',
                            'rgba(239, 68, 68, 0.8)',
                            'rgba(147, 51, 234, 0.8)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }

        // Render marketing table
        const tbody = document.querySelector('#marketingTable tbody');
        tbody.innerHTML = '';

        window.mockData.marketing.forEach((campaign, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${campaign.source}</td>
                <td>${campaign.traffic.toLocaleString()}</td>
                <td>${campaign.conversions}</td>
                <td><span style="color: var(--success-color); font-weight: 600;">${campaign.roi.toFixed(1)}x</span></td>
                <td>₹${campaign.revenue.toLocaleString()}</td>
            `;
            row.style.animationDelay = `${index * 0.05}s`;
            row.classList.add('animate-fade-in');
            tbody.appendChild(row);
        });
    }

    renderReportsPage() {
        const reportBtns = document.querySelectorAll('.report-btn');
        reportBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.downloadReport(e.target.closest('.report-card').querySelector('h3').textContent);
            });
        });
    }

    renderHelpPage() {
        // Help page content is static and already present in HTML
    }

    renderProfilePage() {
        const profile = window.userProfile || {};
        const profileImage = document.getElementById('profileImagePreview');
        if (profileImage) {
            profileImage.src = profile.photo || 'assets/images/avatar.svg';
        }

        const setInput = (id, value) => {
            const input = document.getElementById(id);
            if (input) input.value = value || '';
        };

        setInput('profileNameInput', profile.name);
        setInput('profileEmailInput', profile.email);
        setInput('profileTitleInput', profile.title);
        setInput('profileCompanyInput', profile.company);
        setInput('profilePhoneInput', profile.phone);
        setInput('profileCountryInput', profile.country);
        setInput('profileBioInput', profile.bio);
    }

    downloadReport(reportType) {
        const rows = [
            ['Report', reportType],
            ['Date', new Date().toLocaleDateString()],
            [],
            ['Metric', 'Value']
        ];

        const reportRows = window.mockData.orders.slice(0, 10).map(order => [
            order.id,
            order.customer,
            order.product || 'N/A',
            `₹${order.revenue.toFixed(2)}`,
            order.region
        ]);

        const lines = [];
        lines.push(['Report Type', reportType].join('\t'));
        lines.push(['Generated On', new Date().toLocaleString()].join('\t'));
        lines.push([]);
        lines.push(['Order ID', 'Customer', 'Product', 'Revenue', 'Region'].join('\t'));
        reportRows.forEach(rowValues => {
            lines.push(rowValues.join('\t'));
        });

        const xlsContent = '\uFEFF' + lines.join('\r\n');
        const blob = new Blob([xlsContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${reportType.toLowerCase().replace(/\s+/g, '-')}-report-${new Date().toISOString().split('T')[0]}.xls`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        window.notificationManager.show({
            type: 'success',
            title: 'Download Started',
            message: `${reportType} report is downloading now.`
        });
    }

    renderOrdersPage() {
        const tbody = document.querySelector('#allOrdersTable tbody');
        const pageInfo = document.getElementById('allOrdersPageInfo');
        const prevBtn = document.getElementById('allOrdersPrevPage');
        const nextBtn = document.getElementById('allOrdersNextPage');

        this.currentOrderPage = 1;
        this.itemsPerPage = 10;

        const renderOrderTable = () => {
            const startIndex = (this.currentOrderPage - 1) * this.itemsPerPage;
            const endIndex = startIndex + this.itemsPerPage;
            const pageData = window.mockData.orders.slice(startIndex, endIndex);
            const totalPages = Math.ceil(window.mockData.orders.length / this.itemsPerPage);

            tbody.innerHTML = '';

            pageData.forEach((order, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.customer}</td>
                    <td>${order.product || '—'}</td>
                    <td>${new Date(order.date).toLocaleDateString()}</td>
                    <td><span class="status-badge ${order.status}">${order.status}</span></td>
                    <td>₹${order.revenue.toFixed(2)}</td>
                    <td>${order.region}</td>
                    <td><button class="order-edit-btn settings-btn secondary" data-order-id="${order.id}"><i class="fas fa-edit"></i> Edit</button></td>
                `;
                row.style.animationDelay = `${index * 0.05}s`;
                row.classList.add('animate-fade-in');
                tbody.appendChild(row);
            });

            pageInfo.textContent = `Page ${this.currentOrderPage} of ${totalPages}`;
            prevBtn.disabled = this.currentOrderPage === 1;
            nextBtn.disabled = this.currentOrderPage === totalPages;

            // Attach edit button listeners after rendering new rows
            const editButtons = document.querySelectorAll('.order-edit-btn');
            editButtons.forEach(btn => {
                btn.addEventListener('click', () => this.populateOrderEditForm(btn.dataset.orderId));
            });
        };

        renderOrderTable();

        if (!this.ordersPageListenersInit) {
            document.getElementById('allOrdersSearch').addEventListener('input', (e) => {
                this.filterOrdersTable(e.target.value);
            });

            document.getElementById('orderStatusFilter').addEventListener('change', (e) => {
                this.filterOrdersByStatus(e.target.value);
            });

            document.getElementById('saveOrderUpdateBtn').addEventListener('click', () => this.saveOrderEditChanges());
            document.getElementById('cancelOrderEditBtn').addEventListener('click', () => this.clearOrderEditForm());
            this.ordersPageListenersInit = true;
        }

        prevBtn.onclick = () => {
            if (this.currentOrderPage > 1) {
                this.currentOrderPage--;
                renderOrderTable();
            }
        };

        nextBtn.onclick = () => {
            const totalPages = Math.ceil(window.mockData.orders.length / this.itemsPerPage);
            if (this.currentOrderPage < totalPages) {
                this.currentOrderPage++;
                renderOrderTable();
            }
        };

    }

    filterOrdersTable(query) {
        const rows = document.querySelectorAll('#allOrdersTable tbody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query.toLowerCase()) ? '' : 'none';
        });
    }

    filterOrdersByStatus(status) {
        const rows = document.querySelectorAll('#allOrdersTable tbody tr');
        rows.forEach(row => {
            if (status === 'all') {
                row.style.display = '';
            } else {
                const statusText = row.querySelector('.status-badge').textContent.toLowerCase();
                row.style.display = statusText === status ? '' : 'none';
            }
        });
    }

    populateOrderEditForm(orderId) {
        const order = window.mockData.orders.find(o => o.id === orderId);
        if (!order) return;

        const editSection = document.getElementById('orderEditSection');
        editSection.style.display = '';

        const productSelect = document.getElementById('orderEditProductSelect');
        productSelect.innerHTML = window.mockData.products.map(product => `
            <option value="${product.name}">${product.name}</option>
        `).join('');

        document.getElementById('orderEditIdInput').value = order.id;
        document.getElementById('orderEditCustomerInput').value = order.customer;
        productSelect.value = order.product || window.mockData.products[0]?.name || '';
        document.getElementById('orderEditDateInput').value = order.date;
        document.getElementById('orderEditStatusInput').value = order.status;
        document.getElementById('orderEditRevenueInput').value = order.revenue.toFixed(2);
        document.getElementById('orderEditRegionInput').value = order.region;
    }

    saveOrderEditChanges() {
        const id = document.getElementById('orderEditIdInput').value;
        const order = window.mockData.orders.find(o => o.id === id);
        if (!order) return;

        const originalProductName = order.product || '';
        const newProductName = document.getElementById('orderEditProductSelect').value;
        const newRevenue = parseFloat(document.getElementById('orderEditRevenueInput').value) || 0;
        const newProduct = window.mockData.products.find(p => p.name === newProductName);
        const oldProduct = window.mockData.products.find(p => p.name === originalProductName);

        if (originalProductName && originalProductName !== newProductName && oldProduct) {
            oldProduct.stock += 1;
        }
        if (newProduct && originalProductName !== newProductName) {
            newProduct.stock = Math.max(0, newProduct.stock - 1);
            newProduct.sales = (newProduct.sales || 0) + 1;
        }

        order.customer = document.getElementById('orderEditCustomerInput').value.trim();
        order.product = newProductName;
        order.date = document.getElementById('orderEditDateInput').value;
        order.status = document.getElementById('orderEditStatusInput').value;
        order.region = document.getElementById('orderEditRegionInput').value;
        order.revenue = newRevenue;
        order.profit = Math.round(order.revenue * 0.3 * 100) / 100;

        if (window.pageManager) {
            window.pageManager.renderOrdersPage();
            window.pageManager.renderProductsPage();
            window.pageManager.renderInventoryPage();
        }

        // Refresh dashboard components to reflect order changes
        if (window.tableManager) {
            window.tableManager.render();
        }
        if (window.kpiManager) {
            window.kpiManager.render();
        }
        if (window.chartManager) {
            window.chartManager.render();
        }

        this.clearOrderEditForm();

        window.notificationManager.show({
            type: 'success',
            title: 'Order Updated',
            message: 'Order details have been updated successfully.'
        });
    }

    clearOrderEditForm() {
        document.getElementById('orderEditSection').style.display = 'none';
        document.getElementById('orderEditForm').reset();
    }

    populateProductForm(productName) {
        const product = window.mockData.products.find(p => p.name === productName);
        if (!product) return;

        this.productFormOriginalName = product.name;
        document.getElementById('productNameInput').value = product.name;
        document.getElementById('productCategoryInput').value = product.category;
        document.getElementById('productStockInput').value = product.stock;
        document.getElementById('productSalesInput').value = product.sales;
        document.getElementById('productPriceInput').value = product.price.toFixed(2);
        document.getElementById('productReturnRateInput').value = product.returnRate.toFixed(2);

        const saveButton = document.getElementById('saveProductBtn');
        saveButton.dataset.mode = 'update';
        saveButton.innerHTML = '<i class="fas fa-save"></i> Update Product';
        document.getElementById('cancelProductEditBtn').style.display = '';
    }

    saveProductForm() {
        const saveButton = document.getElementById('saveProductBtn');
        const mode = saveButton.dataset.mode || 'add';
        const name = document.getElementById('productNameInput').value.trim();
        const category = document.getElementById('productCategoryInput').value.trim();
        const stock = parseInt(document.getElementById('productStockInput').value, 10) || 0;
        const sales = parseInt(document.getElementById('productSalesInput').value, 10) || 0;
        const price = parseFloat(document.getElementById('productPriceInput').value) || 0;
        const returnRate = parseFloat(document.getElementById('productReturnRateInput').value) || 0;

        if (!name || !category) {
            window.notificationManager.show({
                type: 'error',
                title: 'Missing Product Details',
                message: 'Please provide a product name and category.'
            });
            return;
        }

        const originalName = this.productFormOriginalName || name;
        const existingIndex = window.mockData.products.findIndex(p => p.name === originalName);

        if (mode === 'add') {
            if (existingIndex !== -1) {
                window.notificationManager.show({
                    type: 'error',
                    title: 'Product Exists',
                    message: 'A product with that name already exists. Please edit it instead.'
                });
                return;
            }

            window.mockData.products.unshift({
                name,
                category,
                stock,
                sales,
                price,
                returnRate
            });

            window.notificationManager.show({
                type: 'success',
                title: 'Product Added',
                message: `${name} has been added to the product catalog.`
            });
        } else {
            if (existingIndex === -1) {
                window.notificationManager.show({
                    type: 'error',
                    title: 'Product Not Found',
                    message: 'The product selected for update could not be found.'
                });
                return;
            }

            const updatedProduct = {
                name,
                category,
                stock,
                sales,
                price,
                returnRate
            };

            window.mockData.products[existingIndex] = updatedProduct;
            window.mockData.orders.forEach(order => {
                if (order.product === originalName) {
                    order.product = name;
                }
            });

            window.notificationManager.show({
                type: 'success',
                title: 'Product Updated',
                message: `${name} has been updated successfully.`
            });
        }

        if (window.pageManager) {
            window.pageManager.renderProductsPage();
            window.pageManager.renderInventoryPage();
        }

        if (window.dashboard) {
            window.dashboard.populateOrderFormFields();
        }

        this.clearProductForm();
    }

    clearProductForm() {
        this.productFormOriginalName = null;
        const saveButton = document.getElementById('saveProductBtn');
        saveButton.dataset.mode = 'add';
        saveButton.innerHTML = '<i class="fas fa-plus"></i> Add Product';
        document.getElementById('cancelProductEditBtn').style.display = 'none';
        document.getElementById('productForm').reset();
    }

    renderSettingsPage() {
        const themeSelect = document.getElementById('themeSelect');
        const animationsToggle = document.getElementById('animationsToggle');
        const notificationsToggle = document.getElementById('notificationsToggle');
        const soundToggle = document.getElementById('soundToggle');
        const exportBtn = document.getElementById('exportDataBtn');
        const resetBtn = document.getElementById('resetDataBtn');

        // Set current values
        themeSelect.value = localStorage.getItem('theme') || 'light';

        themeSelect.addEventListener('change', (e) => {
            localStorage.setItem('theme', e.target.value);
            document.documentElement.setAttribute('data-theme', e.target.value);
            window.notificationManager.show({
                type: 'success',
                title: 'Theme Updated',
                message: `Theme changed to ${e.target.value}`
            });
        });

        animationsToggle.checked = localStorage.getItem('animationsEnabled') !== 'false';
        animationsToggle.addEventListener('change', (e) => {
            localStorage.setItem('animationsEnabled', e.target.checked);
            document.body.style.animation = e.target.checked ? '' : 'none';
        });

        notificationsToggle.addEventListener('change', (e) => {
            localStorage.setItem('notificationsEnabled', e.target.checked);
        });

        soundToggle.checked = localStorage.getItem('notificationSounds') !== 'false';
        soundToggle.addEventListener('change', (e) => {
            localStorage.setItem('notificationSounds', e.target.checked);
        });

        exportBtn.addEventListener('click', () => {
            if (window.filterManager) {
                window.filterManager.exportFilteredData();
            }
        });

        resetBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset the dashboard? This will clear all settings.')) {
                localStorage.clear();
                window.location.reload();
            }
        });
    }
}

// Initialize Page Manager
window.pageManager = new PageManager();
