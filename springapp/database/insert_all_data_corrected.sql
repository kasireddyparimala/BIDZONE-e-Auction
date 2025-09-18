-- Corrected Database Population Script for BIDZONE Application
-- This script matches the actual table structures in your database

USE springapp;

-- Clear existing data in proper order (respecting foreign key constraints)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE notifications;
TRUNCATE TABLE payments;
TRUNCATE TABLE bids;
TRUNCATE TABLE auctions;
TRUNCATE TABLE watchlists;
TRUNCATE TABLE shipping;
TRUNCATE TABLE reviews;
TRUNCATE TABLE products;
TRUNCATE TABLE user_profiles;
TRUNCATE TABLE users;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. INSERT CATEGORIES
INSERT INTO categories (name, description, is_active, created_at, updated_at) VALUES 
('Electronics', 'Electronic devices, gadgets, and tech accessories', true, NOW(), NOW()),
('Fashion', 'Clothing, shoes, accessories, and fashion items', true, NOW(), NOW()),
('Home & Garden', 'Home improvement, furniture, and garden items', true, NOW(), NOW()),
('Sports & Outdoors', 'Sports equipment, outdoor gear, and fitness items', true, NOW(), NOW()),
('Books & Media', 'Books, movies, music, and educational materials', true, NOW(), NOW()),
('Collectibles', 'Rare items, antiques, and collectible pieces', true, NOW(), NOW()),
('Automotive', 'Car parts, motorcycles, and automotive accessories', true, NOW(), NOW()),
('Health & Beauty', 'Cosmetics, health products, and beauty items', true, NOW(), NOW());

