# PromptPix - TRULY FREE Setup for India 🇮🇳

Guide for getting completely free services with NO credit card required, perfect for personal use in India.

---

## 1. MongoDB (Database) - COMPLETELY FREE ✅

### MongoDB Atlas (No Card Required)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with Google/GitHub (No card needed)
3. Create free cluster (512MB storage)
4. Connection string will be provided

**You Already Have It:**
```env
MONGODB_URI=mongodb+srv://PromptPix:Kre@sha07@cluster0.0xo9rte.mongodb.net/?appName=Cluster0
```

---

## 2. Image Generation - TRULY FREE OPTIONS ✅

### Option 1: Hugging Face Inference API (RECOMMENDED)
**Completely free, no payment needed**

1. Go to https://huggingface.co/join
2. Sign up with email (No card required)
3. Go to https://huggingface.co/settings/tokens
4. Create new token (read permission)
5. Copy token

```env
STABLE_DIFFUSION_API_KEY=hf_xxxxxxxxxx
```

**How to use:**
- Unlimited free API calls
- ~8-10 second generation time
- No usage limits for personal projects

### Option 2: Replicate (Very Generous Free Tier)
**Free credits, no payment required initially**

1. Go to https://replicate.com
2. Sign up with email
3. Go to Account → API tokens
4. Create token

```env
REPLICATE_API_KEY=r8_xxxxxxxxxx
```

**Why it's better:**
- Faster image generation
- Better quality than Hugging Face
- $5 free credits (no card until you run out)

### Option 3: Together AI (Another Great Option)
**Unlimited free tier for image generation**

1. Go to https://www.together.ai
2. Sign up
3. Get API key from dashboard

```env
TOGETHER_API_KEY=xxxxxxxx
```

### Option 4: Run Locally (ZERO COST) 🎉
**No internet key needed, completely free**

```bash
# Install Python libraries
pip install diffusers torch

# Run locally in your code - completely free!
# See local-image-generator.js for implementation
```

---

## 3. Payment Solution - TRULY FREE ALTERNATIVES ✅

### Option 1: Razorpay (WORKS IN INDIA!) ✅
**Best for India - Works for personal developers**

1. Go to https://razorpay.com
2. Sign up (No upfront charges)
3. Get API keys from dashboard
4. Works immediately in test mode

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxx
```

**Why Razorpay:**
- ✅ Works for personal use in India
- ✅ No approval needed for test mode
- ✅ Test payments are free
- ✅ Lowest fees in India (2% + ₹3)

### Option 2: PayU (India-based) ✅
**Another Indian payment provider**

1. Go to https://www.payumoney.com
2. Sign up
3. Get test API keys
4. Use in development mode

```env
PAYU_MERCHANT_KEY=xxxxx
PAYU_MERCHANT_SALT=xxxxx
```

### Option 3: Simple Credit System (Development Only)
**For testing without payments**

- Use mock/test credits
- Hardcode subscription tiers
- Later integrate real payments
- No payment gateway needed for MVP

```env
# Use test mode only
PAYMENT_MODE=test
# Manually assign credits in development
```

---

## 4. Complete FREE .env Setup for India

**backend/.env:**
```env
PORT=5000

# MongoDB - You already have this
MONGODB_URI=mongodb+srv://PromptPix:Kre@sha07@cluster0.0xo9rte.mongodb.net/?appName=Cluster0

# JWT Secret - Generate your own
JWT_SECRET=your_super_secret_key_12345_change_later

# JWT Expiration
JWT_EXPIRE=7d

# Image Generation - Choose ONE:

# Option A: Hugging Face (RECOMMENDED - Most reliable)
STABLE_DIFFUSION_API_KEY=hf_xxxxxxxxxx

# Option B: Replicate (Faster)
# REPLICATE_API_KEY=r8_xxxxxxxxxx

# Option C: Together AI
# TOGETHER_API_KEY=xxxxxxxx

# Payment - Use Razorpay for India
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxx

# Alternative: PayU
# PAYU_MERCHANT_KEY=xxxxx
# PAYU_MERCHANT_SALT=xxxxx

# Frontend
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

