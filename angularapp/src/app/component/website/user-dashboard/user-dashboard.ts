import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css']
})
export class UserDashboardComponent {
  userStats = {
    totalBids: 12,
    activeBids: 5,
    wonAuctions: 3,
    watchlistItems: 8
  };

  recentActivity = [
    {
      id: 1,
      type: 'bid',
      message: 'You placed a bid of $850 on "Vintage Camera Collection"',
      time: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'win',
      message: 'Congratulations! You won "Antique Furniture Set" for $1,200',
      time: '1 day ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'watchlist',
      message: 'Added "Rare Coin Collection" to your watchlist',
      time: '2 days ago',
      status: 'active'
    },
    {
      id: 4,
      type: 'outbid',
      message: 'You were outbid on "Vintage Watch Collection"',
      time: '3 days ago',
      status: 'completed'
    }
  ];

  featuredAuctions = [
    {
      id: 1,
      title: 'Vintage Camera Collection',
      currentBid: 850,
      timeLeft: '2h 15m',
      image: 'https://via.placeholder.com/200x150?text=Camera',
      category: 'Electronics'
    },
    {
      id: 2,
      title: 'Antique Furniture Set',
      currentBid: 1200,
      timeLeft: '5h 30m',
      image: 'https://via.placeholder.com/200x150?text=Furniture',
      category: 'Furniture'
    },
    {
      id: 3,
      title: 'Rare Coin Collection',
      currentBid: 650,
      timeLeft: '1d 8h',
      image: 'https://via.placeholder.com/200x150?text=Coins',
      category: 'Collectibles'
    }
  ];

  constructor(private router: Router) {}

  // Navigation methods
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

  // Utility methods
  getActivityIcon(type: string): string {
    switch (type) {
      case 'bid': return '💰';
      case 'win': return '🏆';
      case 'watchlist': return '⭐';
      case 'outbid': return '📉';
      default: return '📢';
    }
  }

  getActivityColor(type: string): string {
    switch (type) {
      case 'bid': return 'activity-bid';
      case 'win': return 'activity-win';
      case 'watchlist': return 'activity-watchlist';
      case 'outbid': return 'activity-outbid';
      default: return 'activity-default';
    }
  }

  placeBid(auctionId: number) {
    console.log(`Placing bid on auction ${auctionId}`);
    // Navigate to auction details or show bid modal
  }

  addToWatchlist(auctionId: number) {
    console.log(`Adding auction ${auctionId} to watchlist`);
    // Add to watchlist functionality
  }
}
