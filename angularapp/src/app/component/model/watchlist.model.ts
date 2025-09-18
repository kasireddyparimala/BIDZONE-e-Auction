export interface Watchlist {
  id: number;
  userId: number;
  auctionId: number;
  addedAt: Date;
  notifyOnBid: boolean;
  notifyBeforeEnd: boolean;
  customNote: string;
}

export interface CreateWatchlistRequest {
  userId: number;
  auctionId: number;
  notifyOnBid?: boolean;
  notifyBeforeEnd?: boolean;
  customNote?: string;
}

export interface WatchlistItem {
  watchlistId: number;
  auction: {
    auctionId: number;
    title: string;
    currentPrice: number;
    endDate: Date;
    status: string;
    imageUrl?: string;
  };
  addedAt: Date;
  notifyOnBid: boolean;
  notifyBeforeEnd: boolean;
  customNote?: string;
}
