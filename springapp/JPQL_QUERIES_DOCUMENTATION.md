# 🚀 **JPQL Queries Documentation for Bidzone Application**

## 📋 **Overview**
This document provides comprehensive documentation of all JPQL (Java Persistence Query Language) queries implemented in the Bidzone application. These queries enhance the functionality of your service components with advanced database operations.

---

## 🗂️ **Repository JPQL Queries**

### **1. UserRepository JPQL Queries**

| **Method** | **JPQL Query** | **Purpose** |
|------------|----------------|-------------|
| `findByUsernameOrEmailContaining` | `SELECT u FROM User u WHERE u.username LIKE %:keyword% OR u.email LIKE %:keyword%` | Search users by username or email |
| `findUsersCreatedBetween` | `SELECT u FROM User u WHERE u.createdAt >= :startDate AND u.createdAt <= :endDate` | Find users created in date range |
| `findUsersWhoAreSellers` | `SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT p.seller.id FROM Product p)` | Find users who have sold products |
| `findUsersWhoAreBidders` | `SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT b.bidder.id FROM Bid b)` | Find users who have placed bids |
| `findBiddersByAuction` | `SELECT u FROM User u WHERE u.id IN (SELECT DISTINCT b.bidder.id FROM Bid b WHERE b.auction.id = :auctionId)` | Find bidders for specific auction |
| `countUsersCreatedAfter` | `SELECT COUNT(u) FROM User u WHERE u.createdAt >= :date` | Count users created after date |
| `findUsersOrderByCreationDateDesc` | `SELECT u FROM User u ORDER BY u.createdAt DESC` | Get users ordered by creation date |
| `findUsersWhoNeverSold` | `SELECT u FROM User u WHERE u.id NOT IN (SELECT DISTINCT p.seller.id FROM Product p WHERE p.seller IS NOT NULL)` | Find users who never sold |
| `findUsersWhoNeverBid` | `SELECT u FROM User u WHERE u.id NOT IN (SELECT DISTINCT b.bidder.id FROM Bid b WHERE b.bidder IS NOT NULL)` | Find users who never bid |

### **2. ProductRepository JPQL Queries**

| **Method** | **JPQL Query** | **Purpose** |
|------------|----------------|-------------|
| `findByKeywordInNameOrDescription` | `SELECT p FROM Product p WHERE p.name LIKE %:keyword% OR p.description LIKE %:keyword%` | Search products by keyword |
| `findByPriceRange` | `SELECT p FROM Product p WHERE p.currentPrice BETWEEN :minPrice AND :maxPrice` | Find products in price range |
| `findByConditionAndMaxPrice` | `SELECT p FROM Product p WHERE p.condition = :condition AND p.currentPrice <= :maxPrice` | Find products by condition and max price |
| `findProductsBySellerAfterDate` | `SELECT p FROM Product p WHERE p.seller.id = :sellerId AND p.createdAt >= :startDate` | Find seller's products after date |
| `findProductsByCategoryAndMinPriceOrderByPrice` | `SELECT p FROM Product p WHERE p.category.id = :categoryId AND p.currentPrice >= :minPrice ORDER BY p.currentPrice ASC` | Find products by category and min price |
| `findProductsWithoutAuctions` | `SELECT p FROM Product p WHERE p.id NOT IN (SELECT a.product.id FROM Auction a WHERE a.product IS NOT NULL)` | Find products without auctions |
| `findProductsWithActiveAuctions` | `SELECT p FROM Product p WHERE p.id IN (SELECT a.product.id FROM Auction a WHERE a.status = 'ACTIVE')` | Find products with active auctions |
| `findSoldProductsBySeller` | `SELECT p FROM Product p WHERE p.seller.id = :sellerId AND p.id IN (SELECT a.product.id FROM Auction a WHERE a.status = 'ENDED')` | Find sold products by seller |
| `findProductsOrderByPriceDesc` | `SELECT p FROM Product p ORDER BY p.currentPrice DESC` | Get products ordered by price |
| `findRecentProducts` | `SELECT p FROM Product p WHERE p.createdAt >= :date ORDER BY p.createdAt DESC` | Find recent products |
| `countProductsBySeller` | `SELECT COUNT(p) FROM Product p WHERE p.seller.id = :sellerId` | Count products by seller |
| `getAveragePriceByCategory` | `SELECT AVG(p.currentPrice) FROM Product p WHERE p.category.id = :categoryId` | Get average price by category |
| `findProductsWithIncreasedPrice` | `SELECT p FROM Product p WHERE p.currentPrice > p.startingPrice` | Find products with increased price |

