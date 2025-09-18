-- Quick Database Setup Script for springapp
-- Run this script to populate your database with sample data

USE springapp;

-- First, check if tables exist
SHOW TABLES;

-- Insert Categories (if not already present)
INSERT IGNORE INTO categories (name, description) VALUES 
('Electronics', 'Electronic devices and gadgets'),
('Fashion', 'Clothing and accessories'),
('Home & Garden', 'Home improvement and garden items'),
('Sports', 'Sports equipment and gear'),
('Books', 'Books and educational materials'),
('Collectibles', 'Rare and collectible items');

-- Insert Users (if not already present)
INSERT IGNORE INTO users (username, email, password) VALUES 
('john_doe', 'john@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('jane_smith', 'jane@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('bob_wilson', 'bob@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('alice_johnson', 'alice@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('mike_brown', 'mike@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Insert Products
INSERT INTO products (name, description, starting_price, current_price, image_url, product_condition, category_id, seller_id) VALUES 
('iPhone 15 Pro', 'Latest iPhone with advanced camera system and A17 Pro chip', 999.99, 999.99, 'https://example.com/iphone15.jpg', 'NEW', 1, 1),
('Samsung Galaxy S24', 'Latest Samsung flagship with amazing camera', 899.99, 899.99, 'https://example.com/galaxy.jpg', 'NEW', 1, 2),
('Vintage Rolex Watch', 'Classic Rolex Submariner from 1980s, excellent condition', 5000.00, 5000.00, 'https://example.com/rolex.jpg', 'GOOD', 6, 3),
('Nike Air Jordan 1', 'Retro basketball shoes, size 10, barely worn', 150.00, 150.00, 'https://example.com/jordan1.jpg', 'LIKE_NEW', 2, 4),
('MacBook Pro M3', '13-inch MacBook Pro with M3 chip, 8GB RAM, 256GB SSD', 1299.00, 1299.00, 'https://example.com/macbook.jpg', 'NEW', 1, 5),
('Gaming Chair', 'Ergonomic gaming chair with lumbar support', 299.99, 299.99, 'https://example.com/chair.jpg', 'NEW', 3, 1);

-- Insert Auctions (get the correct product IDs)
INSERT INTO auctions (product_id, start_time, end_time, status, reserve_price, bid_increment) 
SELECT p.id, 
       DATE_ADD(NOW(), INTERVAL -2 HOUR) as start_time,
       DATE_ADD(NOW(), INTERVAL 7 DAY) as end_time,
       'ACTIVE' as status,
       p.starting_price * 0.8 as reserve_price,
       CASE 
         WHEN p.starting_price < 200 THEN 10.00
         WHEN p.starting_price < 1000 THEN 25.00
         ELSE 50.00
       END as bid_increment
FROM products p
WHERE NOT EXISTS (SELECT 1 FROM auctions a WHERE a.product_id = p.id);

-- Insert some sample bids
INSERT INTO bids (auction_id, bidder_id, bid_amount, bid_time, status, is_winning_bid)
SELECT a.id, 
       (CASE WHEN a.id % 3 = 0 THEN 2 WHEN a.id % 3 = 1 THEN 3 ELSE 4 END) as bidder_id,
       p.starting_price + a.bid_increment as bid_amount,
       DATE_ADD(a.start_time, INTERVAL 1 HOUR) as bid_time,
       'ACTIVE' as status,
       true as is_winning_bid
FROM auctions a 
JOIN products p ON a.product_id = p.id
WHERE NOT EXISTS (SELECT 1 FROM bids b WHERE b.auction_id = a.id);

-- Display summary
SELECT 'Database populated successfully!' as message;

-- Show record counts
SELECT 'users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
SELECT 'categories', COUNT(*) FROM categories
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'auctions', COUNT(*) FROM auctions
UNION ALL
SELECT 'bids', COUNT(*) FROM bids;

-- Show some sample data
SELECT 'Sample Auctions:' as info;
SELECT a.id, p.name as product_name, a.status, a.start_time, a.end_time, p.starting_price
FROM auctions a 
JOIN products p ON a.product_id = p.id 
LIMIT 5;
