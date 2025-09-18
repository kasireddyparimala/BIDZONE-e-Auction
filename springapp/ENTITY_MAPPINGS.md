# Bidzone Entity Mappings Documentation

## 🗂️ **Complete Entity Relationship Overview**

### **Existing Models (7 entities):**
1. **User** - User accounts and authentication
2. **Product** - Auction items/products
3. **Auction** - Bidding sessions
4. **Bid** - User bids on auctions
5. **Category** - Product categorization
6. **Payment** - Transaction processing
7. **Notification** - User alerts and messages

### **New Models (4 entities):**
8. **UserProfile** - Extended user information
9. **Review** - User ratings and feedback
10. **Watchlist** - User's saved auctions
11. **Shipping** - Order fulfillment and delivery

---

## 🔗 **Entity Relationships & Mappings**

### **1. User ↔ UserProfile (One-to-One)**
```java
// User.java
@OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private UserProfile userProfile;

// UserProfile.java
@OneToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "user_id")
private User user;
```
**Purpose**: Extended user information (profile details, verification status, ratings)

### **2. User ↔ Review (One-to-Many)**
```java
// User.java
@OneToMany(mappedBy = "reviewer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Review> reviewsGiven;

@OneToMany(mappedBy = "reviewee", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Review> reviewsReceived;

// Review.java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "reviewer_id")
private User reviewer;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "reviewee_id")
private User reviewee;
```
**Purpose**: User ratings and feedback system

### **3. User ↔ Watchlist (One-to-Many)**
```java
// User.java
@OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Watchlist> watchlists;

// Watchlist.java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "user_id")
private User user;
```
**Purpose**: Users can save auctions they're interested in

### **4. Auction ↔ Watchlist (One-to-Many)**
```java
// Auction.java
@OneToMany(mappedBy = "auction", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Watchlist> watchlists;

// Watchlist.java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "auction_id")
private Auction auction;
```
**Purpose**: Multiple users can watch the same auction

### **5. Auction ↔ Review (One-to-Many)**
```java
// Auction.java
@OneToMany(mappedBy = "auction", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Review> reviews;

// Review.java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "auction_id")
private Auction auction;
```
**Purpose**: Reviews can be associated with specific auctions

### **6. Auction ↔ Shipping (One-to-One)**
```java
// Auction.java
@OneToOne(mappedBy = "auction", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private Shipping shipping;

// Shipping.java
@OneToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "auction_id")
private Auction auction;
```
**Purpose**: Each auction can have shipping information

### **7. User ↔ Shipping (One-to-Many)**
```java
// User.java
@OneToMany(mappedBy = "seller", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Shipping> shipmentsAsSeller;

@OneToMany(mappedBy = "buyer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
private List<Shipping> shipmentsAsBuyer;

// Shipping.java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "seller_id")
private User seller;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "buyer_id")
private User buyer;
```
**Purpose**: Users can be both sellers and buyers in shipping transactions

---

## 📊 **Complete Entity Mapping Summary**

| **Entity** | **Relationships** | **Cardinality** |
|------------|------------------|-----------------|
| **User** | UserProfile, Review, Watchlist, Shipping, Product, Bid, Payment, Notification | 1:1, 1:M, 1:M, 1:M, 1:M, 1:M, 1:M, 1:M |
| **UserProfile** | User | 1:1 |
| **Product** | Category, User (seller), Auction | M:1, M:1, 1:1 |
| **Auction** | Product, Bid, Payment, Notification, Review, Watchlist, Shipping | 1:1, 1:M, 1:1, 1:M, 1:M, 1:M, 1:1 |
| **Bid** | Auction, User (bidder) | M:1, M:1 |
| **Category** | Product, Category (parent/child) | 1:M, 1:M |
| **Payment** | Auction, User (payer), User (receiver) | 1:1, M:1, M:1 |
| **Notification** | User, Auction, Bid | M:1, M:1, M:1 |
| **Review** | User (reviewer), User (reviewee), Auction | M:1, M:1, M:1 |
| **Watchlist** | User, Auction | M:1, M:1 |
| **Shipping** | Auction, User (seller), User (buyer) | 1:1, M:1, M:1 |

---

