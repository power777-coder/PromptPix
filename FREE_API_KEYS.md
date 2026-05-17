# Free API Keys & Services Guide for PromptPix

Complete guide to getting all free API keys and services you need to run PromptPix without spending money.

## 1. MongoDB (Database) - FREE ✅

### MongoDB Atlas (Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" or sign up
3. Create a free cluster (512MB storage)
4. Get connection string:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

```
mongodb+srv://username:password@cluster.mongodb.net/promptpix
```

**Free Tier Includes:**
- 512 MB storage
- Unlimited connections
- 100,000 read operations/day
- 10,000 write operations/day

---

## 2. OpenAI API (Image Generation) - FREE CREDITS ✅

### Get $5 Free Credits
1. Go to https://platform.openai.com/signup
2. Sign up with email
3. Click on "API keys" in left menu
4. Create new secret key
5. Copy and save it immediately

```env
OPENAI_API_KEY=sk-proj-xxx...
```

**Important:**
- You get $5 in free credits (expires after 3 months)
- DALL-E 3: $0.04 per image (1024x1024)
- Enough for ~125 images with free credits

**Alternative - Use Text Generation (Free):**
```bash
# For testing without spending credits, use:
# Mock API responses in development
# See imageGenerator.js for implementation
```

---

## 3. Stripe (Payments) - FREE TEST MODE ✅

### Stripe Test Keys (No Card Required!)
1. Go to https://dashboard.stripe.com/register
2. Sign up with email
3. Go to "Developers" → "API Keys"
4. You'll see Test and Live keys
5. **Use ONLY TEST keys for development**

**Test Keys (Safe to use):**
```env
STRIPE_SECRET_KEY=sk_test_xxx...
STRIPE_PUBLISHABLE_KEY=pk_test_xxx...
```

**Test Credit Cards:**
```
4242 4242 4242 4242    (Success)
4000 0000 0000 0002    (Decline)
4000 0025 0000 3155    (Require authentication)

Expiry: Any future date
CVC: Any 3 digits
```

**Never use Live keys with test data!**

---

## 4. Stable Diffusion (Alternative Image Generation) - FREE ✅

### Hugging Face Free API
1. Go to https://huggingface.co/join
2. Sign up (free account)
3. Go to https://huggingface.co/settings/tokens
4. Create new token (read permission)
5. Copy token

```env
STABLE_DIFFUSION_API_KEY=hf_xxx...
```

**Or use local model:**
```bash
# Download model (once):
# python -m pip install diffusers

# Then use locally in your code
```

**Alternatives:**
- **Replicate**: https://replicate.com (free credits)
- **Together AI**: https://www.together.ai (free tier)
- **RunwayML**: https://runwayml.com (free credits)

---

## 5. Database Backup - FREE ✅

### GitHub (Free)
1. Go to https://github.com/signup
2. Create free account
3. Create public/private repository
4. Push your code

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/PromptPix.git
git push -u origin main
```

---

## 6. Deployment - FREE OPTIONS ✅

### Frontend - Deploy Free
**Option 1: Vercel (Recommended)**
- Go to https://vercel.com/signup
- Connect GitHub account
- Deploy automatically
- Free tier: Unlimited projects, 100GB bandwidth/month

**Option 2: Netlify**
- Go to https://app.netlify.com
- Connect GitHub
- Automatic deployments
- Free tier: 300 build minutes/month

**Option 3: GitHub Pages**
- Automatic deployment
- Custom domain support
- 100% free

### Backend - Deploy Free
**Option 1: Render.com**
- Go to https://render.com
- Sign up with GitHub
- Deploy Node.js app free
- Free tier: 0.5 CPU, 512MB RAM (auto-sleeps)

**Option 2: Railway.app**
- Go to https://railway.app
- Connect GitHub
- Deploy automatically
- Free tier: $5/month credit

**Option 3: Replit**
- Go to https://replit.com
- Create Node.js project
- Deploy for free

---

## Complete Free Setup Example

### `.env` File with All Free Services

**backend/.env:**
```env
PORT=5000

# MongoDB Atlas (Free Tier)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/promptpix

