# PromptPix - Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
cd PromptPix
npm install
```

### Step 2: Configure Environment (2 min)

**Backend:**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/promptpix
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=your_openai_key_here
STRIPE_SECRET_KEY=sk_test_xxx
```

**Frontend:**
```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

### Step 3: Start the App (1 min)
```bash
cd ..
npm start
```

Visit: http://localhost:3000

## What You Can Do Now

✅ **Register & Login** - Create user accounts
✅ **Generate Images** - Try text-to-image (needs API key)
✅ **View Gallery** - See all generations
✅ **Manage Profile** - Update user info
✅ **Browse Plans** - See subscription options

## API Keys You'll Need

1. **OpenAI** - https://platform.openai.com/api-keys
2. **Stripe** - https://dashboard.stripe.com/apikeys
3. **MongoDB** - https://www.mongodb.com/cloud/atlas (or local)

## Project Structure

```
Backend:          Frontend:
├── server.js     ├── App.js
├── models/       ├── pages/
├── routes/       ├── components/
├── controllers/  ├── store/
└── middleware/   └── api/
```

## Common Commands

```bash
# Start everything
npm start

# Backend only
npm run start:backend

# Frontend only
npm run start:frontend

# Install deps
npm run install

# Build for production
npm run build
```

## Troubleshooting

**Error: Cannot connect to MongoDB**
- Start MongoDB: `mongod` or Docker
- Check MONGODB_URI in .env

**Error: Port already in use**
- Kill process: `lsof -ti:5000 | xargs kill -9`

**API not connecting**
- Verify backend running on :5000
- Check CORS_ORIGIN in backend .env

## Next Steps

1. **Set up API keys** for image generation
2. **Configure Stripe** for payments
3. **Customize styling** in `styles/globals.css`
4. **Add more AI models** in `imageGenerator.js`
5. **Deploy** to production

## Learning Resources

- Backend API: See routes in `backend/src/routes/`
- Frontend Hooks: See stores in `frontend/src/store/`
- Database: See models in `backend/src/models/`

## Get Help

- Check README.md for full docs
- See DEPLOYMENT.md for production setup
- Open issues for bugs
- Email: support@promptpix.com

Happy creating! 🎨