## 🎯 **Key Features of New Entities**

### **1. UserProfile Entity**
- **Extended user information**: First name, last name, phone, address
- **Verification system**: Seller/buyer verification status
- **Rating system**: User ratings and total rating count
- **Profile customization**: Bio, profile image, personal details

### **2. Review Entity**
- **Multi-type reviews**: Seller, buyer, and product reviews
- **Rating system**: 1-5 star ratings with text feedback
- **Moderation**: Review status (pending, approved, rejected)
- **Helpfulness tracking**: Users can mark reviews as helpful/not helpful
- **Anonymous option**: Users can post anonymous reviews

### **3. Watchlist Entity**
- **Auction tracking**: Users can save auctions they're interested in
- **Auto-bidding**: Set maximum bid amounts for automatic bidding
- **Notifications**: Enable/disable notifications for watched auctions
- **Bid management**: Track maximum bid amounts for watched items

### **4. Shipping Entity**
- **Order fulfillment**: Complete shipping and delivery management
- **Multiple shipping methods**: Standard, express, overnight, pickup, international
- **Tracking system**: Tracking numbers and delivery status
- **Address management**: Shipping addresses for buyers
- **Delivery tracking**: Estimated and actual delivery dates

---

## 🔧 **Database Schema Updates**

### **New Tables to Create:**
```sql
-- User Profiles
CREATE TABLE user_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone_number VARCHAR(15),
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'),
    bio VARCHAR(500),
    profile_image_url VARCHAR(500),
    address VARCHAR(200),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    verification_status ENUM('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED') DEFAULT 'UNVERIFIED',
    is_seller_verified BOOLEAN DEFAULT FALSE,
    is_buyer_verified BOOLEAN DEFAULT FALSE,
    rating DOUBLE DEFAULT 0.0,
    total_ratings INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Reviews
CREATE TABLE reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    reviewer_id BIGINT NOT NULL,
    reviewee_id BIGINT NOT NULL,
    auction_id BIGINT,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text VARCHAR(1000),
    review_type ENUM('SELLER_REVIEW', 'BUYER_REVIEW', 'PRODUCT_REVIEW') NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'HIDDEN') DEFAULT 'PENDING',
    is_anonymous BOOLEAN DEFAULT FALSE,
    helpful_count INT DEFAULT 0,
    not_helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewee_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (auction_id) REFERENCES auctions(id) ON DELETE SET NULL
);

-- Watchlists
CREATE TABLE watchlists (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    auction_id BIGINT NOT NULL,
    max_bid_amount DOUBLE,
    auto_bid_enabled BOOLEAN DEFAULT FALSE,
    notification_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (auction_id) REFERENCES auctions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_auction (user_id, auction_id)
);

-- Shipping
CREATE TABLE shipping (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    auction_id BIGINT NOT NULL UNIQUE,
    seller_id BIGINT NOT NULL,
    buyer_id BIGINT NOT NULL,
    shipping_cost DECIMAL(10,2) NOT NULL,
    shipping_method ENUM('STANDARD', 'EXPRESS', 'OVERNIGHT', 'PICKUP', 'INTERNATIONAL') NOT NULL,
    status ENUM('PENDING', 'PROCESSING', 'SHIPPED', 'IN_TRANSIT', 'DELIVERED', 'FAILED_DELIVERY', 'RETURNED', 'CANCELLED') DEFAULT 'PENDING',
    tracking_number VARCHAR(200),
    shipping_address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    estimated_delivery_date TIMESTAMP NULL,
    actual_delivery_date TIMESTAMP NULL,
    shipped_date TIMESTAMP NULL,
    notes VARCHAR(1000),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (auction_id) REFERENCES auctions(id) ON DELETE CASCADE,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 🚀 **Benefits of These Entity Mappings**

1. **Enhanced User Experience**: User profiles, watchlists, and reviews
2. **Trust & Safety**: User verification and rating systems
3. **Complete E-commerce**: Shipping and delivery management
4. **User Engagement**: Watchlists and notification systems
5. **Quality Control**: Review moderation and feedback systems
6. **Business Intelligence**: User behavior tracking and analytics

Your Bidzone application now has a complete, enterprise-level entity model! 🎯