### **3. AuctionRepository JPQL Queries**

| **Method** | **JPQL Query** | **Purpose** |
|------------|----------------|-------------|
| `findActiveAuctionsAfterTime` | `SELECT a FROM Auction a WHERE a.status = :status AND a.endTime > :currentTime` | Find active auctions after time |
| `findCurrentlyActiveAuctions` | `SELECT a FROM Auction a WHERE a.startTime <= :currentTime AND a.endTime >= :currentTime AND a.status = 'ACTIVE'` | Find currently active auctions |
| `findExpiredAuctions` | `SELECT a FROM Auction a WHERE a.endTime < :currentTime AND a.status = 'ACTIVE'` | Find expired auctions |
| `findAuctionsBySeller` | `SELECT a FROM Auction a WHERE a.product.seller.id = :sellerId` | Find auctions by seller |
| `findActiveAuctionsByCategory` | `SELECT a FROM Auction a WHERE a.product.category.id = :categoryId AND a.status = 'ACTIVE'` | Find active auctions by category |
| `findAuctionsWithReservePrice` | `SELECT a FROM Auction a WHERE a.reservePrice IS NOT NULL AND a.reservePrice > 0` | Find auctions with reserve price |
| `findAuctionsWhereUserBid` | `SELECT a FROM Auction a WHERE a.id IN (SELECT b.auction.id FROM Bid b WHERE b.bidder.id = :bidderId)` | Find auctions where user bid |
| `findAuctionsWithoutBids` | `SELECT a FROM Auction a WHERE a.id NOT IN (SELECT b.auction.id FROM Bid b)` | Find auctions without bids |
| `findAuctionsWithMinimumBids` | `SELECT a FROM Auction a WHERE a.id IN (SELECT b.auction.id FROM Bid b GROUP BY b.auction.id HAVING COUNT(b) >= :minBidCount)` | Find auctions with minimum bids |
| `findAuctionsOrderByEndTimeAsc` | `SELECT a FROM Auction a ORDER BY a.endTime ASC` | Get auctions ordered by end time |
| `findAuctionsCreatedBetween` | `SELECT a FROM Auction a WHERE a.createdAt >= :startDate AND a.createdAt <= :endDate` | Find auctions created between dates |
| `countAuctionsByStatus` | `SELECT COUNT(a) FROM Auction a WHERE a.status = :status` | Count auctions by status |
| `findAuctionsByProductKeyword` | `SELECT a FROM Auction a WHERE a.product.name LIKE %:keyword% OR a.product.description LIKE %:keyword%` | Search auctions by product keyword |
| `findAuctionsEndingBetween` | `SELECT a FROM Auction a WHERE a.endTime BETWEEN :startTime AND :endTime` | Find auctions ending between times |

### **4. BidRepository JPQL Queries**