# JWT Secret (generate your own random string)
JWT_SECRET=your_random_secret_key_12345abcde

# JWT Expiration
JWT_EXPIRE=7d

# Stripe Test Keys (FREE - No real money)
STRIPE_SECRET_KEY=replace_with_your_stripe_test_secret_key
STRIPE_PUBLISHABLE_KEY=replace_with_your_stripe_test_publishable_key

# OpenAI (Free $5 credits)
OPENAI_API_KEY=sk-proj-xxx_your_api_key_xxx

# Stable Diffusion (Free Hugging Face)
STABLE_DIFFUSION_API_KEY=hf_xxx_your_token_xxx

# Frontend URL
CORS_ORIGIN=http://localhost:3000

# Environment
NODE_ENV=development
```

**frontend/.env:**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=replace_with_your_stripe_test_publishable_key
```

---

## Step-by-Step Setup Process

### 1. MongoDB Atlas (5 minutes)
```
1. Visit https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Fill signup form
4. Create cluster (choose free tier)
5. Add IP address: 0.0.0.0/0 (for development)
6. Create database user
7. Copy connection string
```

### 2. OpenAI (2 minutes)
```
1. Visit https://platform.openai.com/signup
2. Sign up / Login
3. Go to API keys section
4. Create new secret key
5. Copy key (save immediately, won't show again!)
```

### 3. Stripe (3 minutes)
```
1. Visit https://dashboard.stripe.com/register
2. Sign up with email
3. Go to Developers → API Keys
4. Copy test keys (NOT live keys!)
5. Add to .env file
```

### 4. Start Application
```bash
cd PromptPix
npm install
npm start
```

---

## Testing with Free Tier Limits

### Image Generation Testing
```javascript
// Limit requests to stay within free tier
- Free tier: ~125 DALL-E requests ($5)
- Or: Switch to Stable Diffusion (more free usage)
- Or: Use mock responses for testing

// In development:
// Implement caching to avoid re-generating
// Use test endpoints that don't call APIs
```

### Stripe Testing
```javascript
// Use these test cards (no real money)
4242 4242 4242 4242 - Success
4000 0000 0000 0002 - Decline

// Test webhook: Use Stripe CLI
// Download from: https://stripe.com/docs/stripe-cli
```

---

## Cost Breakdown (If You Later Upgrade)

| Service | Free Tier | Paid Tier | Cost |
|---------|-----------|-----------|------|
| **MongoDB** | 512MB | 2GB+ | $0/month |
| **OpenAI** | $5 credits | Pay per use | $0.04/image |
| **Stripe** | Test mode | Live mode | 2.9% + $0.30 |
| **Frontend** | 100GB BW | Unlimited | $0-20/month |
| **Backend** | 0.5 CPU | Upgrade | $0-20/month |
| **Total** | **FREE** | **$20-50/month** | Low traffic |

---

## Troubleshooting Free Services

### MongoDB Connection Error
```
Error: Authentication failed
Solution: Double-check username/password in connection string
```

### OpenAI Rate Limit
```
Error: Too many requests
Solution: Wait 60 seconds before next request (free tier throttles)
```

### Stripe Webhook Not Working
```
Error: Webhook endpoint not responding
Solution: Use Stripe CLI for local testing:
  stripe listen --forward-to localhost:5000/api/subscriptions/webhook
```

---

## Important Notes ⚠️

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Keep keys secret** - Don't share them publicly
3. **Rotate keys regularly** - Delete old ones
4. **Use test keys first** - Test Stripe mode before live
5. **Monitor usage** - Free tiers have limits
6. **Backup your data** - Export MongoDB collections regularly

---

## Next Steps

1. ✅ Get all API keys using this guide
2. ✅ Fill in `.env` files
3. ✅ Run `npm install`
4. ✅ Start with `npm start`
5. ✅ Test all features locally
6. ✅ Deploy when ready

---

## Support

- OpenAI Docs: https://platform.openai.com/docs
- Stripe Docs: https://stripe.com/docs
- MongoDB Docs: https://docs.mongodb.com
- React Docs: https://react.dev

All free services included! No credit card required for API keys (except Stripe for test mode, but no charges).

Happy building! 🚀