**frontend/.env:**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx
```

---

## 5. Step-by-Step Setup

### Step 1: Get Hugging Face API (5 minutes)
```
1. Visit: https://huggingface.co/join
2. Sign up with email
3. Go to: https://huggingface.co/settings/tokens
4. Create new token → Copy it
5. Add to .env as STABLE_DIFFUSION_API_KEY
```

### Step 2: Get Razorpay Key (5 minutes)
```
1. Visit: https://razorpay.com
2. Click "Sign Up"
3. Fill details (works for personal use)
4. Get API keys from dashboard
5. Use test keys for development
```

### Step 3: Update .env File
```bash
cd backend
# Already copied .env from .env.example
nano .env  # or use your editor

# Replace:
# STABLE_DIFFUSION_API_KEY = [your hugging face token]
# RAZORPAY_KEY_ID = [your razorpay key]
# RAZORPAY_KEY_SECRET = [your razorpay secret]
```

### Step 4: Install and Run
```bash
npm install
npm start
```

---

## 6. Why These Services?

| Service | Why | Cost | India Support |
|---------|-----|------|---|
| **MongoDB** | Reliable database | FREE | ✅ Yes |
| **Hugging Face** | No card needed | FREE | ✅ Yes |
| **Replicate** | Very fast | FREE (then $5) | ✅ Yes |
| **Razorpay** | Made for India | FREE (then %) | ✅ YES |
| **PayU** | Indian company | FREE (then %) | ✅ YES |

---

## 7. Testing Payments in India (Test Mode)

### Razorpay Test Mode
```bash
# These work in test mode (NO real money):
Test Card: 4111 1111 1111 1111
Expiry: Any future date (e.g., 12/25)
CVV: Any 3 digits

# Test UPI ID
UPI: success@razorpay
```

### PayU Test Mode
Similar test cards available in dashboard

---

## 8. Image Generation - Testing

### Test with Hugging Face
```python
import requests

def generate_image(prompt):
    api_url = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2"
    headers = {"Authorization": f"Bearer {YOUR_TOKEN}"}
    
    response = requests.post(api_url, headers=headers, json={"inputs": prompt})
    return response.content

# This works completely free!
```

---

## 9. Important Notes

✅ **Do This:**
- Use test/sandbox mode for all services
- Keep API keys in .env (never commit)
- Test locally first
- Monitor usage

❌ **Don't Do This:**
- Don't use OpenAI (requires card)
- Don't use Stripe (business only in India)
- Don't share API keys
- Don't commit .env to GitHub

---

## 10. Complete Workflow

```bash
# 1. Clone/Create project
cd PromptPix

# 2. Get free API keys (from above guides)
# - Hugging Face: hf_xxx
# - Razorpay: rzp_test_xxx

# 3. Setup .env
cd backend
cp .env.example .env
# Edit .env with your keys

# 4. Install
cd ..
npm install

# 5. Run
npm start

# 6. Test at http://localhost:3000
```

---

## 11. Troubleshooting

**"Hugging Face API not working"**
- Check token is correct
- Wait 5 seconds between requests
- Check internet connection

**"Razorpay not accepting payments"**
- Make sure you're in TEST mode
- Use test card: 4111 1111 1111 1111
- Check RAZORPAY_KEY_ID and SECRET are correct

**"No image generated"**
- Hugging Face model loading takes ~15 seconds first time
- Check API key is valid
- Try again in a few seconds

---

## 12. When You're Ready to Go Live

1. **Update to production keys** from Razorpay
2. **Switch to live mode** in Hugging Face
3. **Upgrade MongoDB** if needed
4. **Deploy** to Render/Railway/Vercel (all free tier available)

---

## Completely Free Tech Stack for India

```
Frontend:   React (Free) + Vercel (Free)
Backend:    Node.js (Free) + Render (Free)
Database:   MongoDB Atlas (Free)
Images:     Hugging Face (Free)
Payments:   Razorpay Test (Free)
Total Cost: ₹0 for Development!
```

---

## Links (India-Friendly)

- MongoDB: https://www.mongodb.com/cloud/atlas
- Hugging Face: https://huggingface.co
- Replicate: https://replicate.com
- Together AI: https://www.together.ai
- **Razorpay**: https://razorpay.com ✅ (India)
- **PayU**: https://www.payumoney.com ✅ (India)

---

## Questions?

All services above work completely free for personal projects in India. No credit card required for most.

**Most Important:** Use Hugging Face + Razorpay = Completely FREE in India! 🇮🇳

Let's build! 🚀
