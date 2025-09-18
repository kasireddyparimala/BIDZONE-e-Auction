# Bidzone API Endpoints Documentation

## 🚀 Complete REST API for All Models

### **Base URL**: `http://localhost:8080`

---

## 👥 **User Management**
**Base Path**: `/api/users`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/users` | Get all users | - |
| GET | `/api/users/{id}` | Get user by ID | - |
| GET | `/api/users/username/{username}` | Get user by username | - |
| POST | `/api/users` | Create new user | User JSON |
| PUT | `/api/users/{id}` | Update user | User JSON |
| DELETE | `/api/users/{id}` | Delete user | - |

**Example POST Request:**
```json
{
    "username": "new_user",
    "email": "user@example.com",
    "password": "password123"
}
```

---

## 📦 **Product Management**
**Base Path**: `/api/products`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/products` | Get all products | - |
| GET | `/api/products/{id}` | Get product by ID | - |
| GET | `/api/products/category/{categoryId}` | Get products by category | - |
| GET | `/api/products/seller/{sellerId}` | Get products by seller | - |
| POST | `/api/products` | Create new product | Product JSON |
| PUT | `/api/products/{id}` | Update product | Product JSON |
| DELETE | `/api/products/{id}` | Delete product | - |

**Example POST Request:**
```json
{
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with advanced camera",
    "startingPrice": 999.99,
    "currentPrice": 999.99,
    "imageUrl": "https://example.com/iphone.jpg",
    "condition": "NEW",
    "category": {"id": 1},
    "seller": {"id": 1}
}
```

---

## 🏆 **Auction Management**
**Base Path**: `/api/auctions`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/auctions` | Get all auctions | - |
| GET | `/api/auctions/{id}` | Get auction by ID | - |
| GET | `/api/auctions/active` | Get active auctions | - |
| GET | `/api/auctions/product/{productId}` | Get auction by product | - |
| POST | `/api/auctions` | Create new auction | Auction JSON |
| PUT | `/api/auctions/{id}` | Update auction | Auction JSON |
| DELETE | `/api/auctions/{id}` | Delete auction | - |

**Example POST Request:**
```json
{
    "product": {"id": 1},
    "startTime": "2025-09-13T20:00:00",
    "endTime": "2025-09-20T20:00:00",
    "status": "ACTIVE",
    "reservePrice": 750.00,
    "bidIncrement": 25.00
}
```

---

## 💰 **Bid Management**
**Base Path**: `/api/bids`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/bids` | Get all bids | - |
| GET | `/api/bids/{id}` | Get bid by ID | - |
| GET | `/api/bids/auction/{auctionId}` | Get bids by auction | - |
| GET | `/api/bids/bidder/{bidderId}` | Get bids by bidder | - |
| GET | `/api/bids/winning` | Get winning bids | - |
| POST | `/api/bids` | Place new bid | Bid JSON |
| PUT | `/api/bids/{id}` | Update bid | Bid JSON |
| DELETE | `/api/bids/{id}` | Delete bid | - |

**Example POST Request:**
```json
{
    "auction": {"id": 1},
    "bidder": {"id": 2},
    "bidAmount": 1025.00,
    "status": "ACTIVE"
}
```

---

## 🏷️ **Category Management**
**Base Path**: `/api/categories`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/categories` | Get all categories | - |
| GET | `/api/categories/{id}` | Get category by ID | - |
| GET | `/api/categories/active` | Get active categories | - |
| GET | `/api/categories/parent/{parentId}` | Get subcategories | - |
| GET | `/api/categories/root` | Get root categories | - |
| POST | `/api/categories` | Create new category | Category JSON |
| PUT | `/api/categories/{id}` | Update category | Category JSON |
| DELETE | `/api/categories/{id}` | Delete category | - |

**Example POST Request:**
```json
{
    "name": "Electronics",
    "description": "Electronic devices and gadgets",
    "parentCategory": null,
    "isActive": true
}
```

---

## 💳 **Payment Management**
**Base Path**: `/api/payments`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/payments` | Get all payments | - |
| GET | `/api/payments/{id}` | Get payment by ID | - |
| GET | `/api/payments/status/{status}` | Get payments by status | - |
| GET | `/api/payments/payer/{payerId}` | Get payments by payer | - |
| GET | `/api/payments/receiver/{receiverId}` | Get payments by receiver | - |
| GET | `/api/payments/auction/{auctionId}` | Get payment by auction | - |
| POST | `/api/payments` | Create new payment | Payment JSON |
| PUT | `/api/payments/{id}` | Update payment | Payment JSON |
| DELETE | `/api/payments/{id}` | Delete payment | - |

**Example POST Request:**
```json
{
    "auction": {"id": 1},
    "payer": {"id": 2},
    "receiver": {"id": 1},
    "amount": 1025.00,
    "paymentMethod": "CREDIT_CARD",
    "status": "PENDING",
    "payerEmail": "user@example.com",
    "description": "Payment for iPhone 15 Pro"
}
```

---

## 🔔 **Notification Management**
**Base Path**: `/api/notifications`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/notifications` | Get all notifications | - |
| GET | `/api/notifications/{id}` | Get notification by ID | - |
| GET | `/api/notifications/user/{userId}` | Get notifications by user | - |
| GET | `/api/notifications/user/{userId}/unread` | Get unread notifications | - |
| GET | `/api/notifications/type/{type}` | Get notifications by type | - |
| POST | `/api/notifications` | Create new notification | Notification JSON |
| PUT | `/api/notifications/{id}` | Update notification | Notification JSON |
| PUT | `/api/notifications/{id}/mark-read` | Mark as read | - |
| PUT | `/api/notifications/user/{userId}/mark-all-read` | Mark all as read | - |
| DELETE | `/api/notifications/{id}` | Delete notification | - |

**Example POST Request:**
```json
{
    "user": {"id": 1},
    "title": "Auction Won!",
    "message": "Congratulations! You won the auction.",
    "type": "AUCTION_WON",
    "status": "PENDING",
    "relatedAuctionId": 1
}
```

---

## 🧪 **Testing with cURL**

### Create a new user:
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create a new product:
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Samsung Galaxy S24",
    "description": "Latest Samsung flagship",
    "startingPrice": 899.99,
    "currentPrice": 899.99,
    "condition": "NEW",
    "category": {"id": 1},
    "seller": {"id": 1}
  }'
```

### Place a bid:
```bash
curl -X POST http://localhost:8080/api/bids \
  -H "Content-Type: application/json" \
  -d '{
    "auction": {"id": 1},
    "bidder": {"id": 2},
    "bidAmount": 950.00
  }'
```

---

## 📊 **Response Status Codes**

- **200 OK**: Request successful
- **201 Created**: Resource created successfully
- **400 Bad Request**: Invalid request data
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

---

## 🔧 **Features Available**

✅ **Full CRUD Operations** for all models  
✅ **Data Validation** with Bean Validation  
✅ **Cross-Origin Support** for frontend integration  
✅ **RESTful API Design** following best practices  
✅ **Comprehensive Query Methods** for filtering data  
✅ **Relationship Management** between entities  
✅ **Status Management** for auctions, bids, payments  
✅ **User-specific Operations** for notifications  

Your Bidzone application now has a complete REST API for all models! 🚀
