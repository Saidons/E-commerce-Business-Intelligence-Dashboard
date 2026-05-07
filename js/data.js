// Mock E-commerce Data
const mockData = {
    // Orders Data
    orders: [
        {
            id: 'ORD-001',
            customer: 'Alice Johnson',
            date: '2024-01-15',
            status: 'completed',
            paymentMethod: 'Credit Card',
            region: 'US',
            revenue: 299.99,
            profit: 89.99
        },
        {
            id: 'ORD-002',
            customer: 'Bob Smith',
            date: '2024-01-14',
            status: 'pending',
            paymentMethod: 'PayPal',
            region: 'EU',
            revenue: 149.50,
            profit: 44.85
        },
        {
            id: 'ORD-003',
            customer: 'Carol Davis',
            date: '2024-01-13',
            status: 'completed',
            paymentMethod: 'Credit Card',
            region: 'US',
            revenue: 79.99,
            profit: 23.99
        },
        {
            id: 'ORD-004',
            customer: 'David Wilson',
            date: '2024-01-12',
            status: 'cancelled',
            paymentMethod: 'Bank Transfer',
            region: 'Asia',
            revenue: 0,
            profit: 0
        },
        {
            id: 'ORD-005',
            customer: 'Emma Brown',
            date: '2024-01-11',
            status: 'completed',
            paymentMethod: 'Credit Card',
            region: 'US',
            revenue: 199.99,
            profit: 59.99
        },
        {
            id: 'ORD-006',
            customer: 'Frank Miller',
            date: '2024-01-10',
            status: 'completed',
            paymentMethod: 'PayPal',
            region: 'EU',
            revenue: 349.99,
            profit: 104.99
        },
        {
            id: 'ORD-007',
            customer: 'Grace Lee',
            date: '2024-01-09',
            status: 'pending',
            paymentMethod: 'Credit Card',
            region: 'Asia',
            revenue: 89.99,
            profit: 26.99
        },
        {
            id: 'ORD-008',
            customer: 'Henry Taylor',
            date: '2024-01-08',
            status: 'completed',
            paymentMethod: 'Credit Card',
            region: 'US',
            revenue: 129.99,
            profit: 38.99
        },
        {
            id: 'ORD-009',
            customer: 'Ivy Chen',
            date: '2024-01-07',
            status: 'completed',
            paymentMethod: 'PayPal',
            region: 'EU',
            revenue: 249.99,
            profit: 74.99
        },
        {
            id: 'ORD-010',
            customer: 'Jack Anderson',
            date: '2024-01-06',
            status: 'completed',
            paymentMethod: 'Credit Card',
            region: 'US',
            revenue: 179.99,
            profit: 53.99
        },
        // Add more orders to reach 100
        ...Array.from({ length: 90 }, (_, i) => ({
            id: `ORD-${String(i + 11).padStart(3, '0')}`,
            customer: `Customer ${i + 11}`,
            date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: ['completed', 'pending', 'cancelled'][Math.floor(Math.random() * 3)],
            paymentMethod: ['Credit Card', 'PayPal', 'Bank Transfer'][Math.floor(Math.random() * 3)],
            region: ['US', 'EU', 'Asia'][Math.floor(Math.random() * 3)],
            revenue: Math.random() > 0.1 ? Math.round((Math.random() * 500 + 50) * 100) / 100 : 0,
            profit: 0 // Will be calculated
        }))
    ],

    // Customers Data
    customers: [
        {
            name: 'Alice Johnson',
            country: 'United States',
            lifetimeValue: 1299.99,
            retentionScore: 95,
            purchaseFrequency: 12
        },
        {
            name: 'Bob Smith',
            country: 'United Kingdom',
            lifetimeValue: 899.50,
            retentionScore: 87,
            purchaseFrequency: 8
        },
        {
            name: 'Carol Davis',
            country: 'Canada',
            lifetimeValue: 649.99,
            retentionScore: 92,
            purchaseFrequency: 6
        },
        {
            name: 'David Wilson',
            country: 'Australia',
            lifetimeValue: 449.99,
            retentionScore: 78,
            purchaseFrequency: 4
        },
        {
            name: 'Emma Brown',
            country: 'Germany',
            lifetimeValue: 1599.99,
            retentionScore: 96,
            purchaseFrequency: 15
        },
        // Add more customers to reach 50
        ...Array.from({ length: 45 }, (_, i) => ({
            name: `Customer ${i + 6}`,
            country: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Singapore'][Math.floor(Math.random() * 8)],
            lifetimeValue: Math.round((Math.random() * 2000 + 200) * 100) / 100,
            retentionScore: Math.floor(Math.random() * 40 + 60),
            purchaseFrequency: Math.floor(Math.random() * 20 + 1)
        }))
    ],

    // Products Data
    products: [
        {
            name: 'Wireless Headphones',
            category: 'Electronics',
            stock: 150,
            sales: 89,
            price: 199.99,
            returnRate: 0.03
        },
        {
            name: 'Smart Watch',
            category: 'Electronics',
            stock: 75,
            sales: 45,
            price: 299.99,
            returnRate: 0.05
        },
        {
            name: 'Laptop Stand',
            category: 'Accessories',
            stock: 200,
            sales: 120,
            price: 49.99,
            returnRate: 0.02
        },
        {
            name: 'Coffee Mug',
            category: 'Home & Garden',
            stock: 300,
            sales: 180,
            price: 14.99,
            returnRate: 0.01
        },
        {
            name: 'Running Shoes',
            category: 'Sports',
            stock: 100,
            sales: 65,
            price: 129.99,
            returnRate: 0.08
        },
        // Add more products to reach 40
        ...Array.from({ length: 35 }, (_, i) => ({
            name: `Product ${i + 6}`,
            category: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty'][Math.floor(Math.random() * 6)],
            stock: Math.floor(Math.random() * 300 + 50),
            sales: Math.floor(Math.random() * 200 + 10),
            price: Math.round((Math.random() * 300 + 10) * 100) / 100,
            returnRate: Math.round((Math.random() * 0.1) * 100) / 100
        }))
    ],

    // Marketing Data
    marketing: [
        {
            source: 'Google Ads',
            traffic: 15420,
            conversions: 234,
            roi: 3.2,
            clicks: 1234,
            impressions: 456789,
            cost: 2500,
            revenue: 8000
        },
        {
            source: 'Facebook Ads',
            traffic: 12890,
            conversions: 189,
            roi: 2.8,
            clicks: 987,
            impressions: 345678,
            cost: 1800,
            revenue: 5040
        },
        {
            source: 'Instagram',
            traffic: 9876,
            conversions: 145,
            roi: 3.5,
            clicks: 756,
            impressions: 234567,
            cost: 1200,
            revenue: 4200
        },
        {
            source: 'Email Marketing',
            traffic: 5432,
            conversions: 98,
            roi: 4.1,
            clicks: 432,
            impressions: 54321,
            cost: 800,
            revenue: 3280
        },
        {
            source: 'Organic Search',
            traffic: 22100,
            conversions: 345,
            roi: 5.2,
            clicks: 0,
            impressions: 0,
            cost: 0,
            revenue: 11000
        },
        {
            source: 'Direct',
            traffic: 8765,
            conversions: 123,
            roi: 6.8,
            clicks: 0,
            impressions: 0,
            cost: 0,
            revenue: 8350
        }
    ]
};

