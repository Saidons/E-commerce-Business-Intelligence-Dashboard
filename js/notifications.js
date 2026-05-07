// Notification Manager
class NotificationManager {
    constructor() {
        this.container = document.getElementById('notifications');
        this.notifications = [];
        this.maxNotifications = 5;
    }

    show(options) {
        const notification = {
            id: Date.now(),
            type: options.type || 'info',
            title: options.title || '',
            message: options.message || '',
            duration: options.duration || 5000,
            timestamp: new Date()
        };

        this.notifications.push(notification);
        this.render(notification);

        // Auto remove after duration
        if (notification.duration > 0) {
            setTimeout(() => {
                this.remove(notification.id);
            }, notification.duration);
        }

        // Limit number of notifications
        if (this.notifications.length > this.maxNotifications) {
            this.remove(this.notifications[0].id);
        }

        return notification.id;
    }

    render(notification) {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification ${notification.type}`;
        notificationElement.dataset.id = notification.id;

        notificationElement.innerHTML = `
            <div class="notification-icon">
                <i class="${this.getIconClass(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
            </div>
            <button class="notification-close" onclick="window.notificationManager.remove(${notification.id})">
                <i class="fas fa-times"></i>
            </button>
        `;

        this.container.appendChild(notificationElement);

        // Animate in
        setTimeout(() => {
            notificationElement.classList.add('show');
        }, 10);

        // Add click outside to dismiss
        notificationElement.addEventListener('click', (e) => {
            if (!e.target.closest('.notification-close')) {
                this.remove(notification.id);
            }
        });
    }

    remove(id) {
        const notificationElement = this.container.querySelector(`[data-id="${id}"]`);
        if (notificationElement) {
            notificationElement.classList.remove('show');
            notificationElement.classList.add('hide');

            setTimeout(() => {
                if (notificationElement.parentNode) {
                    notificationElement.parentNode.removeChild(notificationElement);
                }
            }, 300);
        }

        // Remove from array
        this.notifications = this.notifications.filter(n => n.id !== id);
    }

    clearAll() {
        this.notifications.forEach(notification => {
            this.remove(notification.id);
        });
    }

    getIconClass(type) {
        switch (type) {
            case 'success':
                return 'fas fa-check-circle';
            case 'error':
                return 'fas fa-exclamation-circle';
            case 'warning':
                return 'fas fa-exclamation-triangle';
            case 'info':
            default:
                return 'fas fa-info-circle';
        }
    }

    // Convenience methods
    success(title, message, duration) {
        return this.show({ type: 'success', title, message, duration });
    }

    error(title, message, duration) {
        return this.show({ type: 'error', title, message, duration });
    }

    warning(title, message, duration) {
        return this.show({ type: 'warning', title, message, duration });
    }

    info(title, message, duration) {
        return this.show({ type: 'info', title, message, duration });
    }

    // Bulk notifications
    showWelcome() {
        setTimeout(() => {
            this.success('Welcome!', 'Dashboard loaded successfully');
        }, 500);

        setTimeout(() => {
            this.info('Tip', 'Use Ctrl+B to toggle sidebar, Ctrl+K for search');
        }, 1500);
    }

    showUpdateAlert() {
        this.info('Update Available', 'New dashboard features are available. Refresh to update.');
    }

    showErrorAlert(message) {
        this.error('Error', message || 'An unexpected error occurred');
    }

    showSuccessAlert(message) {
        this.success('Success', message || 'Operation completed successfully');
    }

    // Progress notifications
    showProgress(title, message) {
        const id = this.show({
            type: 'info',
            title: title || 'Processing...',
            message: message || 'Please wait',
            duration: 0 // Don't auto-remove
        });

        return {
            update: (newMessage) => {
                const element = this.container.querySelector(`[data-id="${id}"] .notification-message`);
                if (element) {
                    element.textContent = newMessage;
                }
            },
            complete: (successMessage) => {
                this.remove(id);
                if (successMessage) {
                    this.success('Completed', successMessage);
                }
            },
            error: (errorMessage) => {
                this.remove(id);
                this.error('Failed', errorMessage);
            }
        };
    }

    // Notification queue for sequential display
    queue(notifications) {
        let index = 0;

        const showNext = () => {
            if (index < notifications.length) {
                this.show(notifications[index]);
                index++;
                setTimeout(showNext, 1000); // 1 second delay between notifications
            }
        };

        showNext();
    }

    // Persistent notifications (don't auto-remove)
    showPersistent(options) {
        return this.show({ ...options, duration: 0 });
    }

    // Notification with actions
    showWithActions(options) {
        const notification = {
            id: Date.now(),
            type: options.type || 'info',
            title: options.title || '',
            message: options.message || '',
            duration: 0, // Don't auto-remove
            actions: options.actions || [],
            timestamp: new Date()
        };

        this.notifications.push(notification);
        this.renderWithActions(notification);

        return notification.id;
    }

    renderWithActions(notification) {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification ${notification.type}`;
        notificationElement.dataset.id = notification.id;

        const actionsHtml = notification.actions.map(action =>
            `<button class="notification-action" onclick="${action.callback}">
                ${action.label}
            </button>`
        ).join('');

        notificationElement.innerHTML = `
            <div class="notification-icon">
                <i class="${this.getIconClass(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-actions">
                    ${actionsHtml}
                </div>
            </div>
            <button class="notification-close" onclick="window.notificationManager.remove(${notification.id})">
                <i class="fas fa-times"></i>
            </button>
        `;

        this.container.appendChild(notificationElement);

        // Animate in
        setTimeout(() => {
            notificationElement.classList.add('show');
        }, 10);
    }

    // Notification history
    getHistory() {
        return [...this.notifications];
    }

    replayHistory() {
        this.notifications.forEach(notification => {
            this.render(notification);
        });
    }

    // Sound notifications (if enabled)
    playSound(type) {
        // Only play if user hasn't disabled sounds
        const soundsEnabled = localStorage.getItem('notificationSounds') !== 'false';

        if (soundsEnabled) {
            // Create audio context and play appropriate sound
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                // Different frequencies for different types
                const frequencies = {
                    success: 800,
                    error: 400,
                    warning: 600,
                    info: 500
                };

                oscillator.frequency.setValueAtTime(frequencies[type] || 500, audioContext.currentTime);
                oscillator.type = 'sine';

                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            } catch (e) {
                // Silently fail if Web Audio API is not supported
            }
        }
    }

    // Enable/disable sounds
    toggleSounds() {
        const current = localStorage.getItem('notificationSounds') !== 'false';
        localStorage.setItem('notificationSounds', !current);

        this.info('Notification Sounds', current ? 'Sounds disabled' : 'Sounds enabled');
    }

    // Browser notification API integration
    requestPermission() {
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    this.info('Notifications', 'Browser notifications enabled');
                }
            });
        }
    }

    showBrowserNotification(title, options = {}) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                ...options
            });
        }
    }

    // Integration with browser notifications
    showHybrid(options) {
        // Show both toast and browser notification
        this.show(options);

        if (options.important) {
            this.showBrowserNotification(options.title, {
                body: options.message,
                tag: 'dashboard-notification'
            });
        }
    }
}

// Initialize Notification Manager
window.notificationManager = new NotificationManager();

// Show welcome notifications on load
document.addEventListener('DOMContentLoaded', () => {
    // Delay to ensure everything is loaded
    setTimeout(() => {
        window.notificationManager.showWelcome();
    }, 1000);
});