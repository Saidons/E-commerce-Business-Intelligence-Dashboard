// UI Manager
class UIManager {
    constructor() {
        this.sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        this.init();
    }

    init() {
        this.setupSidebar();
        this.setupNavbar();
        this.setupResponsiveBehavior();
        this.setupKeyboardShortcuts();
        this.setupScrollEffects();
    }

    setupSidebar() {
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.getElementById('sidebarToggle');
        const mainContent = document.querySelector('.main-content');

        // Set initial state
        if (this.sidebarCollapsed) {
            sidebar.classList.add('collapsed');
            mainContent.style.marginLeft = '80px';
        }

        // Toggle functionality
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Close sidebar on mobile when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                const sidebar = document.getElementById('sidebar');
                const toggleBtn = document.getElementById('sidebarToggle');

                if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                    this.collapseSidebar();
                }
            }
        });
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');

        this.sidebarCollapsed = !this.sidebarCollapsed;

        if (this.sidebarCollapsed) {
            sidebar.classList.add('collapsed');
            mainContent.style.marginLeft = '80px';
        } else {
            sidebar.classList.remove('collapsed');
            mainContent.style.marginLeft = '280px';
        }

        localStorage.setItem('sidebarCollapsed', this.sidebarCollapsed);

        // Notify other components
        this.handleSidebarToggle();
    }

    collapseSidebar() {
        if (!this.sidebarCollapsed) {
            this.toggleSidebar();
        }
    }

    expandSidebar() {
        if (this.sidebarCollapsed) {
            this.toggleSidebar();
        }
    }

    handleSidebarToggle() {
        // Adjust chart sizes if needed
        if (window.chartManager) {
            setTimeout(() => {
                window.chartManager.createCharts();
            }, 300);
        }
    }

    setupNavbar() {
        // Search functionality
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.addEventListener('focus', () => {
                this.showSearchDropdown();
            });

            searchInput.addEventListener('blur', () => {
                setTimeout(() => this.hideSearchDropdown(), 150);
            });

            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        // Notification dropdown
        const notificationBtn = document.querySelector('.notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                this.toggleNotificationDropdown();
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

    showSearchDropdown() {
        let dropdown = document.querySelector('.search-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.className = 'search-dropdown';
            dropdown.innerHTML = `
                <div class="search-results">
                    <div class="search-section">
                        <h4>Quick Actions</h4>
                        <div class="search-item" data-action="export">Export Data</div>
                        <div class="search-item" data-action="reset">Reset Filters</div>
                        <div class="search-item" data-action="refresh">Refresh Dashboard</div>
                    </div>
                    <div class="search-section">
                        <h4>Recent Searches</h4>
                        <div class="search-item">Revenue trends</div>
                        <div class="search-item">Customer analytics</div>
                        <div class="search-item">Product performance</div>
                    </div>
                </div>
            `;

            document.querySelector('.search-bar').appendChild(dropdown);

            // Add event listeners to search items
            dropdown.querySelectorAll('.search-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.handleSearchAction(item.dataset.action || item.textContent);
                });
            });
        }

        dropdown.style.display = 'block';
    }

    hideSearchDropdown() {
        const dropdown = document.querySelector('.search-dropdown');
        if (dropdown) {
            dropdown.style.display = 'none';
        }
    }

    handleSearch(query) {
        const dropdown = document.querySelector('.search-dropdown');
        if (!dropdown) return;

        const items = dropdown.querySelectorAll('.search-item');
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query.toLowerCase()) ? 'block' : 'none';
        });
    }

    handleSearchAction(action) {
        switch (action) {
            case 'export':
                if (window.filterManager) {
                    window.filterManager.exportFilteredData();
                }
                break;
            case 'reset':
                if (window.filterManager) {
                    window.filterManager.resetFilters();
                }
                break;
            case 'refresh':
                window.location.reload();
                break;
            default:
                // Handle search query
                window.notificationManager.show({
                    type: 'info',
                    title: 'Search',
                    message: `Searching for: ${action}`
                });
        }

        this.hideSearchDropdown();
    }

    toggleNotificationDropdown() {
        let dropdown = document.querySelector('.notification-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.className = 'notification-dropdown';
            dropdown.innerHTML = `
                <div class="dropdown-header">
                    <h4>Notifications</h4>
                    <button class="mark-all-read">Mark all read</button>
                </div>
                <div class="notification-list">
                    <div class="notification-item unread">
                        <div class="notification-icon">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <div class="notification-content">
                            <div class="notification-title">Revenue Alert</div>
                            <div class="notification-message">Revenue exceeded target by 15%</div>
                            <div class="notification-time">2 hours ago</div>
                        </div>
                    </div>
                    <div class="notification-item">
                        <div class="notification-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="notification-content">
                            <div class="notification-title">New Customers</div>
                            <div class="notification-message">25 new customers this week</div>
                            <div class="notification-time">1 day ago</div>
                        </div>
                    </div>
                    <div class="notification-item">
                        <div class="notification-icon">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="notification-content">
                            <div class="notification-title">Low Inventory</div>
                            <div class="notification-message">Wireless Headphones stock is low</div>
                            <div class="notification-time">2 days ago</div>
                        </div>
                    </div>
                </div>
            `;

            document.querySelector('.navbar-right').appendChild(dropdown);

            // Add event listeners
            const markAllRead = dropdown.querySelector('.mark-all-read');
            markAllRead.addEventListener('click', () => {
                this.markAllNotificationsRead();
            });
        } else {
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        }
    }

    markAllNotificationsRead() {
        const unreadItems = document.querySelectorAll('.notification-item.unread');
        unreadItems.forEach(item => {
            item.classList.remove('unread');
        });

        // Update notification badge
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            badge.style.display = 'none';
        }

        window.notificationManager.show({
            type: 'success',
            title: 'Notifications',
            message: 'All notifications marked as read'
        });
    }

    toggleTheme() {
        // This is handled by the main app, but we can add UI feedback here
        const themeIcon = document.getElementById('themeToggle').querySelector('i');
        themeIcon.style.transform = 'rotate(180deg)';

        setTimeout(() => {
            themeIcon.style.transform = 'rotate(0deg)';
        }, 300);
    }

    setupResponsiveBehavior() {
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Initial check
        this.handleResize();
    }

    handleResize() {
        const width = window.innerWidth;

        if (width <= 768) {
            // Mobile behavior
            this.collapseSidebar();
            this.setupMobileGestures();
        } else {
            // Desktop behavior
            this.restoreSidebarState();
        }
    }

    setupMobileGestures() {
        // Add swipe gestures for mobile
        let startX = 0;
        let startY = 0;

        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        document.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;

            // Swipe from left edge to open sidebar
            if (startX < 20 && diffX < -50 && Math.abs(diffY) < 50) {
                this.expandSidebar();
            }

            // Swipe right to close sidebar
            if (diffX > 50 && Math.abs(diffY) < 50) {
                this.collapseSidebar();
            }
        });
    }

    restoreSidebarState() {
        const savedState = localStorage.getItem('sidebarCollapsed') === 'true';
        if (savedState !== this.sidebarCollapsed) {
            this.sidebarCollapsed = savedState;
            this.handleSidebarToggle();
        }
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + B: Toggle sidebar
            if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
                e.preventDefault();
                this.toggleSidebar();
            }

            // Ctrl/Cmd + K: Focus search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.querySelector('.search-bar input');
                if (searchInput) {
                    searchInput.focus();
                }
            }

            // Escape: Close dropdowns
            if (e.key === 'Escape') {
                this.hideSearchDropdown();
                this.hideUserDropdown();
                const notificationDropdown = document.querySelector('.notification-dropdown');
                if (notificationDropdown) {
                    notificationDropdown.style.display = 'none';
                }
            }
        });
    }

    setupScrollEffects() {
        // Add scroll effects to navbar
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down - hide navbar
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up - show navbar
                navbar.style.transform = 'translateY(0)';
            }

            lastScrollTop = scrollTop;
        });

        // Add scroll progress indicator
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            z-index: 1001;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // Utility methods
    showLoadingSpinner(element) {
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.innerHTML = '<div class="spinner"></div>';
        element.appendChild(spinner);
    }

    hideLoadingSpinner(element) {
        const spinner = element.querySelector('.loading-spinner');
        if (spinner) {
            spinner.remove();
        }
    }

    addRippleEffect(element) {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.className = 'ripple-effect';
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;

            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
}

// Add ripple effect styles
const rippleStyles = `
@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);

// Initialize UI Manager
window.uiManager = new UIManager();