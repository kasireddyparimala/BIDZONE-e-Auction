export enum BidStatus {
  ACTIVE = 'ACTIVE',
  OUTBID = 'OUTBID',
  WON = 'WON',
  LOST = 'LOST'
}

export interface Bid {
  id: number;
  auctionId: number;
  bidderId: number;
  amount: number;
  maxBid: number;
  bidTime: Date;
  status: BidStatus;
  isWinning: boolean;
}

export interface CreateBidRequest {
  auctionId: number;
  bidderId: number;
  bidAmount: number;
}

export interface BidHistory {
  bidId: number;
  bidAmount: number;
  bidTime: Date;
  bidderName: string;
  isWinning: boolean;
}
