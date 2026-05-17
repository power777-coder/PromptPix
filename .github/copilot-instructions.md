# MERN Stack AI Image Generation Platform - PromptPix

This workspace contains a complete MERN stack application for generating graphics with AI text prompts, featuring premium subscription management with Stripe integration.

## Project Structure

- **Backend**: Express.js server with MongoDB, JWT auth, Stripe integration, and AI API integrations
- **Frontend**: React app with modern UI, state management (Zustand), and subscription management

## Getting Started

### 1. Install Dependencies

Install root dependencies and all project dependencies:
```bash
npm install
```

Or manually:
```bash
npm run install:backend
npm run install:frontend
```

### 2. Configure Environment Variables

**Backend Setup:**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with:
- MongoDB connection URI
- JWT secret
- Stripe API keys
- OpenAI API key
- Frontend CORS origin

**Frontend Setup:**
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env` with:
- Backend API URL
- Stripe publishable key

### 3. Start Development Servers

Run both backend and frontend concurrently:
```bash
npm start
```

Or start them separately:
```bash
npm run start:backend    # Terminal 1
npm run start:frontend   # Terminal 2
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Key Features Implemented

✅ User authentication (register/login)
✅ AI image generation with multiple models
✅ Credit-based system
✅ Subscription tiers (Free/Pro/Enterprise)
✅ Stripe payment integration
✅ Generation history and gallery
✅ User profile management
✅ Real-time credit tracking
✅ Responsive UI with modern design
✅ Error handling and validation

## Next Steps to Complete

1. **Database Setup**
   - Install MongoDB locally or use MongoDB Atlas
   - Update MONGODB_URI in .env

2. **API Keys**
   - Get OpenAI API key from https://platform.openai.com
   - Get Stripe API keys from https://dashboard.stripe.com
   - Get Stable Diffusion API key (optional)

3. **Frontend Build**
   ```bash
   cd frontend
   npm run build
   ```

4. **Testing**
   - Create an account
   - Generate images (free tier)
   - Test subscription checkout
   - Verify webhook handling

## API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/verify`

### Generations
- `POST /api/generations` - Create
- `GET /api/generations` - List
- `GET /api/generations/:id` - Get one
- `DELETE /api/generations/:id` - Delete

### Subscriptions
- `POST /api/subscriptions/checkout`
- `GET /api/subscriptions/status`
- `POST /api/subscriptions/cancel`

### Users
- `GET /api/users/profile`
- `PATCH /api/users/profile`
- `GET /api/users/credits`

## Database Schema

### Users
- Email, name, password (hashed)
- Subscription tier, credits
- Generation limits
- Stripe customer ID

### Subscriptions
- User reference
- Tier, status, dates
- Features and credit allocation
- Stripe subscription ID

### Generations
- User reference
- Prompt, generated image
- Model, resolution, style
- Status, cost, timestamps

## Development Tips

- Backend runs on port 5000 with hot-reload via nodemon
- Frontend runs on port 3000 with React Scripts
- API requests include JWT token automatically
- Error handling with toast notifications
- State management with Zustand stores

## Deployment

### Backend (Node.js)
- Build: Already built (use npm dependencies)
- Deploy to: Heroku, Render, Railway, or AWS
- Set environment variables on hosting platform
- Use MongoDB Atlas for database

### Frontend (React)
- Build: `npm run build` creates optimized build
- Deploy to: Vercel, Netlify, GitHub Pages, or AWS S3
- Update API URL for production backend

## Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

**MongoDB connection error:**
- Verify MongoDB is running
- Check MONGODB_URI in .env
- Use `mongodb://localhost:27017/promptpix` for local

**CORS errors:**
- Check CORS_ORIGIN in backend .env
- Should match frontend URL (http://localhost:3000)

## Support & Documentation

See README.md in project root for full documentation, API endpoints, and deployment guide.
