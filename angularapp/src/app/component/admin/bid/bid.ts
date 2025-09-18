import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Bid, CreateBidRequest, BidStatus } from '../../model/bid.model';

@Component({
  selector: 'app-bid',
  imports: [CommonModule, FormsModule],
  templateUrl: './bid.html',
  styleUrl: './bid.css'
})
export class BidComponent implements OnInit {
  // Bids list
  bids: Bid[] = [];
  
  // Selected bid for viewing details
  selectedBid: Bid | null = null;
  
  // New bid form data
  newBid: CreateBidRequest = {
    auctionId: 1,
    bidderId: 1,
    bidAmount: 0
  };
  
  // UI state
  showCreateForm = false;
  isLoading = false;

  ngOnInit() {
    this.loadBids();
  }

  loadBids() {
    this.isLoading = true;
    // Mock data - replace with actual API call
    this.bids = [
      {
        id: 1,
        auctionId: 1,
        bidderId: 2,
        amount: 950,
        maxBid: 1000,
        bidTime: new Date('2024-01-10T14:30:00'),
        status: BidStatus.ACTIVE,
        isWinning: true
      },
      {
        id: 2,
        auctionId: 1,
        bidderId: 3,
        amount: 900,
        maxBid: 950,
        bidTime: new Date('2024-01-10T12:15:00'),
        status: BidStatus.OUTBID,
        isWinning: false
      },
      {
        id: 3,
        auctionId: 2,
        bidderId: 1,
        amount: 1200,
        maxBid: 1300,
        bidTime: new Date('2024-01-11T09:45:00'),
        status: BidStatus.ACTIVE,
        isWinning: true
      },
      {
        id: 4,
        auctionId: 2,
        bidderId: 4,
        amount: 1100,
        maxBid: 1200,
        bidTime: new Date('2024-01-11T08:20:00'),
        status: BidStatus.OUTBID,
        isWinning: false
      }
    ];
    this.isLoading = false;
  }

  createBid() {
    if (this.isValidBid(this.newBid)) {
      const bid: Bid = {
        ...this.newBid,
        id: this.bids.length + 1,
        amount: this.newBid.bidAmount,
        maxBid: this.newBid.bidAmount,
        bidTime: new Date(),
        status: BidStatus.ACTIVE,
        isWinning: this.isHighestBidForAuction(this.newBid.auctionId, this.newBid.bidAmount)
      };
      
      // Update other bids for the same auction to not winning
      this.bids.forEach(b => {
        if (b.auctionId === bid.auctionId) {
          b.isWinning = false;
        }
      });
      
      this.bids.push(bid);
      this.resetForm();
      this.showCreateForm = false;
    }
  }

  viewBid(bid: Bid) {
    this.selectedBid = { ...bid };
  }

  deleteBid(bidId: number) {
    if (confirm('Are you sure you want to delete this bid?')) {
      this.bids = this.bids.filter(b => b.id !== bidId);
    }
  }

  closeDetails() {
    this.selectedBid = null;
  }

  resetForm() {
    this.newBid = {
      auctionId: 1,
      bidderId: 1,
      bidAmount: 0
    };
  }

  private isValidBid(bid: CreateBidRequest): boolean {
    return bid.bidAmount > 0 && bid.auctionId > 0 && bid.bidderId > 0;
  }

  private isHighestBidForAuction(auctionId: number, amount: number): boolean {
    const auctionBids = this.bids.filter(b => b.auctionId === auctionId);
    return auctionBids.every(b => amount > b.amount);
  }

  getBidsByAuction(auctionId: number): Bid[] {
    return this.bids.filter(b => b.auctionId === auctionId);
  }

  getWinningBidsCount(): number {
    return this.bids.filter(b => b.isWinning).length;
  }

  getTotalBidsCount(): number {
    return this.bids.length;
  }

  getAuctionTitle(auctionId: number): string {
    // Mock auction titles
    const auctions: {[key: number]: string} = {
      1: 'iPhone 13 Pro',
      2: 'MacBook Air M2',
      3: 'Samsung Galaxy S23'
    };
    return auctions[auctionId] || `Auction #${auctionId}`;
  }

  getBidderName(bidderId: number): string {
    // Mock bidder names
    const bidders: {[key: number]: string} = {
      1: 'John Doe',
      2: 'Jane Smith',
      3: 'Mike Johnson',
      4: 'Sarah Wilson'
    };
    return bidders[bidderId] || `Bidder #${bidderId}`;
  }
}
