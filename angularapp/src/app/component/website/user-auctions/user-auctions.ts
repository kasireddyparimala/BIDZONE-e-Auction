import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auction, AuctionStatus } from '../../model/auction.model';

@Component({
  selector: 'app-user-auctions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-auctions.html',
  styleUrls: ['./user-auctions.css']
})
export class UserAuctionsComponent {
  auctions: Auction[] = [];
  filteredAuctions: Auction[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedStatus: string = '';
  sortBy: string = 'endTime';
  currentBidAmount: number = 0;
  selectedAuction: Auction | null = null;

  constructor(private router: Router) {
    this.loadMockAuctions();
    this.filteredAuctions = [...this.auctions];
  }

  loadMockAuctions() {
    this.auctions = [
      {
        id: 1,
        title: 'Vintage Camera Collection',
        description: 'Beautiful collection of vintage cameras from the 1960s-1980s',
        startingPrice: 500,
        currentBid: 850,
        reservePrice: 800,
        endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        status: AuctionStatus.ACTIVE,
        sellerId: 1,
        categoryId: 1,
        images: ['https://via.placeholder.com/300x200?text=Camera'],
        condition: 'EXCELLENT',
        location: 'New York, NY',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: 2,
        title: 'Antique Furniture Set',
        description: 'Complete dining room set from the 1920s',
        startingPrice: 800,
        currentBid: 1200,
        reservePrice: 1000,
        endTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours from now
        status: AuctionStatus.ACTIVE,
        sellerId: 2,
        categoryId: 2,
        images: ['https://via.placeholder.com/300x200?text=Furniture'],
        condition: 'GOOD',
        location: 'Los Angeles, CA',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000)
      },
      {
        id: 3,
        title: 'Rare Coin Collection',
        description: 'Collection of rare coins from around the world',
        startingPrice: 300,
        currentBid: 650,
        reservePrice: 500,
        endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        status: AuctionStatus.ACTIVE,
        sellerId: 3,
        categoryId: 3,
        images: ['https://via.placeholder.com/300x200?text=Coins'],
        condition: 'EXCELLENT',
        location: 'Chicago, IL',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ];
  }

  // Navigation methods
  navigateToDashboard() {
    this.router.navigate(['/user/dashboard']);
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

  // Filter and search methods
  applyFilters() {
    this.filteredAuctions = this.auctions.filter(auction => {
      const matchesSearch = auction.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           auction.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = !this.selectedCategory || auction.categoryId.toString() === this.selectedCategory;
      const matchesStatus = !this.selectedStatus || auction.status === this.selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });

    this.sortAuctions();
  }

  sortAuctions() {
    this.filteredAuctions.sort((a, b) => {
      switch (this.sortBy) {
        case 'endTime':
          return a.endTime.getTime() - b.endTime.getTime();
        case 'currentBid':
          return b.currentBid - a.currentBid;
        case 'title':
          return a.title.localeCompare(b.title);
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

  onStatusChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.sortAuctions();
  }

  // Auction actions
  placeBid(auction: Auction) {
    this.selectedAuction = auction;
    this.currentBidAmount = auction.currentBid + 10; // Default increment
  }

  submitBid() {
    if (this.selectedAuction && this.currentBidAmount > this.selectedAuction.currentBid) {
      // Update the auction with new bid
      const auctionIndex = this.auctions.findIndex(a => a.id === this.selectedAuction!.id);
      if (auctionIndex !== -1) {
        this.auctions[auctionIndex].currentBid = this.currentBidAmount;
        this.auctions[auctionIndex].updatedAt = new Date();
      }
      
      this.applyFilters();
      this.selectedAuction = null;
      this.currentBidAmount = 0;
      
      alert('Bid placed successfully!');
    } else {
      alert('Bid amount must be higher than current bid');
    }
  }

  cancelBid() {
    this.selectedAuction = null;
    this.currentBidAmount = 0;
  }

  addToWatchlist(auction: Auction) {
    console.log(`Adding auction ${auction.id} to watchlist`);
    alert('Added to watchlist!');
  }

  // Utility methods
  getTimeLeft(endTime: Date): string {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  getStatusColor(status: AuctionStatus): string {
    switch (status) {
      case AuctionStatus.ACTIVE: return 'status-active';
      case AuctionStatus.ENDED: return 'status-ended';
      case AuctionStatus.CANCELLED: return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getStatusText(status: AuctionStatus): string {
    switch (status) {
      case AuctionStatus.ACTIVE: return 'Active';
      case AuctionStatus.ENDED: return 'Ended';
      case AuctionStatus.CANCELLED: return 'Cancelled';
      default: return 'Unknown';
    }
  }

  getConditionColor(condition: string): string {
    switch (condition) {
      case 'EXCELLENT': return 'condition-excellent';
      case 'GOOD': return 'condition-good';
      case 'FAIR': return 'condition-fair';
      case 'POOR': return 'condition-poor';
      default: return 'condition-default';
    }
  }

  // Statistics
  getTotalAuctions(): number {
    return this.auctions.length;
  }

  getActiveAuctions(): number {
    return this.auctions.filter(a => a.status === AuctionStatus.ACTIVE).length;
  }

  getEndedAuctions(): number {
    return this.auctions.filter(a => a.status === AuctionStatus.ENDED).length;
  }
}
