import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Watchlist } from '../../model/watchlist.model';

@Component({
  selector: 'app-user-watchlist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-watchlist.html',
  styleUrls: ['./user-watchlist.css']
})
export class UserWatchlistComponent {
  watchlistItems: Watchlist[] = [];
  filteredItems: Watchlist[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  sortBy: string = 'addedAt';

  constructor(private router: Router) {
    this.loadMockWatchlist();
    this.filteredItems = [...this.watchlistItems];
  }

  loadMockWatchlist() {
    this.watchlistItems = [
      {
        id: 1,
        userId: 1,
        auctionId: 1,
        addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        notifyOnBid: true,
        notifyBeforeEnd: true,
        customNote: 'Really want this camera collection!'
      },
      {
        id: 2,
        userId: 1,
        auctionId: 2,
        addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        notifyOnBid: false,
        notifyBeforeEnd: true,
        customNote: 'Perfect for my dining room'
      },
      {
        id: 3,
        userId: 1,
        auctionId: 3,
        addedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        notifyOnBid: true,
        notifyBeforeEnd: false,
        customNote: 'Rare coins - must have!'
      },
      {
        id: 4,
        userId: 1,
        auctionId: 4,
        addedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        notifyOnBid: true,
        notifyBeforeEnd: true,
        customNote: 'Vintage watch collection'
      },
      {
        id: 5,
        userId: 1,
        auctionId: 5,
        addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        notifyOnBid: false,
        notifyBeforeEnd: true,
        customNote: 'Beautiful art deco lamp'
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

  // Filter and search methods
  applyFilters() {
    this.filteredItems = this.watchlistItems.filter(item => {
      const matchesSearch = this.getAuctionTitle(item.auctionId).toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           (item.customNote || '').toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || this.getAuctionCategory(item.auctionId) === this.selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    this.sortItems();
  }

  sortItems() {
    this.filteredItems.sort((a, b) => {
      switch (this.sortBy) {
        case 'addedAt':
          return b.addedAt.getTime() - a.addedAt.getTime();
        case 'title':
          return this.getAuctionTitle(a.auctionId).localeCompare(this.getAuctionTitle(b.auctionId));
        case 'category':
          return this.getAuctionCategory(a.auctionId).localeCompare(this.getAuctionCategory(b.auctionId));
        default:
          return 0;
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onCategoryChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.sortItems();
  }

  // Utility methods
  getAuctionTitle(auctionId: number): string {
    const titles: { [key: number]: string } = {
      1: 'Vintage Camera Collection',
      2: 'Antique Furniture Set',
      3: 'Rare Coin Collection',
      4: 'Vintage Watch Collection',
      5: 'Art Deco Lamp'
    };
    return titles[auctionId] || `Auction #${auctionId}`;
  }

  getAuctionCategory(auctionId: number): string {
    const categories: { [key: number]: string } = {
      1: 'Electronics',
      2: 'Furniture',
      3: 'Collectibles',
      4: 'Jewelry',
      5: 'Art'
    };
    return categories[auctionId] || 'Other';
  }

  getAuctionImage(auctionId: number): string {
    const images: { [key: number]: string } = {
      1: 'https://via.placeholder.com/300x200?text=Camera',
      2: 'https://via.placeholder.com/300x200?text=Furniture',
      3: 'https://via.placeholder.com/300x200?text=Coins',
      4: 'https://via.placeholder.com/300x200?text=Watch',
      5: 'https://via.placeholder.com/300x200?text=Lamp'
    };
    return images[auctionId] || 'https://via.placeholder.com/300x200?text=Auction';
  }

  getAuctionCurrentBid(auctionId: number): number {
    const bids: { [key: number]: number } = {
      1: 850,
      2: 1200,
      3: 650,
      4: 750,
      5: 450
    };
    return bids[auctionId] || 0;
  }

  getAuctionTimeLeft(auctionId: number): string {
    const timeLeft: { [key: number]: string } = {
      1: '2h 15m',
      2: '5h 30m',
      3: '1d 8h',
      4: '3h 45m',
      5: '6h 20m'
    };
    return timeLeft[auctionId] || 'Ended';
  }

  getTimeAgo(addedAt: Date): string {
    const now = new Date();
    const diff = now.getTime() - addedAt.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  }

  // Actions
  removeFromWatchlist(item: Watchlist) {
    if (confirm('Are you sure you want to remove this item from your watchlist?')) {
      const index = this.watchlistItems.findIndex(w => w.id === item.id);
      if (index > -1) {
        this.watchlistItems.splice(index, 1);
        this.applyFilters();
      }
    }
  }

  toggleBidNotifications(item: Watchlist) {
    item.notifyOnBid = !item.notifyOnBid;
  }

  toggleEndNotifications(item: Watchlist) {
    item.notifyBeforeEnd = !item.notifyBeforeEnd;
  }

  placeBid(auctionId: number) {
    console.log(`Placing bid on auction ${auctionId}`);
    this.router.navigate(['/user/auctions']);
  }

  viewAuction(auctionId: number) {
    console.log(`Viewing auction ${auctionId}`);
    this.router.navigate(['/user/auctions']);
  }

  // Statistics methods
  getTotalWatchlistCount(): number {
    return this.watchlistItems.length;
  }

  getActiveNotificationsCount(): number {
    return this.watchlistItems.filter(item => item.notifyOnBid || item.notifyBeforeEnd).length;
  }

  getBidNotificationsCount(): number {
    return this.watchlistItems.filter(item => item.notifyOnBid).length;
  }

  getEndNotificationsCount(): number {
    return this.watchlistItems.filter(item => item.notifyBeforeEnd).length;
  }
}