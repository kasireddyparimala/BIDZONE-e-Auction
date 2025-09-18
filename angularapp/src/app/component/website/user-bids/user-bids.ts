import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Bid, BidStatus } from '../../model/bid.model';

@Component({
  selector: 'app-user-bids',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-bids.html',
  styleUrls: ['./user-bids.css']
})
export class UserBidsComponent {
  bids: Bid[] = [];
  filteredBids: Bid[] = [];
  searchTerm: string = '';
  selectedStatus: string = '';
  sortBy: string = 'bidTime';

  constructor(private router: Router) {
    this.loadMockBids();
    this.filteredBids = [...this.bids];
  }

  loadMockBids() {
    this.bids = [
      {
        id: 1,
        auctionId: 1,
        bidderId: 1,
        amount: 850,
        maxBid: 1000,
        bidTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        status: BidStatus.ACTIVE,
        isWinning: true
      },
      {
        id: 2,
        auctionId: 2,
        bidderId: 1,
        amount: 1200,
        maxBid: 1300,
        bidTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        status: BidStatus.OUTBID,
        isWinning: false
      },
      {
        id: 3,
        auctionId: 3,
        bidderId: 1,
        amount: 950,
        maxBid: 1000,
        bidTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        status: BidStatus.WON,
        isWinning: true
      },
      {
        id: 4,
        auctionId: 4,
        bidderId: 1,
        amount: 750,
        maxBid: 800,
        bidTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        status: BidStatus.LOST,
        isWinning: false
      },
      {
        id: 5,
        auctionId: 5,
        bidderId: 1,
        amount: 650,
        maxBid: 700,
        bidTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        status: BidStatus.ACTIVE,
        isWinning: false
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

  // Filter and search methods
  applyFilters() {
    this.filteredBids = this.bids.filter(bid => {
      const matchesSearch = this.getAuctionTitle(bid.auctionId).toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = !this.selectedStatus || bid.status === this.selectedStatus;
      
      return matchesSearch && matchesStatus;
    });

    this.sortBids();
  }

  sortBids() {
    this.filteredBids.sort((a, b) => {
      switch (this.sortBy) {
        case 'bidTime':
          return b.bidTime.getTime() - a.bidTime.getTime();
        case 'amount':
          return b.amount - a.amount;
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
    this.sortBids();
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

  getTimeAgo(bidTime: Date): string {
    const now = new Date();
    const diff = now.getTime() - bidTime.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  }

  getStatusColor(status: BidStatus): string {
    switch (status) {
      case BidStatus.ACTIVE: return 'status-active';
      case BidStatus.OUTBID: return 'status-outbid';
      case BidStatus.WON: return 'status-won';
      case BidStatus.LOST: return 'status-lost';
      default: return 'status-default';
    }
  }

  getStatusText(status: BidStatus): string {
    switch (status) {
      case BidStatus.ACTIVE: return 'Active';
      case BidStatus.OUTBID: return 'Outbid';
      case BidStatus.WON: return 'Won';
      case BidStatus.LOST: return 'Lost';
      default: return 'Unknown';
    }
  }

  getStatusIcon(status: BidStatus): string {
    switch (status) {
      case BidStatus.ACTIVE: return '🎯';
      case BidStatus.OUTBID: return '📉';
      case BidStatus.WON: return '🏆';
      case BidStatus.LOST: return '❌';
      default: return '❓';
    }
  }

  // Statistics methods
  getTotalBidsCount(): number {
    return this.bids.length;
  }

  getActiveBidsCount(): number {
    return this.bids.filter(bid => bid.status === BidStatus.ACTIVE).length;
  }

  getWonBidsCount(): number {
    return this.bids.filter(bid => bid.status === BidStatus.WON).length;
  }

  getTotalBidAmount(): number {
    return this.bids.reduce((total, bid) => total + bid.amount, 0);
  }

  // Actions
  increaseBid(bid: Bid) {
    console.log(`Increasing bid for auction ${bid.auctionId}`);
    // Navigate to auction or show bid increase modal
    this.router.navigate(['/user/auctions']);
  }

  viewAuction(auctionId: number) {
    console.log(`Viewing auction ${auctionId}`);
    this.router.navigate(['/user/auctions']);
  }
}
