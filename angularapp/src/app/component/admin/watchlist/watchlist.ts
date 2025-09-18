import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Watchlist, CreateWatchlistRequest } from '../../model/watchlist.model';

@Component({
  selector: 'app-watchlist',
  imports: [CommonModule, FormsModule],
  templateUrl: './watchlist.html',
  styleUrl: './watchlist.css'
})
export class WatchlistComponent implements OnInit {
  // Watchlist items
  watchlistItems: Watchlist[] = [];
  filteredWatchlists: Watchlist[] = [];
  
  // Selected item for editing
  selectedItem: Watchlist | null = null;
  selectedWatchlist: Watchlist | null = null;
  
  // New watchlist item form data
  newItem: CreateWatchlistRequest = {
    userId: 1,
    auctionId: 1,
    notifyOnBid: true,
    notifyBeforeEnd: true,
    customNote: ''
  };
  
  newWatchlist: CreateWatchlistRequest = {
    userId: 1,
    auctionId: 1,
    notifyOnBid: true,
    notifyBeforeEnd: true,
    customNote: ''
  };
  
  // UI state
  showCreateForm = false;
  isLoading = false;
  filterByUser: number | 'ALL' = 'ALL';
  
  // Filter properties
  userFilter = '';
  auctionFilter = '';
  notificationFilter = '';
  searchFilter = '';

  ngOnInit() {
    this.loadWatchlistItems();
  }

