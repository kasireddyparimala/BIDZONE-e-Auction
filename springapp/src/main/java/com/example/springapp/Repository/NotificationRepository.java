package com.example.springapp.Repository;

import com.example.springapp.Model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    // Basic queries
    List<Notification> findByUserId(Long userId);
    List<Notification> findByUserIdAndIsReadFalse(Long userId);
    List<Notification> findByType(Notification.NotificationType type);
    List<Notification> findByStatus(Notification.NotificationStatus status);
    List<Notification> findByIsReadFalse();
    List<Notification> findByRelatedAuctionId(Long auctionId);
    List<Notification> findByRelatedBidId(Long bidId);
    
    // JPQL Queries
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.type = :type")
    List<Notification> findByUserAndType(@Param("userId") Long userId, @Param("type") Notification.NotificationType type);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.isRead = false AND n.type = :type")
    List<Notification> findUnreadByUserAndType(@Param("userId") Long userId, @Param("type") Notification.NotificationType type);
    
    @Query("SELECT n FROM Notification n WHERE n.createdAt >= :startDate AND n.createdAt <= :endDate")
    List<Notification> findByCreatedDateBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.createdAt >= :startDate")
    List<Notification> findByUserAfterDate(@Param("userId") Long userId, @Param("startDate") LocalDateTime startDate);
    
    @Query("SELECT n FROM Notification n WHERE n.type = :type AND n.status = :status")
    List<Notification> findByTypeAndStatus(@Param("type") Notification.NotificationType type, @Param("status") Notification.NotificationStatus status);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.isRead = false ORDER BY n.createdAt DESC")
    List<Notification> findUnreadByUserOrderByDateDesc(@Param("userId") Long userId);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId ORDER BY n.createdAt DESC")
    List<Notification> findByUserOrderByDateDesc(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.id = :userId AND n.isRead = false")
    Long countUnreadByUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.id = :userId")
    Long countByUser(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.type = :type")
    Long countByType(@Param("type") Notification.NotificationType type);
    
    @Query("SELECT n FROM Notification n WHERE n.relatedAuctionId = :auctionId AND n.type = :type")
    List<Notification> findByAuctionAndType(@Param("auctionId") Long auctionId, @Param("type") Notification.NotificationType type);
    
    @Query("SELECT n FROM Notification n WHERE n.relatedBidId = :bidId AND n.type = :type")
    List<Notification> findByBidAndType(@Param("bidId") Long bidId, @Param("type") Notification.NotificationType type);
    
    @Query("SELECT n FROM Notification n WHERE n.status = 'PENDING' AND n.createdAt < :cutoffDate")
    List<Notification> findPendingNotificationsOlderThan(@Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.isRead = false AND n.type IN :types")
    List<Notification> findUnreadByUserAndTypes(@Param("userId") Long userId, @Param("types") List<Notification.NotificationType> types);
    
    @Query("SELECT n FROM Notification n WHERE n.message LIKE %:keyword%")
    List<Notification> findByMessageContaining(@Param("keyword") String keyword);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.createdAt >= :date ORDER BY n.createdAt DESC")
    List<Notification> findRecentByUser(@Param("userId") Long userId, @Param("date") LocalDateTime date);
}
