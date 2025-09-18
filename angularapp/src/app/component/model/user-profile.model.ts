export interface UserProfile {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  profileImage: string;
  bio: string;
  avatar: string;
  location: string;
  website: string;
  socialMedia: {
    twitter: string;
    instagram: string;
    facebook: string;
  };
  preferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    marketingEmails: boolean;
    bidAlerts: boolean;
    auctionEndingAlerts: boolean;
  };
  visibility: ProfileVisibility;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  bidNotifications: boolean;
  auctionEndNotifications: boolean;
  marketingEmails: boolean;
}

export interface PrivacySettings {
  profileVisibility: ProfileVisibility;
  showEmail: boolean;
  showPhone: boolean;
  showLocation: boolean;
  showBidHistory: boolean;
}

export enum ProfileVisibility {
  PUBLIC = 'PUBLIC',
  PRIVATE = 'PRIVATE',
  FRIENDS_ONLY = 'FRIENDS_ONLY'
}

export interface UpdateProfileRequest {
  bio?: string;
  avatar?: string;
  website?: string;
  location?: string;
  preferredCategories?: number[];
  notificationPreferences?: Partial<NotificationPreferences>;
  privacy?: Partial<PrivacySettings>;
}
