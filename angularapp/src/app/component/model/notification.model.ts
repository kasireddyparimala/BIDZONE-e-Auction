export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
  relatedEntityId?: number;
  relatedEntityType?: string;
}

export enum NotificationType {
  BID_PLACED = 'BID_PLACED',
  BID_WON = 'BID_WON',
  BID_OUTBID = 'BID_OUTBID',
  BID_ALERT = 'BID_ALERT',
  AUCTION_ENDING = 'AUCTION_ENDING',
  AUCTION_ENDED = 'AUCTION_ENDED',
  AUCTION_WON = 'AUCTION_WON',
  PAYMENT_RECEIVED = 'PAYMENT_RECEIVED',
  PAYMENT_REMINDER = 'PAYMENT_REMINDER',
  ITEM_SHIPPED = 'ITEM_SHIPPED',
  ORDER_UPDATE = 'ORDER_UPDATE',
  GENERAL = 'GENERAL'
}

export interface CreateNotificationRequest {
  userId: number;
  title: string;
  message: string;
  type: NotificationType;
  relatedEntityId?: number;
  relatedEntityType?: string;
}