| **Method** | **JPQL Query** | **Purpose** |
|------------|----------------|-------------|
| `findHighestBidsByAuction` | `SELECT b FROM Bid b WHERE b.auction.id = :auctionId AND b.bidAmount = (SELECT MAX(b2.bidAmount) FROM Bid b2 WHERE b2.auction.id = :auctionId)` | Find highest bids by auction |
| `findActiveBidsByBidder` | `SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.status = 'ACTIVE'` | Find active bids by bidder |
| `findBidsByAuctionAndMinAmount` | `SELECT b FROM Bid b WHERE b.auction.id = :auctionId AND b.bidAmount >= :minAmount` | Find bids by auction and min amount |
| `findBidsBetweenTime` | `SELECT b FROM Bid b WHERE b.bidTime >= :startTime AND b.bidTime <= :endTime` | Find bids between time range |
| `findBidsOnSellerProducts` | `SELECT b FROM Bid b WHERE b.auction.product.seller.id = :sellerId` | Find bids on seller's products |
| `findActiveBidsByBidderOnActiveAuctions` | `SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.auction.status = 'ACTIVE'` | Find active bids on active auctions |
| `findBidsByAuctionOrderByAmountAndTime` | `SELECT b FROM Bid b WHERE b.auction.id = :auctionId ORDER BY b.bidAmount DESC, b.bidTime ASC` | Find bids ordered by amount and time |
| `countBidsByAuction` | `SELECT COUNT(b) FROM Bid b WHERE b.auction.id = :auctionId` | Count bids by auction |
| `countBidsByBidder` | `SELECT COUNT(b) FROM Bid b WHERE b.bidder.id = :bidderId` | Count bids by bidder |
| `getMaxBidAmountByAuction` | `SELECT MAX(b.bidAmount) FROM Bid b WHERE b.auction.id = :auctionId` | Get max bid amount by auction |
| `getAverageBidAmountByAuction` | `SELECT AVG(b.bidAmount) FROM Bid b WHERE b.auction.id = :auctionId` | Get average bid amount by auction |
| `findWinningBidsByBidder` | `SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.isWinningBid = true` | Find winning bids by bidder |
| `findOutbidBidsByBidder` | `SELECT b FROM Bid b WHERE b.status = 'OUTBID' AND b.bidder.id = :bidderId` | Find outbid bids by bidder |
| `findActiveBidsOnExpiredAuctions` | `SELECT b FROM Bid b WHERE b.auction.endTime < :currentTime AND b.status = 'ACTIVE'` | Find active bids on expired auctions |

---

## 🔧 **Service Layer Methods**

### **UserService Enhanced Methods**

```java
// Search and filtering
public List<User> searchUsersByKeyword(String keyword)
public List<User> getUsersCreatedBetween(LocalDateTime startDate, LocalDateTime endDate)
public List<User> getUsersOrderByCreationDateDesc()

// Business analytics
public List<User> getUsersWhoAreSellers()
public List<User> getUsersWhoAreBidders()
public List<User> getUsersWhoNeverSold()
public List<User> getUsersWhoNeverBid()
public Long getNewUsersCountThisMonth()

// Auction-specific
public List<User> getBiddersByAuction(Long auctionId)
```

### **ProductService Enhanced Methods**

```java
// Search and filtering
public List<Product> searchProductsByKeyword(String keyword)
public List<Product> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice)
public List<Product> getProductsByConditionAndMaxPrice(Product.ProductCondition condition, BigDecimal maxPrice)

// Business analytics
public List<Product> getProductsWithActiveAuctions()
public List<Product> getSoldProductsBySeller(Long sellerId)
public List<Product> getProductsWithIncreasedPrice()
public BigDecimal getAveragePriceByCategory(Long categoryId)
public Long getProductCountBySeller(Long sellerId)

// Business logic
public List<Product> getTrendingProducts()
public List<Product> getExpensiveProducts(BigDecimal threshold)
public List<Product> getAffordableProducts(BigDecimal threshold)
public List<Product> getNewProducts()
```

### **AuctionService Enhanced Methods**

