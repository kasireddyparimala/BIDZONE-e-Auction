package com.example.springapp.Repository;

import com.example.springapp.Model.Auction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AuctionRepository extends JpaRepository<Auction, Long> {
    
    // Basic queries
    List<Auction> findByStatus(Auction.AuctionStatus status);
    Optional<Auction> findByProductId(Long productId);
    List<Auction> findByStatusAndEndTimeAfter(Auction.AuctionStatus status, LocalDateTime endTime);
    
    // JPQL Queries
    @Query("SELECT a FROM Auction a WHERE a.status = :status AND a.endTime > :currentTime")
    List<Auction> findActiveAuctionsAfterTime(@Param("status") Auction.AuctionStatus status, @Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT a FROM Auction a WHERE a.startTime <= :currentTime AND a.endTime >= :currentTime AND a.status = 'ACTIVE'")
    List<Auction> findCurrentlyActiveAuctions(@Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT a FROM Auction a WHERE a.endTime < :currentTime AND a.status = 'ACTIVE'")
    List<Auction> findExpiredAuctions(@Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT a FROM Auction a WHERE a.product.seller.id = :sellerId")
    List<Auction> findAuctionsBySeller(@Param("sellerId") Long sellerId);
    
    @Query("SELECT a FROM Auction a WHERE a.product.category.id = :categoryId AND a.status = 'ACTIVE'")
    List<Auction> findActiveAuctionsByCategory(@Param("categoryId") Long categoryId);
    
    @Query("SELECT a FROM Auction a WHERE a.reservePrice IS NOT NULL AND a.reservePrice > 0")
    List<Auction> findAuctionsWithReservePrice();
    
    @Query("SELECT a FROM Auction a WHERE a.id IN (SELECT b.auction.id FROM Bid b WHERE b.bidder.id = :bidderId)")
    List<Auction> findAuctionsWhereUserBid(@Param("bidderId") Long bidderId);
    
    @Query("SELECT a FROM Auction a WHERE a.id NOT IN (SELECT b.auction.id FROM Bid b)")
    List<Auction> findAuctionsWithoutBids();
    
    @Query("SELECT a FROM Auction a WHERE a.id IN (SELECT b.auction.id FROM Bid b GROUP BY b.auction.id HAVING COUNT(b) >= :minBidCount)")
    List<Auction> findAuctionsWithMinimumBids(@Param("minBidCount") Long minBidCount);
    
    @Query("SELECT a FROM Auction a ORDER BY a.endTime ASC")
    List<Auction> findAuctionsOrderByEndTimeAsc();
    
    @Query("SELECT a FROM Auction a WHERE a.createdAt >= :startDate AND a.createdAt <= :endDate")
    List<Auction> findAuctionsCreatedBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(a) FROM Auction a WHERE a.status = :status")
    Long countAuctionsByStatus(@Param("status") Auction.AuctionStatus status);
    
    @Query("SELECT a FROM Auction a WHERE a.product.name LIKE %:keyword% OR a.product.description LIKE %:keyword%")
    List<Auction> findAuctionsByProductKeyword(@Param("keyword") String keyword);
    
    @Query("SELECT a FROM Auction a WHERE a.endTime BETWEEN :startTime AND :endTime")
    List<Auction> findAuctionsEndingBetween(@Param("startTime") LocalDateTime startTime, @Param("endTime") LocalDateTime endTime);
}