-- 2. INSERT USERS
INSERT INTO users (username, email, password, created_at) VALUES 
('john_seller', 'john.seller@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('jane_buyer', 'jane.buyer@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('bob_collector', 'bob.collector@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('alice_tech', 'alice.tech@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('mike_sports', 'mike.sports@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('sarah_fashion', 'sarah.fashion@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('tom_automotive', 'tom.auto@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW()),
('lisa_books', 'lisa.books@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', NOW());

-- 3. INSERT USER PROFILES
INSERT INTO user_profiles (user_id, first_name, last_name, phone_number, address, city, state, postal_code, country, date_of_birth, gender, bio, profile_image_url, verification_status, is_buyer_verified, is_seller_verified, rating, total_ratings, created_at, updated_at) VALUES 
(1, 'John', 'Seller', '+1234567890', '123 Main St', 'New York', 'NY', '10001', 'USA', '1985-05-15', 'MALE', 'Professional electronics seller', 'https://example.com/profiles/john.jpg', 'VERIFIED', true, true, 4.8, 120, NOW(), NOW()),
(2, 'Jane', 'Buyer', '+1234567891', '456 Oak Ave', 'Los Angeles', 'CA', '90210', 'USA', '1990-08-22', 'FEMALE', 'Tech enthusiast', 'https://example.com/profiles/jane.jpg', 'VERIFIED', true, false, 4.9, 85, NOW(), NOW()),
(3, 'Bob', 'Collector', '+1234567892', '789 Pine Rd', 'Chicago', 'IL', '60601', 'USA', '1975-12-03', 'MALE', 'Vintage collector', 'https://example.com/profiles/bob.jpg', 'VERIFIED', true, true, 4.7, 95, NOW(), NOW()),
(4, 'Alice', 'Tech', '+1234567893', '321 Elm St', 'Seattle', 'WA', '98101', 'USA', '1988-03-10', 'FEMALE', 'Software developer', 'https://example.com/profiles/alice.jpg', 'PENDING', true, false, 0.0, 0, NOW(), NOW()),
(5, 'Mike', 'Sports', '+1234567894', '654 Maple Dr', 'Denver', 'CO', '80201', 'USA', '1992-07-18', 'MALE', 'Sports equipment expert', 'https://example.com/profiles/mike.jpg', 'VERIFIED', true, true, 4.6, 75, NOW(), NOW()),
(6, 'Sarah', 'Fashion', '+1234567895', '987 Cedar Ln', 'Miami', 'FL', '33101', 'USA', '1987-11-25', 'FEMALE', 'Fashion designer', 'https://example.com/profiles/sarah.jpg', 'VERIFIED', false, true, 4.9, 110, NOW(), NOW()),
(7, 'Tom', 'Automotive', '+1234567896', '147 Birch Ave', 'Detroit', 'MI', '48201', 'USA', '1980-09-05', 'MALE', 'Auto parts dealer', 'https://example.com/profiles/tom.jpg', 'VERIFIED', true, true, 4.5, 65, NOW(), NOW()),
(8, 'Lisa', 'Books', '+1234567897', '258 Willow St', 'Boston', 'MA', '02101', 'USA', '1995-04-12', 'FEMALE', 'Rare book collector', 'https://example.com/profiles/lisa.jpg', 'PENDING', true, false, 0.0, 0, NOW(), NOW());

-- 4. INSERT PRODUCTS
INSERT INTO products (name, description, starting_price, current_price, image_url, product_condition, category_id, seller_id, created_at, updated_at) VALUES 
('iPhone 15 Pro Max', 'Latest iPhone with titanium design, A17 Pro chip, and advanced camera system. Unlocked, 256GB.', 1199.99, 1199.99, 'https://example.com/products/iphone15pro.jpg', 'NEW', 1, 1, NOW(), NOW()),
('MacBook Pro M3 14-inch', '14-inch MacBook Pro with M3 chip, 16GB RAM, 512GB SSD. Perfect for professionals.', 1999.99, 1999.99, 'https://example.com/products/macbook-m3.jpg', 'NEW', 1, 4, NOW(), NOW()),
('Vintage Rolex Submariner', '1985 Rolex Submariner Date, excellent condition with original box and papers.', 8500.00, 8500.00, 'https://example.com/products/rolex-sub.jpg', 'GOOD', 6, 3, NOW(), NOW()),
('Designer Gucci Handbag', 'Authentic Gucci GG Marmont shoulder bag, black leather, barely used.', 1850.00, 1850.00, 'https://example.com/products/gucci-bag.jpg', 'LIKE_NEW', 2, 6, NOW(), NOW()),
('Nike Air Jordan 1 Retro', 'Air Jordan 1 Retro High OG "Bred Toe" size 10, excellent condition.', 450.00, 450.00, 'https://example.com/products/jordan1.jpg', 'LIKE_NEW', 4, 5, NOW(), NOW()),
('Antique Victorian Desk', 'Beautiful 1890s Victorian writing desk, solid mahogany, recently restored.', 1200.00, 1200.00, 'https://example.com/products/victorian-desk.jpg', 'GOOD', 3, 3, NOW(), NOW()),
('Gaming Setup - RTX 4090', 'Complete gaming PC with RTX 4090, i9-13900K, 32GB RAM, custom water cooling.', 3500.00, 3500.00, 'https://example.com/products/gaming-pc.jpg', 'NEW', 1, 1, NOW(), NOW()),
('Rare First Edition Book', '"To Kill a Mockingbird" first edition (1960), mint condition with dust jacket.', 750.00, 750.00, 'https://example.com/products/mockingbird.jpg', 'GOOD', 5, 8, NOW(), NOW()),
('Professional Golf Clubs', 'Titleist Pro V1 golf club set, driver through wedges, excellent condition.', 890.00, 890.00, 'https://example.com/products/golf-clubs.jpg', 'LIKE_NEW', 4, 5, NOW(), NOW()),
('Classic Ferrari Model', '1:18 scale Ferrari F40 diecast model, limited edition, collector quality.', 125.00, 125.00, 'https://example.com/products/ferrari-model.jpg', 'NEW', 6, 7, NOW(), NOW());

-- 5. INSERT AUCTIONS
INSERT INTO auctions (product_id, start_time, end_time, status, reserve_price, bid_increment, created_at, updated_at) VALUES 
(1, DATE_SUB(NOW(), INTERVAL 2 HOUR), DATE_ADD(NOW(), INTERVAL 5 DAY), 'ACTIVE', 1000.00, 50.00, NOW(), NOW()),
(2, DATE_SUB(NOW(), INTERVAL 1 HOUR), DATE_ADD(NOW(), INTERVAL 6 DAY), 'ACTIVE', 1800.00, 100.00, NOW(), NOW()),
(3, DATE_SUB(NOW(), INTERVAL 3 HOUR), DATE_ADD(NOW(), INTERVAL 7 DAY), 'ACTIVE', 7500.00, 250.00, NOW(), NOW()),
(4, DATE_SUB(NOW(), INTERVAL 30 MINUTE), DATE_ADD(NOW(), INTERVAL 4 DAY), 'ACTIVE', 1600.00, 75.00, NOW(), NOW()),
(5, DATE_SUB(NOW(), INTERVAL 45 MINUTE), DATE_ADD(NOW(), INTERVAL 3 DAY), 'ACTIVE', 400.00, 25.00, NOW(), NOW()),
(6, NOW(), DATE_ADD(NOW(), INTERVAL 8 DAY), 'ACTIVE', 1000.00, 50.00, NOW(), NOW()),
(7, DATE_ADD(NOW(), INTERVAL 1 HOUR), DATE_ADD(NOW(), INTERVAL 10 DAY), 'SCHEDULED', 3000.00, 150.00, NOW(), NOW()),
(8, DATE_ADD(NOW(), INTERVAL 2 HOUR), DATE_ADD(NOW(), INTERVAL 9 DAY), 'SCHEDULED', 650.00, 30.00, NOW(), NOW()),
(9, DATE_SUB(NOW(), INTERVAL 15 MINUTE), DATE_ADD(NOW(), INTERVAL 2 DAY), 'ACTIVE', 750.00, 40.00, NOW(), NOW()),
(10, DATE_ADD(NOW(), INTERVAL 30 MINUTE), DATE_ADD(NOW(), INTERVAL 5 DAY), 'SCHEDULED', 100.00, 10.00, NOW(), NOW());

-- 6. INSERT BIDS
INSERT INTO bids (auction_id, bidder_id, bid_amount, bid_time, status, is_winning_bid, created_at) VALUES 
-- iPhone 15 Pro Max bids
(1, 2, 1050.00, DATE_SUB(NOW(), INTERVAL 90 MINUTE), 'OUTBID', false, DATE_SUB(NOW(), INTERVAL 90 MINUTE)),
(1, 4, 1100.00, DATE_SUB(NOW(), INTERVAL 60 MINUTE), 'OUTBID', false, DATE_SUB(NOW(), INTERVAL 60 MINUTE)),
(1, 3, 1150.00, DATE_SUB(NOW(), INTERVAL 30 MINUTE), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 30 MINUTE)),

-- MacBook Pro bids
(2, 1, 1850.00, DATE_SUB(NOW(), INTERVAL 45 MINUTE), 'OUTBID', false, DATE_SUB(NOW(), INTERVAL 45 MINUTE)),
(2, 5, 1950.00, DATE_SUB(NOW(), INTERVAL 20 MINUTE), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 20 MINUTE)),

-- Rolex bids
(3, 6, 7750.00, DATE_SUB(NOW(), INTERVAL 2 HOUR), 'OUTBID', false, DATE_SUB(NOW(), INTERVAL 2 HOUR)),
(3, 2, 8000.00, DATE_SUB(NOW(), INTERVAL 1 HOUR), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 1 HOUR)),

-- Gucci bag bids
(4, 8, 1675.00, DATE_SUB(NOW(), INTERVAL 15 MINUTE), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 15 MINUTE)),

