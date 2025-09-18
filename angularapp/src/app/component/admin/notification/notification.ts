import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Notification, CreateNotificationRequest, NotificationType } from '../../model/notification.model';

@Component({
  selector: 'app-notification',
  imports: [CommonModule, FormsModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class NotificationComponent implements OnInit {
  // Notifications list
  notifications: Notification[] = [];
  
  // Selected notification for editing
  selectedNotification: Notification | null = null;
  
  // New notification form data
  newNotification: CreateNotificationRequest = {
    userId: 1,
    type: NotificationType.GENERAL,
    title: '',
    message: '',
    relatedEntityId: undefined,
    relatedEntityType: undefined
  };
  
  // Type options
  notificationTypeOptions = Object.values(NotificationType);
  
  // UI state
  showCreateForm = false;
  isLoading = false;
  filterType: NotificationType | 'ALL' = 'ALL';
  filterRead: boolean | 'ALL' = 'ALL';

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.notifications = [
      {
        id: 1,
        userId: 1,
        title: 'New Bid Placed',
        message: 'A new bid of $950 has been placed on your iPhone 13 Pro auction.',
        type: NotificationType.BID_PLACED,
        isRead: false,
        createdAt: new Date('2024-01-10T14:30:00'),
        updatedAt: new Date('2024-01-10T14:30:00'),
        relatedEntityId: 1,
        relatedEntityType: 'auction'
      },
      {
        id: 2,
        userId: 2,
        title: 'Auction Won!',
        message: 'Congratulations! You won the MacBook Air M2 auction.',
        type: NotificationType.BID_WON,
        isRead: true,
        createdAt: new Date('2024-01-11T10:15:00'),
        updatedAt: new Date('2024-01-11T10:15:00'),
        relatedEntityId: 2,
        relatedEntityType: 'auction'
      },
      {
        id: 3,
        userId: 1,
        title: 'Payment Received',
        message: 'Payment of $1200 has been received for your auction.',
        type: NotificationType.PAYMENT_RECEIVED,
        isRead: true,
        createdAt: new Date('2024-01-11T15:45:00'),
        updatedAt: new Date('2024-01-11T15:45:00'),
        relatedEntityId: 1,
        relatedEntityType: 'payment'
      },
      {
        id: 4,
        userId: 3,
        title: 'Maintenance Notice',
        message: 'System maintenance scheduled for this weekend.',
        type: NotificationType.GENERAL,
        isRead: false,
        createdAt: new Date('2024-01-12T09:00:00'),
        updatedAt: new Date('2024-01-12T09:00:00')
      }
    ];
    this.isLoading = false;
  }

  createNotification() {
    if (this.isValidNotification(this.newNotification)) {
      const notification: Notification = {
        ...this.newNotification,
        id: this.notifications.length + 1,
        isRead: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      this.notifications.push(notification);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editNotification(notification: Notification) {
    this.selectedNotification = { ...notification };
  }

  updateNotification() {
    if (this.selectedNotification) {
      const index = this.notifications.findIndex(n => n.id === this.selectedNotification!.id);
      if (index !== -1) {
        this.notifications[index] = { ...this.selectedNotification };
        this.selectedNotification = null;
      }
    }
  }

  deleteNotification(notificationId: number) {
    if (confirm('Are you sure you want to delete this notification?')) {
      this.notifications = this.notifications.filter(n => n.id !== notificationId);
    }
  }

  // Notification actions
  markAsRead(notification: Notification) {
    notification.isRead = true;
  }

  markAsUnread(notification: Notification) {
    notification.isRead = false;
  }

  markAllAsRead() {
    if (confirm('Mark all notifications as read?')) {
      this.notifications.forEach(n => {
        if (!n.isRead) {
          n.isRead = true;
        }
      });
    }
  }

  cancelEdit() {
    this.selectedNotification = null;
  }

  resetForm() {
    this.newNotification = {
      userId: 1,
      type: NotificationType.GENERAL,
      title: '',
      message: '',
      relatedEntityId: undefined,
      relatedEntityType: undefined
    };
  }

  private isValidNotification(notification: CreateNotificationRequest): boolean {
    return notification.userId > 0 && 
           notification.title.trim().length > 0 && 
           notification.message.trim().length > 0;
  }

  // Filtering
  get filteredNotifications(): Notification[] {
    let filtered = this.notifications;
    
    if (this.filterType !== 'ALL') {
      filtered = filtered.filter(n => n.type === this.filterType);
    }
    
    if (this.filterRead !== 'ALL') {
      filtered = filtered.filter(n => n.isRead === this.filterRead);
    }
    
    return filtered;
  }

  getTypeColor(type: NotificationType): string {
    switch (type) {
      case NotificationType.BID_PLACED: return 'type-bid';
      case NotificationType.BID_WON: return 'type-won';
      case NotificationType.AUCTION_ENDED: return 'type-ended';
      case NotificationType.PAYMENT_RECEIVED: return 'type-payment';
      case NotificationType.GENERAL: return 'type-general';
      default: return 'type-general';
    }
  }

  getStatusColor(isRead: boolean): string {
    return isRead ? 'status-read' : 'status-unread';
  }

  getUserName(userId: number): string {
    const users: {[key: number]: string} = {
      1: 'John Doe',
      2: 'Jane Smith',
      3: 'Mike Johnson',
      4: 'Sarah Wilson'
    };
    return users[userId] || `User #${userId}`;
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  getReadCount(): number {
    return this.notifications.filter(n => n.isRead).length;
  }

  getGeneralNotificationsCount(): number {
    return this.notifications.filter(n => n.type === NotificationType.GENERAL).length;
  }
}