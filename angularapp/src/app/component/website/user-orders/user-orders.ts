import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Order, OrderStatus } from '../../model/order.model';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-orders.html',
  styleUrls: ['./user-orders.css']
})
export class UserOrdersComponent {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  searchTerm: string = '';
  selectedStatus: string = '';
  sortBy: string = 'orderDate';

  constructor(private router: Router) {
    this.loadMockOrders();
    this.filteredOrders = [...this.orders];
  }

  loadMockOrders() {
    this.orders = [
      {
        id: 1,
        userId: 1,
        auctionId: 1,
        orderNumber: 'ORD-2024-001',
        totalAmount: 1250,
        status: OrderStatus.COMPLETED,
        orderDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        shippingAddress: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        },
        paymentMethod: 'CREDIT_CARD',
        trackingNumber: 'TRK123456789',
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: 2,
        userId: 1,
        auctionId: 2,
        orderNumber: 'ORD-2024-002',
        totalAmount: 850,
        status: OrderStatus.SHIPPED,
        orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        shippingAddress: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        },
        paymentMethod: 'PAYPAL',
        trackingNumber: 'TRK987654321',
        estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000)
      },
      {
        id: 3,
        userId: 1,
        auctionId: 3,
        orderNumber: 'ORD-2024-003',
        totalAmount: 650,
        status: OrderStatus.PROCESSING,
        orderDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        shippingAddress: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA'
        },
        paymentMethod: 'CREDIT_CARD',
        trackingNumber: undefined,
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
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

  navigateToNotifications() {
    this.router.navigate(['/user/notifications']);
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
    this.filteredOrders = this.orders.filter(order => {
      const matchesSearch = order.orderNumber.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           this.getAuctionTitle(order.auctionId).toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = !this.selectedStatus || order.status === this.selectedStatus;
      
      return matchesSearch && matchesStatus;
    });

    this.sortOrders();
  }

  sortOrders() {
    this.filteredOrders.sort((a, b) => {
      switch (this.sortBy) {
        case 'orderDate':
          return b.orderDate.getTime() - a.orderDate.getTime();
        case 'totalAmount':
          return b.totalAmount - a.totalAmount;
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onStatusChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.sortOrders();
  }

  // Utility methods
  getAuctionTitle(auctionId: number): string {
    const titles: { [key: number]: string } = {
      1: 'Vintage Camera Collection',
      2: 'Antique Furniture Set',
      3: 'Rare Coin Collection'
    };
    return titles[auctionId] || `Auction #${auctionId}`;
  }

  getTimeAgo(orderDate: Date): string {
    const now = new Date();
    const diff = now.getTime() - orderDate.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  }

  getStatusColor(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.PENDING: return 'status-pending';
      case OrderStatus.PROCESSING: return 'status-processing';
      case OrderStatus.SHIPPED: return 'status-shipped';
      case OrderStatus.DELIVERED: return 'status-delivered';
      case OrderStatus.COMPLETED: return 'status-completed';
      case OrderStatus.CANCELLED: return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getStatusText(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.PENDING: return 'Pending';
      case OrderStatus.PROCESSING: return 'Processing';
      case OrderStatus.SHIPPED: return 'Shipped';
      case OrderStatus.DELIVERED: return 'Delivered';
      case OrderStatus.COMPLETED: return 'Completed';
      case OrderStatus.CANCELLED: return 'Cancelled';
      default: return 'Unknown';
    }
  }

  getStatusIcon(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.PENDING: return '⏳';
      case OrderStatus.PROCESSING: return '🔄';
      case OrderStatus.SHIPPED: return '🚚';
      case OrderStatus.DELIVERED: return '📦';
      case OrderStatus.COMPLETED: return '✅';
      case OrderStatus.CANCELLED: return '❌';
      default: return '❓';
    }
  }

  getPaymentMethodText(method: string): string {
    switch (method) {
      case 'CREDIT_CARD': return '💳 Credit Card';
      case 'PAYPAL': return '💰 PayPal';
      case 'BANK_TRANSFER': return '🏦 Bank Transfer';
      default: return method;
    }
  }

  // Statistics methods
  getTotalOrdersCount(): number {
    return this.orders.length;
  }

  getCompletedOrdersCount(): number {
    return this.orders.filter(order => order.status === OrderStatus.COMPLETED).length;
  }

  getTotalSpent(): number {
    return this.orders.reduce((total, order) => total + order.totalAmount, 0);
  }

  getPendingOrdersCount(): number {
    return this.orders.filter(order => 
      order.status === OrderStatus.PENDING || 
      order.status === OrderStatus.PROCESSING
    ).length;
  }

  // Actions
  trackOrder(order: Order) {
    if (order.trackingNumber) {
      console.log(`Tracking order ${order.orderNumber}: ${order.trackingNumber}`);
      // In a real app, this would open tracking page
    } else {
      alert('Tracking number not available yet');
    }
  }

  cancelOrder(order: Order) {
    if (order.status === OrderStatus.PENDING || order.status === OrderStatus.PROCESSING) {
      if (confirm('Are you sure you want to cancel this order?')) {
        order.status = OrderStatus.CANCELLED;
        order.updatedAt = new Date();
        this.applyFilters();
        alert('Order cancelled successfully');
      }
    } else {
      alert('This order cannot be cancelled');
    }
  }

  reorder(order: Order) {
    console.log(`Reordering auction ${order.auctionId}`);
    this.router.navigate(['/user/auctions']);
  }
}
