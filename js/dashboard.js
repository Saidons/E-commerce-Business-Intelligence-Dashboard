// KPI Dashboard Manager
class KPIManager {
    constructor() {
        this.kpiContainer = document.getElementById('kpiGrid');
        this.kpis = [
            {
                id: 'totalRevenue',
                title: 'Total Revenue',
                value: 0,
                format: 'currency',
                icon: 'fas fa-dollar-sign',
                color: 'var(--primary-color)',
                trend: '+12.5%'
            },
            {
                id: 'totalProfit',
                title: 'Net Profit',
                value: 0,
                format: 'currency',
                icon: 'fas fa-chart-line',
                color: 'var(--success-color)',
                trend: '+8.2%'
            },
            {
                id: 'totalOrders',
                title: 'Orders',
                value: 0,
                format: 'number',
                icon: 'fas fa-shopping-cart',
                color: 'var(--secondary-color)',
                trend: '+15.3%'
            },
            {
                id: 'averageOrderValue',
                title: 'Avg Order Value',
                value: 0,
                format: 'currency',
                icon: 'fas fa-calculator',
                color: 'var(--accent-color)',
                trend: '+5.7%'
            },
            {
                id: 'conversionRate',
                title: 'Conversion Rate',
                value: 0,
                format: 'percentage',
                icon: 'fas fa-bullseye',
                color: 'var(--warning-color)',
                trend: '-2.1%'
            },
            {
                id: 'customerRetention',
                title: 'Customer Retention',
                value: 0,
                format: 'percentage',
                icon: 'fas fa-users',
                color: 'var(--primary-color)',
                trend: '+3.8%'
            }
        ];
    }

    render() {
        this.updateKPIData();
        this.kpiContainer.innerHTML = '';

        this.kpis.forEach((kpi, index) => {
            const kpiCard = this.createKPICard(kpi, index);
            this.kpiContainer.appendChild(kpiCard);
        });

        // Animate cards
        setTimeout(() => {
            document.querySelectorAll('.kpi-card').forEach(card => {
                card.classList.add('animate-fade-in');
            });
        }, 100);
    }

    updateKPIData() {
        const data = window.mockData;
        const filteredOrders = this.getFilteredOrders();

        // Calculate KPIs from filtered data
        const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.revenue, 0);
        const totalProfit = filteredOrders.reduce((sum, order) => sum + order.profit, 0);
        const totalOrders = filteredOrders.length;
        const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        // Update KPI values
        this.kpis.find(k => k.id === 'totalRevenue').value = totalRevenue;
        this.kpis.find(k => k.id === 'totalProfit').value = totalProfit;
        this.kpis.find(k => k.id === 'totalOrders').value = totalOrders;
        this.kpis.find(k => k.id === 'averageOrderValue').value = averageOrderValue;
        this.kpis.find(k => k.id === 'conversionRate').value = data.kpis.conversionRate;
        this.kpis.find(k => k.id === 'customerRetention').value = data.kpis.customerRetention;

        // Update trends (mock data for now)
        this.updateTrends();
    }

    getFilteredOrders() {
        let orders = window.mockData.orders;

        // Apply region filter
        if (window.dashboard && window.dashboard.currentFilters && window.dashboard.currentFilters.region !== 'all') {
            orders = orders.filter(order => order.region.toLowerCase() === window.dashboard.currentFilters.region);
        }

        // Apply date filter
        const days = this.getDaysFromRange(window.dashboard && window.dashboard.currentFilters ? window.dashboard.currentFilters.dateRange : '30d');
        if (days > 0) {
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - days);
            orders = orders.filter(order => new Date(order.date) >= cutoffDate);
        }

        return orders;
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

    updateTrends() {
        // Mock trend calculations
        this.kpis.forEach(kpi => {
            const change = (Math.random() - 0.3) * 20; // -6% to +14%
            const isPositive = change >= 0;
            kpi.trend = `${isPositive ? '+' : ''}${change.toFixed(1)}%`;
            kpi.trendClass = isPositive ? 'positive' : 'negative';
        });
    }

    createKPICard(kpi, index) {
        const card = document.createElement('div');
        card.className = 'kpi-card';
        card.style.animationDelay = `${index * 0.1}s`;

        const formattedValue = this.formatValue(kpi.value, kpi.format);

        card.innerHTML = `
            <div class="kpi-header">
                <span class="kpi-title">${kpi.title}</span>
                <div class="kpi-icon" style="background: linear-gradient(135deg, ${kpi.color}, ${this.adjustColor(kpi.color, -20)})">
                    <i class="${kpi.icon}"></i>
                </div>
            </div>
            <div class="kpi-value" data-target="${kpi.value}">${formattedValue}</div>
            <div class="kpi-change ${kpi.trendClass || (kpi.trend.startsWith('+') ? 'positive' : 'negative')}">
                <i class="fas fa-arrow-${kpi.trend.startsWith('+') ? 'up' : 'down'}"></i>
                ${kpi.trend}
            </div>
        `;

        // Animate counter
        this.animateCounter(card.querySelector('.kpi-value'), kpi.value, kpi.format);

        return card;
    }

    formatValue(value, format) {
        switch (format) {
            case 'currency':
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(value);
            case 'percentage':
                return `${value.toFixed(1)}%`;
            case 'number':
            default:
                return new Intl.NumberFormat('en-US').format(Math.round(value));
        }
    }

    animateCounter(element, target, format) {
        const start = 0;
        const duration = 1500;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = start + (target - start) * easeOutQuart;

            element.textContent = this.formatValue(current, format);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    adjustColor(color, amount) {
        // Simple color adjustment for gradient
        if (color.startsWith('var(')) {
            return color; // Skip CSS variables
        }

        // For hex colors, darken/lighten
        if (color.startsWith('#')) {
            const num = parseInt(color.slice(1), 16);
            const r = Math.max(0, Math.min(255, (num >> 16) + amount));
            const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
            const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
            return `rgb(${r}, ${g}, ${b})`;
        }

        return color;
    }
}

// Initialize KPI Manager
window.kpiManager = new KPIManager();