// Calculate profits for orders
mockData.orders.forEach(order => {
    if (order.revenue > 0) {
        order.profit = Math.round((order.revenue * (Math.random() * 0.4 + 0.2)) * 100) / 100; // 20-60% profit margin
    }
});

// Generate time series data for charts
function generateTimeSeries(days = 30) {
    const data = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);

        data.push({
            date: date.toISOString().split('T')[0],
            revenue: Math.round((Math.random() * 2000 + 500) * 100) / 100,
            orders: Math.floor(Math.random() * 50 + 10),
            customers: Math.floor(Math.random() * 20 + 5),
            profit: Math.round((Math.random() * 800 + 200) * 100) / 100
        });
    }

    return data;
}

mockData.timeSeries = generateTimeSeries(30);

// Generate category sales data
mockData.categorySales = [
    { category: 'Electronics', sales: 45230, percentage: 35 },
    { category: 'Clothing', sales: 32150, percentage: 25 },
    { category: 'Home & Garden', sales: 21890, percentage: 17 },
    { category: 'Books', sales: 15420, percentage: 12 },
    { category: 'Sports', sales: 12890, percentage: 10 },
    { category: 'Beauty', sales: 5432, percentage: 4 }
];

// Generate traffic sources data
mockData.trafficSources = [
    { source: 'Organic Search', visitors: 45230, percentage: 42 },
    { source: 'Direct', visitors: 32150, percentage: 30 },
    { source: 'Social Media', visitors: 12890, percentage: 12 },
    { source: 'Email', visitors: 8765, percentage: 8 },
    { source: 'Paid Ads', visitors: 5432, percentage: 5 },
    { source: 'Referral', visitors: 3215, percentage: 3 }
];

