package com.example.springapp.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "watchlists")
public class Watchlist {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @NotNull(message = "User is required")
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "auction_id")
    @NotNull(message = "Auction is required")
    private Auction auction;
    
    @Column(name = "max_bid_amount")
    private Double maxBidAmount;
    
    @Column(name = "auto_bid_enabled")
    private Boolean autoBidEnabled = false;
    
    @Column(name = "notification_enabled")
    private Boolean notificationEnabled = true;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public Watchlist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    public Watchlist(User user, Auction auction) {
        this();
        this.user = user;
        this.auction = auction;
    }
    
    public Watchlist(User user, Auction auction, Double maxBidAmount, Boolean autoBidEnabled) {
        this(user, auction);
        this.maxBidAmount = maxBidAmount;
        this.autoBidEnabled = autoBidEnabled;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public Auction getAuction() {
        return auction;
    }
    
    public void setAuction(Auction auction) {
        this.auction = auction;
    }
    
    public Double getMaxBidAmount() {
        return maxBidAmount;
    }
    
    public void setMaxBidAmount(Double maxBidAmount) {
        this.maxBidAmount = maxBidAmount;
    }
    
    public Boolean getAutoBidEnabled() {
        return autoBidEnabled;
    }
    
    public void setAutoBidEnabled(Boolean autoBidEnabled) {
        this.autoBidEnabled = autoBidEnabled;
    }
    
    public Boolean getNotificationEnabled() {
        return notificationEnabled;
    }
    
    public void setNotificationEnabled(Boolean notificationEnabled) {
        this.notificationEnabled = notificationEnabled;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