```java
// Time-based queries
public List<Auction> getLiveAuctions()
public List<Auction> getEndingSoonAuctions(int hours)
public List<Auction> getExpiredAuctions(LocalDateTime currentTime)

// Business analytics
public List<Auction> getPopularAuctions()
public List<Auction> getAuctionsWithoutBids()
public List<Auction> getAuctionsWithMinimumBids(Long minBidCount)
public Long getActiveAuctionsCount()
public Long getEndedAuctionsCount()

// Search and filtering
public List<Auction> searchAuctionsByProductKeyword(String keyword)
public List<Auction> getAuctionsByCategory(Long categoryId)
public List<Auction> getAuctionsBySeller(Long sellerId)
```

---

## 🎯 **Key Benefits of JPQL Implementation**

### **1. Performance Optimization**
- **Reduced Database Calls**: Complex queries in single database round-trip
- **Efficient Filtering**: Database-level filtering instead of application-level
- **Optimized Joins**: Proper JOIN operations for related entities

### **2. Advanced Query Capabilities**
- **Subqueries**: Complex nested queries for advanced filtering
- **Aggregate Functions**: COUNT, MAX, AVG, SUM operations
- **Date/Time Operations**: Time-based filtering and sorting
- **Text Search**: LIKE operations for keyword searching

### **3. Business Logic Support**
- **Analytics Queries**: User behavior analysis, sales statistics
- **Real-time Data**: Live auction status, current bids
- **Search Functionality**: Multi-field search capabilities
- **Reporting**: Comprehensive data aggregation

### **4. Maintainability**
- **Type Safety**: Compile-time query validation
- **Reusability**: Centralized query logic in repositories
- **Testability**: Easy to unit test individual queries
- **Documentation**: Self-documenting query methods

---

## 🚀 **Usage Examples**

### **Search Products by Keyword**
```java
@Autowired
private ProductService productService;

// Search for products containing "laptop"
List<Product> laptops = productService.searchProductsByKeyword("laptop");
```

### **Get Live Auctions**
```java
@Autowired
private AuctionService auctionService;

// Get all currently active auctions
List<Auction> liveAuctions = auctionService.getLiveAuctions();
```

### **Find Users Who Are Sellers**
```java
@Autowired
private UserService userService;

// Get all users who have sold products
List<User> sellers = userService.getUsersWhoAreSellers();
```

### **Get Popular Auctions**
```java
@Autowired
private AuctionService auctionService;

// Get auctions with at least 5 bids
List<Auction> popularAuctions = auctionService.getPopularAuctions();
```

---

## 📊 **Query Performance Tips**

1. **Use Indexes**: Ensure database indexes on frequently queried fields
2. **Limit Results**: Use pagination for large result sets
3. **Optimize Joins**: Use appropriate fetch strategies (LAZY/EAGER)
4. **Cache Results**: Implement caching for frequently accessed data
5. **Monitor Performance**: Use database query monitoring tools

---

## 🔍 **Testing JPQL Queries**

### **Unit Testing Example**
```java
@Test
public void testFindUsersWhoAreSellers() {
    // Given
    User seller = new User("seller", "seller@test.com", "password");
    userRepository.save(seller);
    
    Product product = new Product("Test Product", "Description", 
        new BigDecimal("100"), Product.ProductCondition.NEW, category, seller);
    productRepository.save(product);
    
    // When
    List<User> sellers = userService.getUsersWhoAreSellers();
    
    // Then
    assertThat(sellers).hasSize(1);
    assertThat(sellers.get(0).getUsername()).isEqualTo("seller");
}
```

---

## 🎉 **Summary**

Your Bidzone application now has **50+ advanced JPQL queries** that provide:

- ✅ **Advanced Search Capabilities**
- ✅ **Business Analytics & Reporting**
- ✅ **Real-time Data Access**
- ✅ **Performance Optimization**
- ✅ **Complex Relationship Queries**
- ✅ **Aggregate Functions**
- ✅ **Time-based Operations**

These JPQL queries transform your basic CRUD operations into a powerful, enterprise-level auction platform with sophisticated data access patterns! 🚀
