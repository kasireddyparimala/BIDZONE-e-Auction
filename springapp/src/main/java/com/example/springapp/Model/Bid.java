package com.example.springapp.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bids")
public class Bid {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "auction_id")
    @NotNull(message = "Auction is required")
    private Auction auction;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "bidder_id")
    @NotNull(message = "Bidder is required")
    private User bidder;
    
    @NotNull(message = "Bid amount is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Bid amount must be greater than 0")
    @Column(name = "bid_amount")
    private BigDecimal bidAmount;
    
    @Column(name = "bid_time")
    private LocalDateTime bidTime;
    
    @Enumerated(EnumType.STRING)
    @NotNull(message = "Bid status is required")
    private BidStatus status;
    
    @Column(name = "is_winning_bid")
    private Boolean isWinningBid = false;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    // Enums
    public enum BidStatus {
        ACTIVE, OUTBID, WON, LOST, CANCELLED
    }
    
    // Constructors
    public Bid() {
        this.bidTime = LocalDateTime.now();
        this.createdAt = LocalDateTime.now();
        this.status = BidStatus.ACTIVE;
    }
    
    public Bid(Auction auction, User bidder, BigDecimal bidAmount) {
        this();
        this.auction = auction;
        this.bidder = bidder;
        this.bidAmount = bidAmount;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Auction getAuction() {
        return auction;
    }
    
    public void setAuction(Auction auction) {
        this.auction = auction;
    }
    
    public User getBidder() {
        return bidder;
    }
    
    public void setBidder(User bidder) {
        this.bidder = bidder;
    }
    
    public BigDecimal getBidAmount() {
        return bidAmount;
    }
    
    public void setBidAmount(BigDecimal bidAmount) {
        this.bidAmount = bidAmount;
    }
    
    public LocalDateTime getBidTime() {
        return bidTime;
    }
    
    public void setBidTime(LocalDateTime bidTime) {
        this.bidTime = bidTime;
    }
    
    public BidStatus getStatus() {
        return status;
    }
    
    public void setStatus(BidStatus status) {
        this.status = status;
    }
    
    public Boolean getIsWinningBid() {
        return isWinningBid;
    }
    
    public void setIsWinningBid(Boolean isWinningBid) {
        this.isWinningBid = isWinningBid;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
