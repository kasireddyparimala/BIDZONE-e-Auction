import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Notification, NotificationType } from '../../model/notification.model';

@Component({
  selector: 'app-user-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-notifications.html',
  styleUrls: ['./user-notifications.css']
})
export class UserNotificationsComponent {
  notifications: Notification[] = [];
  filteredNotifications: Notification[] = [];
  searchTerm: string = '';
  selectedType: string = '';
  showRead: boolean = true;
  sortBy: string = 'createdAt';

  constructor(private router: Router) {
    this.loadMockNotifications();
    this.filteredNotifications = [...this.notifications];
  }

  loadMockNotifications() {
    this.notifications = [
      {
        id: 1,
        userId: 1,
        title: 'Bid Alert: You were outbid!',
        message: 'Someone placed a higher bid on "Vintage Camera Collection". Current bid is now $900.',
        type: NotificationType.BID_ALERT,
        isRead: false,
        createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        updatedAt: new Date(Date.now() - 30 * 60 * 1000)
      },
      {
        id: 2,
        userId: 1,
        title: 'Auction Ending Soon!',
        message: 'The auction for "Antique Furniture Set" ends in 1 hour. Don\'t miss out!',
        type: NotificationType.AUCTION_ENDING,
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      },
      {
        id: 3,
        userId: 1,
        title: 'Congratulations! You won an auction',
        message: 'You won "Rare Coin Collection" for $650. Please complete your payment.',
        type: NotificationType.AUCTION_WON,
        isRead: true,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: 4,
        userId: 1,
        title: 'Payment Reminder',
        message: 'Please complete payment for your won auction "Rare Coin Collection" within 48 hours.',
        type: NotificationType.PAYMENT_REMINDER,
        isRead: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: 5,
        userId: 1,
        title: 'Order Shipped',
        message: 'Your order for "Vintage Camera Collection" has been shipped. Tracking: TRK123456789',
        type: NotificationType.ORDER_UPDATE,
        isRead: true,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      }
    ];
  }

  // Navigation methods
  navigateToDashboard() {
    this.router.navigate(['/user/dashboard']);
  }

  navigateToAuctions() {
    this.router.navigate(['/user/auctions']);
  }

  navigateToMyBids() {
    this.router.navigate(['/user/my-bids']);
  }

  navigateToWatchlist() {
    this.router.navigate(['/user/watchlist']);
  }

  navigateToProfile() {
    this.router.navigate(['/user/profile']);
  }

  navigateToOrders() {
    this.router.navigate(['/user/orders']);
  }

  navigateToSettings() {
    this.router.navigate(['/user/settings']);
  }

  logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    this.router.navigate(['/login']);
  }

  // Filter and search methods
  applyFilters() {
    this.filteredNotifications = this.notifications.filter(notification => {
      const matchesSearch = notification.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           notification.message.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesType = !this.selectedType || notification.type === this.selectedType;
      const matchesReadStatus = this.showRead || !notification.isRead;
      
      return matchesSearch && matchesType && matchesReadStatus;
    });

    this.sortNotifications();
  }

  sortNotifications() {
    this.filteredNotifications.sort((a, b) => {
      switch (this.sortBy) {
        case 'createdAt':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'type':
          return a.type.localeCompare(b.type);
        case 'isRead':
          return a.isRead ? 1 : -1;
        default:
          return 0;
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onTypeChange() {
    this.applyFilters();
  }

  onReadStatusChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.sortNotifications();
  }

  // Utility methods
  getTimeAgo(createdAt: Date): string {
    const now = new Date();
    const diff = now.getTime() - createdAt.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  }

  getTypeColor(type: NotificationType): string {
    switch (type) {
      case NotificationType.BID_ALERT: return 'type-bid';
      case NotificationType.AUCTION_ENDING: return 'type-ending';
      case NotificationType.AUCTION_WON: return 'type-won';
      case NotificationType.PAYMENT_REMINDER: return 'type-payment';
      case NotificationType.ORDER_UPDATE: return 'type-order';
      default: return 'type-default';
    }
  }

  getTypeIcon(type: NotificationType): string {
    switch (type) {
      case NotificationType.BID_ALERT: return '💰';
      case NotificationType.AUCTION_ENDING: return '⏰';
      case NotificationType.AUCTION_WON: return '🏆';
      case NotificationType.PAYMENT_REMINDER: return '💳';
      case NotificationType.ORDER_UPDATE: return '📦';
      default: return '📢';
    }
  }

  getTypeText(type: NotificationType): string {
    switch (type) {
      case NotificationType.BID_ALERT: return 'Bid Alert';
      case NotificationType.AUCTION_ENDING: return 'Auction Ending';
      case NotificationType.AUCTION_WON: return 'Auction Won';
      case NotificationType.PAYMENT_REMINDER: return 'Payment Reminder';
      case NotificationType.ORDER_UPDATE: return 'Order Update';
      default: return 'General';
    }
  }

  // Actions
  markAsRead(notification: Notification) {
    notification.isRead = true;
    notification.updatedAt = new Date();
    this.applyFilters();
  }

  markAsUnread(notification: Notification) {
    notification.isRead = false;
    notification.updatedAt = new Date();
    this.applyFilters();
  }

  markAllAsRead() {
    this.notifications.forEach(notification => {
      notification.isRead = true;
      notification.updatedAt = new Date();
    });
    this.applyFilters();
  }

  deleteNotification(notification: Notification) {
    if (confirm('Are you sure you want to delete this notification?')) {
      const index = this.notifications.findIndex(n => n.id === notification.id);
      if (index > -1) {
        this.notifications.splice(index, 1);
        this.applyFilters();
      }
    }
  }

  // Statistics methods
  getTotalNotificationsCount(): number {
    return this.notifications.length;
  }

  getUnreadNotificationsCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  getBidAlertsCount(): number {
    return this.notifications.filter(n => n.type === NotificationType.BID_ALERT).length;
  }

  getAuctionEndingCount(): number {
    return this.notifications.filter(n => n.type === NotificationType.AUCTION_ENDING).length;
  }
}