-- Jordan 1 bids
(5, 7, 425.00, DATE_SUB(NOW(), INTERVAL 25 MINUTE), 'OUTBID', false, DATE_SUB(NOW(), INTERVAL 25 MINUTE)),
(5, 2, 450.00, DATE_SUB(NOW(), INTERVAL 10 MINUTE), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 10 MINUTE)),

-- Golf clubs bids
(9, 1, 790.00, DATE_SUB(NOW(), INTERVAL 5 MINUTE), 'ACTIVE', true, DATE_SUB(NOW(), INTERVAL 5 MINUTE));

-- 7. INSERT PAYMENTS
INSERT INTO payments (auction_id, payer_id, receiver_id, amount, payment_method, status, transaction_id, payer_email, payment_date, description, created_at, updated_at) VALUES 
(1, 3, 1, 1150.00, 'CREDIT_CARD', 'PENDING', 'TXN_2025_001', 'bob.collector@example.com', NULL, 'Payment for iPhone 15 Pro Max auction', NOW(), NOW()),
(2, 5, 4, 1950.00, 'PAYPAL', 'PROCESSING', 'TXN_2025_002', 'mike.sports@example.com', NOW(), 'Payment for MacBook Pro M3 auction', NOW(), NOW()),
(3, 2, 3, 8000.00, 'BANK_TRANSFER', 'COMPLETED', 'TXN_2025_003', 'jane.buyer@example.com', DATE_SUB(NOW(), INTERVAL 30 MINUTE), 'Payment for Vintage Rolex Submariner', NOW(), NOW()),
(4, 8, 6, 1675.00, 'DIGITAL_WALLET', 'PENDING', 'TXN_2025_004', 'lisa.books@example.com', NULL, 'Payment for Designer Gucci Handbag', NOW(), NOW());