// Generate customer retention data
mockData.customerRetention = [
    { month: 'Jan', retained: 95, new: 120 },
    { month: 'Feb', retained: 92, new: 98 },
    { month: 'Mar', retained: 96, new: 145 },
    { month: 'Apr', retained: 89, new: 87 },
    { month: 'May', retained: 94, new: 132 },
    { month: 'Jun', retained: 91, new: 76 }
];

// KPI Calculations
mockData.kpis = {
    totalRevenue: mockData.orders.reduce((sum, order) => sum + order.revenue, 0),
    totalProfit: mockData.orders.reduce((sum, order) => sum + order.profit, 0),
    totalOrders: mockData.orders.length,
    averageOrderValue: 0,
    conversionRate: 3.2,
    customerRetention: 89,
    inventoryStatus: 78
};

// Calculate average order value
mockData.kpis.averageOrderValue = mockData.kpis.totalRevenue / mockData.kpis.totalOrders;

// Generate AI insights
mockData.insights = [
    {
        type: 'trend-up',
        title: 'Revenue Growth',
        message: 'Revenue increased by 12% from returning customers this month.',
        impact: 'positive'
    },
    {
        type: 'trend-down',
        title: 'Mobile Performance',
        message: 'Mobile conversions dropped by 8% compared to last week.',
        impact: 'negative'
    },
    {
        type: 'info',
        title: 'Inventory Alert',
        message: 'Low stock detected in Electronics category (under 20 units remaining).',
        impact: 'warning'
    },
    {
        type: 'trend-up',
        title: 'Customer Acquisition',
        message: 'New customer signups increased by 25% through social media campaigns.',
        impact: 'positive'
    },
    {
        type: 'info',
        title: 'Seasonal Trend',
        message: 'Holiday season sales projections indicate 40% growth potential.',
        impact: 'info'
    }
];

// Export the data
window.mockData = mockData;

// Data Persistence Layer
class DataManager {
    static getStorageKey() {
        return 'ecommerce_dashboard_data';
    }
    
    // Load data from localStorage if available, otherwise use mock data
    static loadData() {
        const savedData = localStorage.getItem(this.getStorageKey());
        if (savedData) {
            try {
                const parsedData = JSON.parse(savedData);
                // Merge saved data with mock data structure to preserve any new fields
                window.mockData = {
                    ...mockData,
                    orders: parsedData.orders || mockData.orders,
                    customers: parsedData.customers || mockData.customers,
                    products: parsedData.products || mockData.products,
                    marketing: parsedData.marketing || mockData.marketing,
                    timeSeries: parsedData.timeSeries || mockData.timeSeries,
                    categorySales: parsedData.categorySales || mockData.categorySales,
                    trafficSources: parsedData.trafficSources || mockData.trafficSources,
                    customerRetention: parsedData.customerRetention || mockData.customerRetention,
                    insights: parsedData.insights || mockData.insights,
                    kpis: parsedData.kpis || mockData.kpis
                };
                console.log('Data loaded from localStorage');
            } catch (error) {
                console.error('Error loading data from localStorage:', error);
                // Fall back to mock data if parsing fails
            }
        }
    }
    
    // Save data to localStorage
    static saveData() {
        try {
            const dataToSave = {
                orders: window.mockData.orders,
                customers: window.mockData.customers,
                products: window.mockData.products,
                marketing: window.mockData.marketing,
                timeSeries: window.mockData.timeSeries,
                categorySales: window.mockData.categorySales,
                trafficSources: window.mockData.trafficSources,
                customerRetention: window.mockData.customerRetention,
                insights: window.mockData.insights,
                kpis: window.mockData.kpis
            };
            localStorage.setItem(this.getStorageKey(), JSON.stringify(dataToSave));
            console.log('Data saved to localStorage');
        } catch (error) {
            console.error('Error saving data to localStorage:', error);
        }
    }
    
    // Clear all saved data and reset to defaults
    static resetData() {
        localStorage.removeItem(this.getStorageKey());
        // Reload the page to reset to mock data
        location.reload();
    }
}

// Load data on script initialization
DataManager.loadData();