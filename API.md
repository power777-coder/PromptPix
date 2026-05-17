# PromptPix API Documentation

## Base URL

```
Development: http://localhost:5000/api
Production: https://api.yourdomain.com/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require JWT token in header:

```
Authorization: Bearer <token>
```

## Response Format

Success (200):
```json
{
  "message": "Success message",
  "data": {}
}
```

Error (4xx, 5xx):
```json
{
  "error": "Error description"
}
```

---

## Authentication Endpoints

### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123",
  "confirmPassword": "securepass123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "subscriptionTier": "free",
    "credits": 10
  }
}
```

### Login User
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "subscriptionTier": "free",
    "credits": 10,
    "maxGenerationsPerDay": 5
  }
}
```

### Verify Token
```http
GET /auth/verify
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "subscriptionTier": "free",
    "credits": 10,
    "maxGenerationsPerDay": 5
  }
}
```

### Logout User
```http
POST /auth/logout
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Logout successful"
}
```

---

## Generation Endpoints

### Create Generation
```http
POST /generations
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "prompt": "A beautiful landscape with mountains and sunset",
  "model": "dall-e-3",
  "resolution": "1024x1024",
  "style": "realistic"
}
```

**Parameters:**
- `prompt` (string, required) - Description of what to generate
- `model` (string) - "dall-e-3" or "stable-diffusion-xl" (default: "dall-e-3")
- `resolution` (string) - "1024x1024", "1792x1024", "1024x1792" (default: "1024x1024")
- `style` (string) - "realistic", "artistic", "cartoon", "abstract" (default: "realistic")

**Response (201):**
```json
{
  "message": "Generation started",
  "generation": {
    "id": "507f1f77bcf86cd799439011",
    "prompt": "A beautiful landscape with mountains and sunset",
    "status": "processing",
    "creditsCost": 1
  }
}
```

### List Generations
```http
GET /generations?page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (number) - Page number (default: 1)
- `limit` (number) - Results per page (default: 10)

**Response (200):**
```json
{
  "generations": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "prompt": "A beautiful landscape...",
      "imageUrl": "https://...",
      "imageData": "base64string",
      "status": "completed",
      "creditsCost": 1,
      "isLiked": false,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### Get Single Generation
```http
GET /generations/:id
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "prompt": "A beautiful landscape...",
  "imageUrl": "https://...",
  "imageData": "base64string",
  "model": "dall-e-3",
  "resolution": "1024x1024",
  "style": "realistic",
  "status": "completed",
  "creditsCost": 1,
  "isLiked": false,
  "isPublic": false,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Like Generation
```http
PATCH /generations/:id/like
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Updated",
  "isLiked": true
}
```

### Delete Generation
```http
DELETE /generations/:id
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Generation deleted"
}
```

---

## Subscription Endpoints

### Create Checkout Session
```http
POST /subscriptions/checkout
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "plan": "pro"
}
```

**Parameters:**
- `plan` (string) - "pro" or "enterprise"

**Response (200):**
```json
{
  "sessionId": "cs_test_xxx",
  "clientSecret": "pi_test_xxx"
}
```

### Get Subscription Status
```http
GET /subscriptions/status
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "tier": "pro",
  "credits": 100,
  "maxGenerationsPerDay": 50,
  "subscription": {
    "_id": "507f1f77bcf86cd799439011",
    "status": "active",
    "monthlyCredits": 100,
    "startDate": "2024-01-01T00:00:00Z",
    "renewalDate": "2024-02-01T00:00:00Z"
  }
}
```

### Cancel Subscription
```http
POST /subscriptions/cancel
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Subscription canceled successfully"
}
```

### Stripe Webhook
```http
POST /subscriptions/webhook
Content-Type: application/json
Stripe-Signature: t=xxx,v1=xxx
```

**Note:** This endpoint is called by Stripe, not directly by the client.

---

## User Endpoints

### Get User Profile
```http
GET /users/profile
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "profileImage": "https://...",
  "subscriptionTier": "pro",
  "credits": 100,
  "maxGenerationsPerDay": 50,
  "subscription": {
    "_id": "507f1f77bcf86cd799439011",
    "tier": "pro",
    "status": "active"
  },
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Update Profile
```http
PATCH /users/profile
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "profileImage": "https://example.com/image.jpg"
}
```

**Response (200):**
```json
{
  "message": "Profile updated",
  "user": {
    "name": "Jane Doe",
    "profileImage": "https://...",
    "email": "john@example.com"
  }
}
```

### Get Credits
```http
GET /users/credits
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "credits": 100,
  "subscriptionTier": "pro"
}
```

### Add Credits
```http
POST /users/credits/add
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "amount": 50
}
```

**Response (200):**
```json
{
  "message": "Credits added",
  "credits": 150
}
```

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid input or missing fields |
| 401 | Unauthorized | Invalid or missing token |
| 402 | Payment Required | Insufficient credits |
| 403 | Forbidden | Access denied |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |

---

## Rate Limiting

- 100 requests per minute per user
- 1000 requests per hour per IP

---

## Pagination

For endpoints returning lists:

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

Use `page` and `limit` query parameters:
```
GET /endpoint?page=2&limit=20
```

---

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123","confirmPassword":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# Create Generation (with token)
curl -X POST http://localhost:5000/api/generations \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"A sunset","model":"dall-e-3"}'
```

---

## API Versioning

Current version: v1 (implied in paths)

Future versions will be prefixed:
```
/api/v2/auth/login
/api/v2/generations
```

---

## Support

- Documentation: See README.md
- Issues: GitHub Issues
- Email: api-support@promptpix.com