  loadWatchlistItems() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.watchlistItems = [
      {
        id: 1,
        userId: 1,
        auctionId: 1,
        customNote: 'Interested in this iPhone for my daughter',
        addedAt: new Date('2024-01-08T10:00:00'),
        notifyOnBid: true,
        notifyBeforeEnd: true
      },
      {
        id: 2,
        userId: 1,
        auctionId: 2,
        customNote: 'Need a new laptop for work',
        addedAt: new Date('2024-01-09T14:30:00'),
        notifyOnBid: true,
        notifyBeforeEnd: false
      },
      {
        id: 3,
        userId: 2,
        auctionId: 1,
        customNote: 'Backup option if current phone breaks',
        addedAt: new Date('2024-01-09T16:45:00'),
        notifyOnBid: false,
        notifyBeforeEnd: true
      },
      {
        id: 4,
        userId: 3,
        auctionId: 3,
        customNote: 'Comparing with other Samsung models',
        addedAt: new Date('2024-01-10T09:15:00'),
        notifyOnBid: true,
        notifyBeforeEnd: true
      },
      {
        id: 5,
        userId: 2,
        auctionId: 4,
        customNote: 'Perfect tablet for design work',
        addedAt: new Date('2024-01-10T12:20:00'),
        notifyOnBid: true,
        notifyBeforeEnd: true
      }
    ];
    this.filteredWatchlists = [...this.watchlistItems];
    this.isLoading = false;
  }

  createWatchlistItem() {
    if (this.isValidWatchlistItem(this.newItem)) {
      const item: Watchlist = {
        ...this.newItem,
        id: this.watchlistItems.length + 1,
        addedAt: new Date(),
        notifyOnBid: this.newItem.notifyOnBid || false,
        notifyBeforeEnd: this.newItem.notifyBeforeEnd || false,
        customNote: this.newItem.customNote || ''
      };
      
      this.watchlistItems.push(item);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  editItem(item: Watchlist) {
    this.selectedItem = { ...item };
  }

  updateItem() {
    if (this.selectedItem) {
      const index = this.watchlistItems.findIndex(w => w.id === this.selectedItem!.id);
      if (index !== -1) {
        this.watchlistItems[index] = { ...this.selectedItem };
        this.selectedItem = null;
      }
    }
  }

  deleteItem(watchlistId: number) {
    if (confirm('Are you sure you want to remove this item from watchlist?')) {
      this.watchlistItems = this.watchlistItems.filter(w => w.id !== watchlistId);
    }
  }

  // Watchlist actions
  toggleBidNotifications(item: Watchlist) {
    item.notifyOnBid = !item.notifyOnBid;
  }

  toggleEndNotifications(item: Watchlist) {
    item.notifyBeforeEnd = !item.notifyBeforeEnd;
  }

  removeAllForUser(userId: number) {
    if (confirm(`Remove all watchlist items for this user?`)) {
      this.watchlistItems = this.watchlistItems.filter(w => w.userId !== userId);
    }
  }


  private isValidWatchlistItem(item: CreateWatchlistRequest): boolean {
    return item.userId > 0 && item.auctionId > 0;
  }

  // Filtering
  get filteredWatchlistItems(): Watchlist[] {
    if (this.filterByUser === 'ALL') {
      return this.watchlistItems;
    }
    return this.watchlistItems.filter(w => w.userId === this.filterByUser);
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

  getAuctionTitle(auctionId: number): string {
    const auctions: {[key: number]: string} = {
      1: 'iPhone 13 Pro',
      2: 'MacBook Air M2',
      3: 'Samsung Galaxy S23',
      4: 'iPad Pro 11"'
    };
    return auctions[auctionId] || `Auction #${auctionId}`;
  }

  getAuctionStatus(auctionId: number): string {
    // Mock auction statuses
    const statuses: {[key: number]: string} = {
      1: 'Active',
      2: 'Active',
      3: 'Ending Soon',
      4: 'Ended'
    };
    return statuses[auctionId] || 'Unknown';
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Ending Soon': return 'status-ending';
      case 'Ended': return 'status-ended';
      default: return 'status-unknown';
    }
  }

  getTotalItemsCount(): number {
    return this.watchlistItems.length;
  }

  getActiveWatchlistsCount(): number {
    return this.watchlistItems.filter(w => 
      this.getAuctionStatus(w.auctionId) === 'Active'
    ).length;
  }

  getBidNotificationEnabledCount(): number {
    return this.watchlistItems.filter(w => w.notifyOnBid).length;
  }

  getEndNotificationEnabledCount(): number {
    return this.watchlistItems.filter(w => w.notifyBeforeEnd).length;
  }

  getUniqueUsersCount(): number {
    const uniqueUsers = new Set(this.watchlistItems.map(w => w.userId));
    return uniqueUsers.size;
  }

  // Missing methods for template
  getTotalWatchlistsCount(): number {
    return this.watchlistItems.length;
  }

  getActiveWatchersCount(): number {
    const uniqueUsers = new Set(this.watchlistItems.map(w => w.userId));
    return uniqueUsers.size;
  }

  getNotificationEnabledCount(): number {
    return this.watchlistItems.filter(w => w.notifyOnBid || w.notifyBeforeEnd).length;
  }

  getMostWatchedAuctionId(): number | string {
    if (this.watchlistItems.length === 0) return 'N/A';
    const auctionCounts: { [key: number]: number } = {};
    this.watchlistItems.forEach(w => {
      auctionCounts[w.auctionId] = (auctionCounts[w.auctionId] || 0) + 1;
    });
    const mostWatched = Object.entries(auctionCounts).reduce((a, b) => 
      auctionCounts[Number(a[0])] > auctionCounts[Number(b[0])] ? a : b
    );
    return mostWatched[0];
  }

  getUniqueUserIds(): number[] {
    const uniqueUsers = new Set(this.watchlistItems.map(w => w.userId));
    return Array.from(uniqueUsers).sort();
  }

  getUniqueAuctionIds(): number[] {
    const uniqueAuctions = new Set(this.watchlistItems.map(w => w.auctionId));
    return Array.from(uniqueAuctions).sort();
  }

  applyFilters(): void {
    let filtered = [...this.watchlistItems];
    
    if (this.userFilter) {
      filtered = filtered.filter(w => w.userId === Number(this.userFilter));
    }
    
    if (this.auctionFilter) {
      filtered = filtered.filter(w => w.auctionId === Number(this.auctionFilter));
    }
    
    if (this.notificationFilter === 'enabled') {
      filtered = filtered.filter(w => w.notifyOnBid || w.notifyBeforeEnd);
    } else if (this.notificationFilter === 'disabled') {
      filtered = filtered.filter(w => !w.notifyOnBid && !w.notifyBeforeEnd);
    }
    
    if (this.searchFilter) {
      const search = this.searchFilter.toLowerCase();
      filtered = filtered.filter(w => 
        w.customNote?.toLowerCase().includes(search)
      );
    }
    
    this.filteredWatchlists = filtered;
  }

  createWatchlist(): void {
    this.createWatchlistItem();
  }

  editWatchlist(watchlist: Watchlist): void {
    this.selectedWatchlist = { ...watchlist };
  }

  updateWatchlist(): void {
    if (this.selectedWatchlist) {
      const index = this.watchlistItems.findIndex(w => w.id === this.selectedWatchlist!.id);
      if (index !== -1) {
        this.watchlistItems[index] = { ...this.selectedWatchlist };
        this.selectedWatchlist = null;
        this.applyFilters();
      }
    }
  }

  deleteWatchlist(watchlistId: number): void {
    this.deleteItem(watchlistId);
    this.applyFilters();
  }

  toggleNotifyOnBid(watchlist: Watchlist): void {
    watchlist.notifyOnBid = !watchlist.notifyOnBid;
    this.applyFilters();
  }

  toggleNotifyBeforeEnd(watchlist: Watchlist): void {
    watchlist.notifyBeforeEnd = !watchlist.notifyBeforeEnd;
    this.applyFilters();
  }

  cancelEdit(): void {
    this.selectedItem = null;
    this.selectedWatchlist = null;
  }

  resetForm(): void {
    this.newItem = {
      userId: 1,
      auctionId: 1,
      notifyOnBid: true,
      notifyBeforeEnd: true,
      customNote: ''
    };
    this.newWatchlist = {
      userId: 1,
      auctionId: 1,
      notifyOnBid: true,
      notifyBeforeEnd: true,
      customNote: ''
    };
  }
}