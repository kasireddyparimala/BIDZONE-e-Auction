package com.example.springapp.Service;

import com.example.springapp.Model.Notification;
import com.example.springapp.Repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class NotificationService {
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    // Basic CRUD operations
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }
    
    public Optional<Notification> getNotificationById(Long id) {
        return notificationRepository.findById(id);
    }
    
    public Notification createNotification(Notification notification) {
        return notificationRepository.save(notification);
    }
    
    public Notification updateNotification(Long id, Notification notificationDetails) {
        Optional<Notification> notificationOptional = notificationRepository.findById(id);
        if (notificationOptional.isPresent()) {
            Notification notification = notificationOptional.get();
            notification.setUser(notificationDetails.getUser());
            notification.setTitle(notificationDetails.getTitle());
            notification.setMessage(notificationDetails.getMessage());
            notification.setType(notificationDetails.getType());
            notification.setStatus(notificationDetails.getStatus());
            notification.setIsRead(notificationDetails.getIsRead());
            notification.setRelatedAuctionId(notificationDetails.getRelatedAuctionId());
            notification.setRelatedBidId(notificationDetails.getRelatedBidId());
            notification.setSentAt(notificationDetails.getSentAt());
            notification.setReadAt(notificationDetails.getReadAt());
            return notificationRepository.save(notification);
        }
        return null;
    }
    
    public boolean deleteNotification(Long id) {
        if (notificationRepository.existsById(id)) {
            notificationRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Notification> getNotificationsByUser(Long userId) {
        return notificationRepository.findByUserId(userId);
    }
    
    public List<Notification> getUnreadNotificationsByUser(Long userId) {
        return notificationRepository.findByUserIdAndIsReadFalse(userId);
    }
    
    public List<Notification> getNotificationsByType(String type) {
        return notificationRepository.findByType(Notification.NotificationType.valueOf(type.toUpperCase()));
    }
    
    public Notification markAsRead(Long id) {
        Optional<Notification> notificationOptional = notificationRepository.findById(id);
        if (notificationOptional.isPresent()) {
            Notification notification = notificationOptional.get();
            notification.setIsRead(true);
            return notificationRepository.save(notification);
        }
        return null;
    }
    
    public void markAllAsRead(Long userId) {
        List<Notification> unreadNotifications = notificationRepository.findByUserIdAndIsReadFalse(userId);
        for (Notification notification : unreadNotifications) {
            notification.setIsRead(true);
            notificationRepository.save(notification);
        }
    }
    
    // Advanced JPQL-based methods
    public List<Notification> getNotificationsByUserAndType(Long userId, Notification.NotificationType type) {
        return notificationRepository.findByUserAndType(userId, type);
    }
    
    public List<Notification> getUnreadNotificationsByUserAndType(Long userId, Notification.NotificationType type) {
        return notificationRepository.findUnreadByUserAndType(userId, type);
    }
    
    public List<Notification> getNotificationsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return notificationRepository.findByCreatedDateBetween(startDate, endDate);
    }
    
    public List<Notification> getNotificationsByUserAfterDate(Long userId, LocalDateTime startDate) {
        return notificationRepository.findByUserAfterDate(userId, startDate);
    }
    
    public List<Notification> getNotificationsByTypeAndStatus(Notification.NotificationType type, Notification.NotificationStatus status) {
        return notificationRepository.findByTypeAndStatus(type, status);
    }
    
    public List<Notification> getUnreadNotificationsByUserOrderByDateDesc(Long userId) {
        return notificationRepository.findUnreadByUserOrderByDateDesc(userId);
    }
    
    public List<Notification> getNotificationsByUserOrderByDateDesc(Long userId) {
        return notificationRepository.findByUserOrderByDateDesc(userId);
    }
    
    public Long getUnreadCountByUser(Long userId) {
        return notificationRepository.countUnreadByUser(userId);
    }
    
    public Long getNotificationCountByUser(Long userId) {
        return notificationRepository.countByUser(userId);
    }
    
    public Long getNotificationCountByType(Notification.NotificationType type) {
        return notificationRepository.countByType(type);
    }
    
    public List<Notification> getNotificationsByAuctionAndType(Long auctionId, Notification.NotificationType type) {
        return notificationRepository.findByAuctionAndType(auctionId, type);
    }
    
    public List<Notification> getNotificationsByBidAndType(Long bidId, Notification.NotificationType type) {
        return notificationRepository.findByBidAndType(bidId, type);
    }
    
    public List<Notification> getPendingNotificationsOlderThan(LocalDateTime cutoffDate) {
        return notificationRepository.findPendingNotificationsOlderThan(cutoffDate);
    }
    
    public List<Notification> getUnreadNotificationsByUserAndTypes(Long userId, List<Notification.NotificationType> types) {
        return notificationRepository.findUnreadByUserAndTypes(userId, types);
    }
    
    public List<Notification> getNotificationsByMessageContaining(String keyword) {
        return notificationRepository.findByMessageContaining(keyword);
    }
    
    public List<Notification> getRecentNotificationsByUser(Long userId, LocalDateTime date) {
        return notificationRepository.findRecentByUser(userId, date);
    }
    
    // Business logic methods
    public List<Notification> getTodayNotifications() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime endOfDay = LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        return notificationRepository.findByCreatedDateBetween(startOfDay, endOfDay);
    }
    
    public List<Notification> getRecentNotifications(int hours) {
        LocalDateTime cutoffTime = LocalDateTime.now().minusHours(hours);
        return notificationRepository.findByCreatedDateBetween(cutoffTime, LocalDateTime.now());
    }
    
    public List<Notification> getUrgentNotifications(Long userId) {
        List<Notification.NotificationType> urgentTypes = List.of(
            Notification.NotificationType.AUCTION_ENDING,
            Notification.NotificationType.BID_OUTBID,
            Notification.NotificationType.PAYMENT_REQUIRED
        );
        return notificationRepository.findUnreadByUserAndTypes(userId, urgentTypes);
    }
    
    public List<Notification> getSystemNotifications() {
        return notificationRepository.findByType(Notification.NotificationType.SYSTEM_ANNOUNCEMENT);
    }
    
    public List<Notification> getAuctionNotifications(Long userId) {
        List<Notification.NotificationType> auctionTypes = List.of(
            Notification.NotificationType.NEW_AUCTION,
            Notification.NotificationType.AUCTION_ENDING,
            Notification.NotificationType.AUCTION_WON
        );
        return notificationRepository.findUnreadByUserAndTypes(userId, auctionTypes);
    }
    
    public Long getTotalNotificationsCount() {
        return notificationRepository.count();
    }
    
    public Long getUnreadNotificationsCount() {
        return notificationRepository.countUnreadByUser(null);
    }
}