-- 8. INSERT SHIPPING
INSERT INTO shipping (auction_id, buyer_id, seller_id, shipping_address, city, state, postal_code, country, shipping_method, tracking_number, shipping_cost, status, estimated_delivery_date, actual_delivery_date, shipped_date, notes, created_at, updated_at) VALUES 
(3, 2, 3, '456 Oak Ave', 'Los Angeles', 'CA', '90210', 'USA', 'EXPRESS', 'TRK123456789', 25.99, 'IN_TRANSIT', DATE_ADD(NOW(), INTERVAL 2 DAY), NULL, DATE_SUB(NOW(), INTERVAL 1 DAY), 'Handle with care - valuable item', NOW(), NOW()),
(2, 5, 4, '654 Maple Dr', 'Denver', 'CO', '80201', 'USA', 'STANDARD', 'TRK987654321', 15.99, 'PROCESSING', DATE_ADD(NOW(), INTERVAL 5 DAY), NULL, NULL, 'Standard shipping requested', NOW(), NOW());

-- 9. INSERT REVIEWS
INSERT INTO reviews (auction_id, reviewer_id, reviewee_id, rating, review_text, review_type, status, is_anonymous, helpful_count, not_helpful_count, created_at, updated_at) VALUES 
(3, 2, 3, 5, 'Excellent seller! Item exactly as described, fast shipping. Highly recommended!', 'SELLER_REVIEW', 'APPROVED', false, 8, 0, NOW(), NOW()),
(2, 5, 4, 4, 'Good transaction, item as expected. Packaging could be better but overall satisfied.', 'SELLER_REVIEW', 'APPROVED', false, 5, 1, NOW(), NOW()),
(3, 3, 2, 5, 'Great buyer, quick payment, smooth transaction. Would sell to again!', 'BUYER_REVIEW', 'APPROVED', false, 6, 0, NOW(), NOW());

-- 10. INSERT WATCHLISTS
INSERT INTO watchlists (user_id, auction_id, auto_bid_enabled, max_bid_amount, notification_enabled, created_at, updated_at) VALUES 
(2, 1, false, NULL, true, NOW(), NOW()),
(2, 4, true, 1800.00, true, NOW(), NOW()),
(2, 7, false, NULL, true, NOW(), NOW()),
(4, 3, false, NULL, true, NOW(), NOW()),
(4, 6, true, 1300.00, true, NOW(), NOW()),
(5, 1, false, NULL, true, NOW(), NOW()),
(5, 9, false, NULL, true, NOW(), NOW()),
(6, 8, false, NULL, true, NOW(), NOW()),
(7, 1, true, 1200.00, true, NOW(), NOW()),
(8, 5, false, NULL, true, NOW(), NOW()),
(8, 6, false, NULL, true, NOW(), NOW());

