package com.example.springapp.Repository;

import com.example.springapp.Model.Bid;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BidRepository extends JpaRepository<Bid, Long> {
    
    // Basic queries
    List<Bid> findByAuctionId(Long auctionId);
    List<Bid> findByBidderId(Long bidderId);
    List<Bid> findByIsWinningBidTrue();
    List<Bid> findByStatus(Bid.BidStatus status);
    List<Bid> findByAuctionIdOrderByBidAmountDesc(Long auctionId);
    
    // JPQL Queries
    @Query("SELECT b FROM Bid b WHERE b.auction.id = :auctionId AND b.bidAmount = (SELECT MAX(b2.bidAmount) FROM Bid b2 WHERE b2.auction.id = :auctionId)")
    List<Bid> findHighestBidsByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.status = 'ACTIVE'")
    List<Bid> findActiveBidsByBidder(@Param("bidderId") Long bidderId);
    
    @Query("SELECT b FROM Bid b WHERE b.auction.id = :auctionId AND b.bidAmount >= :minAmount")
    List<Bid> findBidsByAuctionAndMinAmount(@Param("auctionId") Long auctionId, @Param("minAmount") BigDecimal minAmount);
    
    @Query("SELECT b FROM Bid b WHERE b.bidTime >= :startTime AND b.bidTime <= :endTime")
    List<Bid> findBidsBetweenTime(@Param("startTime") LocalDateTime startTime, @Param("endTime") LocalDateTime endTime);
    
    @Query("SELECT b FROM Bid b WHERE b.auction.product.seller.id = :sellerId")
    List<Bid> findBidsOnSellerProducts(@Param("sellerId") Long sellerId);
    
    @Query("SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.auction.status = 'ACTIVE'")
    List<Bid> findActiveBidsByBidderOnActiveAuctions(@Param("bidderId") Long bidderId);
    
    @Query("SELECT b FROM Bid b WHERE b.auction.id = :auctionId ORDER BY b.bidAmount DESC, b.bidTime ASC")
    List<Bid> findBidsByAuctionOrderByAmountAndTime(@Param("auctionId") Long auctionId);
    
    @Query("SELECT COUNT(b) FROM Bid b WHERE b.auction.id = :auctionId")
    Long countBidsByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT COUNT(b) FROM Bid b WHERE b.bidder.id = :bidderId")
    Long countBidsByBidder(@Param("bidderId") Long bidderId);
    
    @Query("SELECT MAX(b.bidAmount) FROM Bid b WHERE b.auction.id = :auctionId")
    BigDecimal getMaxBidAmountByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT AVG(b.bidAmount) FROM Bid b WHERE b.auction.id = :auctionId")
    BigDecimal getAverageBidAmountByAuction(@Param("auctionId") Long auctionId);
    
    @Query("SELECT b FROM Bid b WHERE b.bidder.id = :bidderId AND b.isWinningBid = true")
    List<Bid> findWinningBidsByBidder(@Param("bidderId") Long bidderId);
    
    @Query("SELECT b FROM Bid b WHERE b.status = 'OUTBID' AND b.bidder.id = :bidderId")
    List<Bid> findOutbidBidsByBidder(@Param("bidderId") Long bidderId);
    
    @Query("SELECT b FROM Bid b WHERE b.auction.endTime < :currentTime AND b.status = 'ACTIVE'")
    List<Bid> findActiveBidsOnExpiredAuctions(@Param("currentTime") LocalDateTime currentTime);
}
