package com.example.springapp.Repository;

import com.example.springapp.Model.Watchlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface WatchlistRepository extends JpaRepository<Watchlist, Long> {
    
    // Basic queries
    List<Watchlist> findByUserId(Long userId);
    List<Watchlist> findByAuctionId(Long auctionId);
    Optional<Watchlist> findByUserIdAndAuctionId(Long userId, Long auctionId);
    List<Watchlist> findByAutoBidEnabled(Boolean autoBidEnabled);
    List<Watchlist> findByNotificationEnabled(Boolean notificationEnabled);
    
    // JPQL Queries
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.autoBidEnabled = true")
    List<Watchlist> findAutoBidWatchlistsByUser(@Param("userId") Long userId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.notificationEnabled = true")
    List<Watchlist> findNotificationEnabledWatchlistsByUser(@Param("userId") Long userId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.auction.id = :auctionId AND w.autoBidEnabled = true")
    List<Watchlist> findAutoBidWatchlistsByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.maxBidAmount IS NOT NULL")
    List<Watchlist> findWatchlistsWithMaxBidByUser(@Param("userId") Long userId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.maxBidAmount >= :minAmount")
    List<Watchlist> findWatchlistsWithMinBidByUser(@Param("userId") Long userId, @Param("minAmount") Double minAmount);
    
    @Query("SELECT w FROM Watchlist w WHERE w.auction.id IN (SELECT a.id FROM Auction a WHERE a.status = 'ACTIVE')")
    List<Watchlist> findWatchlistsForActiveAuctions();
    
    @Query("SELECT w FROM Watchlist w WHERE w.auction.id IN (SELECT a.id FROM Auction a WHERE a.status = 'COMPLETED')")
    List<Watchlist> findWatchlistsForCompletedAuctions();
    
    @Query("SELECT w FROM Watchlist w WHERE w.createdAt >= :startDate AND w.createdAt <= :endDate")
    List<Watchlist> findWatchlistsCreatedBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(w) FROM Watchlist w WHERE w.user.id = :userId")
    Long countWatchlistsByUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(w) FROM Watchlist w WHERE w.auction.id = :auctionId")
    Long countWatchlistsByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId ORDER BY w.createdAt DESC")
    List<Watchlist> findWatchlistsByUserOrderByDateDesc(@Param("userId") Long userId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.auction.id = :auctionId ORDER BY w.createdAt DESC")
    List<Watchlist> findWatchlistsByAuctionOrderByDateDesc(@Param("auctionId") Long auctionId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.endTime > :currentTime)")
    List<Watchlist> findActiveWatchlistsByUser(@Param("userId") Long userId, @Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.endTime <= :currentTime)")
    List<Watchlist> findExpiredWatchlistsByUser(@Param("userId") Long userId, @Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT w FROM Watchlist w WHERE w.auction.id IN (SELECT a.id FROM Auction a WHERE a.endTime BETWEEN :startTime AND :endTime)")
    List<Watchlist> findWatchlistsForAuctionsEndingBetween(@Param("startTime") LocalDateTime startTime, @Param("endTime") LocalDateTime endTime);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.product.category.id = :categoryId)")
    List<Watchlist> findWatchlistsByUserAndCategory(@Param("userId") Long userId, @Param("categoryId") Long categoryId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.product.seller.id = :sellerId)")
    List<Watchlist> findWatchlistsByUserAndSeller(@Param("userId") Long userId, @Param("sellerId") Long sellerId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.maxBidAmount IS NOT NULL AND w.autoBidEnabled = true")
    List<Watchlist> findAutoBidWatchlistsWithMaxBid();
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.product.name LIKE %:keyword% OR a.product.description LIKE %:keyword%)")
    List<Watchlist> findWatchlistsByUserAndProductKeyword(@Param("userId") Long userId, @Param("keyword") String keyword);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.reservePrice IS NOT NULL AND a.reservePrice >= :minBid)")
    List<Watchlist> findWatchlistsByUserAndMinBid(@Param("userId") Long userId, @Param("minBid") Double minBid);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.reservePrice IS NOT NULL AND a.reservePrice <= :maxBid)")
    List<Watchlist> findWatchlistsByUserAndMaxBid(@Param("userId") Long userId, @Param("maxBid") Double maxBid);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.reservePrice IS NOT NULL AND a.reservePrice > 0)")
    List<Watchlist> findWatchlistsByUserForAuctionsWithReserve(@Param("userId") Long userId);
    
    @Query("SELECT w FROM Watchlist w WHERE w.user.id = :userId AND w.auction.id IN (SELECT a.id FROM Auction a WHERE a.reservePrice IS NULL OR a.reservePrice = 0)")
    List<Watchlist> findWatchlistsByUserForAuctionsWithoutReserve(@Param("userId") Long userId);
}