-- 11. INSERT NOTIFICATIONS
INSERT INTO notifications (user_id, title, message, type, status, is_read, related_auction_id, related_bid_id, sent_at, read_at, created_at) VALUES 
(1, 'New Bid Placed', 'A new bid of $1150.00 has been placed on your iPhone 15 Pro Max auction', 'BID_PLACED', 'SENT', false, 1, 3, NOW(), NULL, NOW()),
(2, 'You were outbid!', 'Your bid of $1100.00 on iPhone 15 Pro Max has been outbid', 'BID_OUTBID', 'SENT', false, 1, 2, NOW(), NULL, NOW()),
(3, 'Payment Received', 'Payment of $8000.00 received for Vintage Rolex Submariner', 'PAYMENT_RECEIVED', 'SENT', true, 3, NULL, NOW(), DATE_SUB(NOW(), INTERVAL 10 MINUTE), NOW()),
(4, 'Auction Won!', 'Congratulations! You won the MacBook Pro M3 auction', 'AUCTION_WON', 'SENT', false, 2, 5, NOW(), NULL, NOW()),
(5, 'Auction Ending Soon', 'Your watched auction for Nike Air Jordan 1 ends in 3 days', 'AUCTION_ENDING', 'SENT', false, 5, NULL, NOW(), NULL, NOW()),
(6, 'Payment Required', 'Please complete payment for Designer Gucci Handbag auction', 'PAYMENT_REQUIRED', 'SENT', false, 4, NULL, NOW(), NULL, NOW()),
(7, 'New Auction Available', 'A new Ferrari model auction matching your interests is now live!', 'NEW_AUCTION', 'SENT', true, 10, NULL, NOW(), DATE_SUB(NOW(), INTERVAL 5 MINUTE), NOW()),
(8, 'Welcome to BIDZONE!', 'Thank you for joining BIDZONE. Start bidding on amazing items today!', 'SYSTEM_ANNOUNCEMENT', 'SENT', false, NULL, NULL, NOW(), NULL, NOW());

-- Display comprehensive summary
SELECT '🎉 ALL TABLES POPULATED SUCCESSFULLY!' as status;

-- Show record counts for all tables
SELECT 'Table Summary:' as info;
SELECT 'users' as table_name, COUNT(*) as record_count FROM users
UNION ALL SELECT 'categories', COUNT(*) FROM categories
UNION ALL SELECT 'user_profiles', COUNT(*) FROM user_profiles
UNION ALL SELECT 'products', COUNT(*) FROM products
UNION ALL SELECT 'auctions', COUNT(*) FROM auctions
UNION ALL SELECT 'bids', COUNT(*) FROM bids
UNION ALL SELECT 'payments', COUNT(*) FROM payments
UNION ALL SELECT 'shipping', COUNT(*) FROM shipping
UNION ALL SELECT 'reviews', COUNT(*) FROM reviews
UNION ALL SELECT 'watchlists', COUNT(*) FROM watchlists
UNION ALL SELECT 'notifications', COUNT(*) FROM notifications
ORDER BY record_count DESC;

-- Show sample active auctions with current highest bids
SELECT '📋 SAMPLE ACTIVE AUCTIONS:' as info;
SELECT 
    a.id as auction_id,
    p.name as product_name,
    p.starting_price,
    COALESCE(MAX(b.bid_amount), p.starting_price) as current_highest_bid,
    a.status,
    a.end_time,
    u.username as seller
FROM auctions a
JOIN products p ON a.product_id = p.id
JOIN users u ON p.seller_id = u.id
LEFT JOIN bids b ON a.id = b.auction_id AND b.is_winning_bid = true
WHERE a.status = 'ACTIVE'
GROUP BY a.id, p.name, p.starting_price, a.status, a.end_time, u.username
ORDER BY a.end_time ASC
LIMIT 5;
