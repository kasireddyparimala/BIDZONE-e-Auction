-- Insert sample data for all models in Bidzone application
USE springapp;

-- Clear existing data (except users and categories which already have data)
DELETE FROM notifications;
DELETE FROM payments;
DELETE FROM bids;
DELETE FROM auctions;
DELETE FROM products;

-- Insert 4 additional users (we already have 3)
INSERT INTO users (username, email, password) VALUES 
('alice_johnson', 'alice@example.com', 'password123'),
('mike_brown', 'mike@example.com', 'password123'),
('sarah_davis', 'sarah@example.com', 'password123'),
('tom_wilson', 'tom@example.com', 'password123');

-- Insert 4 products
INSERT INTO products (name, description, starting_price, current_price, image_url, product_condition, category_id, seller_id) VALUES 
('iPhone 15 Pro', 'Latest iPhone with advanced camera system and A17 Pro chip', 999.99, 999.99, 'https://example.com/iphone15.jpg', 'NEW', 1, 1),
('Vintage Rolex Watch', 'Classic Rolex Submariner from 1980s, excellent condition', 5000.00, 5000.00, 'https://example.com/rolex.jpg', 'GOOD', 6, 2),
('Nike Air Jordan 1', 'Retro basketball shoes, size 10, barely worn', 150.00, 150.00, 'https://example.com/jordan1.jpg', 'LIKE_NEW', 2, 3),
('MacBook Pro M3', '13-inch MacBook Pro with M3 chip, 8GB RAM, 256GB SSD', 1299.00, 1299.00, 'https://example.com/macbook.jpg', 'NEW', 1, 4);

-- Insert 4 auctions
INSERT INTO auctions (product_id, start_time, end_time, status, reserve_price, bid_increment) VALUES 
(1, '2025-09-13 18:00:00', '2025-09-20 18:00:00', 'ACTIVE', 800.00, 25.00),
(2, '2025-09-13 19:00:00', '2025-09-21 19:00:00', 'ACTIVE', 4500.00, 100.00),
(3, '2025-09-13 20:00:00', '2025-09-22 20:00:00', 'ACTIVE', 120.00, 10.00),
(4, '2025-09-13 21:00:00', '2025-09-23 21:00:00', 'ACTIVE', 1100.00, 50.00);

-- Insert 4 bids
INSERT INTO bids (auction_id, bidder_id, bid_amount, bid_time, status, is_winning_bid) VALUES 
(1, 2, 1025.00, '2025-09-13 18:30:00', 'ACTIVE', true),
(1, 3, 1000.00, '2025-09-13 18:15:00', 'OUTBID', false),
(2, 1, 5200.00, '2025-09-13 19:30:00', 'ACTIVE', true),
(2, 4, 5100.00, '2025-09-13 19:20:00', 'OUTBID', false);

-- Insert 4 payments
INSERT INTO payments (auction_id, payer_id, receiver_id, amount, payment_method, status, transaction_id, payer_email, payment_date, description) VALUES 
(1, 2, 1, 1025.00, 'CREDIT_CARD', 'COMPLETED', 'TXN_001_2025', 'jane@example.com', '2025-09-13 19:00:00', 'Payment for iPhone 15 Pro auction'),
(2, 1, 2, 5200.00, 'PAYPAL', 'PROCESSING', 'TXN_002_2025', 'john@example.com', NULL, 'Payment for Vintage Rolex Watch auction'),
(3, 3, 3, 150.00, 'DEBIT_CARD', 'PENDING', 'TXN_003_2025', 'bob@example.com', NULL, 'Payment for Nike Air Jordan 1 auction'),
(4, 4, 4, 1299.00, 'BANK_TRANSFER', 'PENDING', 'TXN_004_2025', 'alice@example.com', NULL, 'Payment for MacBook Pro M3 auction');

-- Insert 4 notifications
INSERT INTO notifications (user_id, title, message, type, status, is_read, related_auction_id, related_bid_id, sent_at) VALUES 
(1, 'Auction Won!', 'Congratulations! You won the iPhone 15 Pro auction with a bid of $1025.00', 'AUCTION_WON', 'SENT', false, 1, 1, '2025-09-13 18:35:00'),
(2, 'New Bid Placed', 'A new bid of $5200.00 has been placed on your Vintage Rolex Watch auction', 'BID_PLACED', 'SENT', false, 2, 3, '2025-09-13 19:35:00'),
(3, 'Bid Outbid', 'Your bid of $1000.00 on iPhone 15 Pro has been outbid by $1025.00', 'BID_OUTBID', 'SENT', false, 1, 2, '2025-09-13 18:35:00'),
(4, 'Auction Ending Soon', 'Your Nike Air Jordan 1 auction ends in 1 hour. Current highest bid: $150.00', 'AUCTION_ENDING', 'SENT', false, 3, NULL, '2025-09-13 19:00:00');

-- Update product current prices based on winning bids
UPDATE products SET current_price = 1025.00 WHERE id = 1;
UPDATE products SET current_price = 5200.00 WHERE id = 2;

-- Display summary of inserted data
SELECT 'Sample data inserted successfully!' as message;

SELECT 'Users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
SELECT 'Categories', COUNT(*) FROM categories
UNION ALL
SELECT 'Products', COUNT(*) FROM products
UNION ALL
SELECT 'Auctions', COUNT(*) FROM auctions
UNION ALL
SELECT 'Bids', COUNT(*) FROM bids
UNION ALL
SELECT 'Payments', COUNT(*) FROM payments
UNION ALL
SELECT 'Notifications', COUNT(*) FROM notifications;
