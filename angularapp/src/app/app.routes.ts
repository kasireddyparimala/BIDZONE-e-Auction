import { Routes } from '@angular/router';
import { LoginComponent } from './component/admin/login/login';
import { SignupComponent } from './component/admin/signup/signup';
import { AuctionComponent } from './component/admin/auction/auction';
import { UserComponent } from './component/admin/user/user';
import { CategoryComponent } from './component/admin/category/category';
import { ProductComponent } from './component/admin/product/product';
import { BidComponent } from './component/admin/bid/bid';
import { PaymentComponent } from './component/admin/payment/payment';
import { ReviewComponent } from './component/admin/review/review';
import { ShippingComponent } from './component/admin/shipping/shipping';
import { NotificationComponent } from './component/admin/notification/notification';
import { UserProfileComponent as AdminUserProfileComponent } from './component/admin/user-profile/user-profile';
import { WatchlistComponent } from './component/admin/watchlist/watchlist';
import { UserDashboardComponent } from './component/website/user-dashboard/user-dashboard';
import { UserAuctionsComponent } from './component/website/user-auctions/user-auctions';
import { UserBidsComponent } from './component/website/user-bids/user-bids';
import { UserWatchlistComponent } from './component/website/user-watchlist/user-watchlist';
import { UserProfileComponent } from './component/website/user-profile/user-profile';
import { UserOrdersComponent } from './component/website/user-orders/user-orders';
import { UserNotificationsComponent } from './component/website/user-notifications/user-notifications';
import { UserSettingsComponent } from './component/website/user-settings/user-settings';

export const routes: Routes = [
  // Redirect empty path to login
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  
  // Authentication routes
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  
  // Admin routes
  { path: 'admin/auction', component: AuctionComponent },
  { path: 'admin/user', component: UserComponent },
  { path: 'admin/category', component: CategoryComponent },
  { path: 'admin/product', component: ProductComponent },
  { path: 'admin/bid', component: BidComponent },
  { path: 'admin/payment', component: PaymentComponent },
  { path: 'admin/review', component: ReviewComponent },
  { path: 'admin/shipping', component: ShippingComponent },
  { path: 'admin/notification', component: NotificationComponent },
  { path: 'admin/user-profile', component: AdminUserProfileComponent },
  { path: 'admin/watchlist', component: WatchlistComponent },
  
  // User routes
  { path: 'user/dashboard', component: UserDashboardComponent },
  { path: 'user/auctions', component: UserAuctionsComponent },
  { path: 'user/my-bids', component: UserBidsComponent },
  { path: 'user/watchlist', component: UserWatchlistComponent },
  { path: 'user/profile', component: UserProfileComponent },
  { path: 'user/orders', component: UserOrdersComponent },
  { path: 'user/notifications', component: UserNotificationsComponent },
  { path: 'user/settings', component: UserSettingsComponent },
  
  // Wildcard route - must be last
  { path: '**', redirectTo: '/login' }
];
