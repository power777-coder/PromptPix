# PromptPix - AI Graphics Generation Platform

A premium web application for creating stunning graphics using AI-powered text-to-image generation. Built with MERN stack (MongoDB, Express, React, Node.js) with Stripe integration for subscription management.

## Features

### Core Features
- **AI Image Generation**: Generate high-quality graphics from text prompts
- **Multiple Models**: Support for DALL-E 3, Stable Diffusion XL
- **Customization**: Choose resolution, style, and generation parameters
- **Gallery**: View and manage all generated images
- **Download**: Download generated graphics in various formats

### Premium Features
- **Subscription Tiers**: Free, Pro, and Enterprise plans
- **Credit System**: Pay-as-you-go with monthly credit allocation
- **Priority Support**: Enhanced support for premium users
- **API Access**: Enterprise plan includes API access
- **Advanced Models**: Access to cutting-edge AI models

### User Management
- **Authentication**: Secure JWT-based authentication
- **Profile Management**: Customize profile and settings
- **Credit Tracking**: Real-time credit balance and usage
- **Generation History**: View all past generations

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Stripe** - Payment processing
- **Axios** - HTTP client

### Frontend
- **React 18** - UI framework
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - API client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **Tailwind CSS** - Styling (can be added)

## Project Structure

```
PromptPix/
├── backend/
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Auth & error handling
│   │   ├── models/        # MongoDB schemas
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Helper functions
│   │   └── server.js      # Express server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── styles/        # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
├── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Stripe account

### Setup Instructions

1. **Clone the repository**
   ```bash
   cd PromptPix
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/promptpix
   JWT_SECRET=your_secret_key
   STRIPE_SECRET_KEY=sk_test_xxx
   STRIPE_PUBLISHABLE_KEY=pk_test_xxx
   OPENAI_API_KEY=sk-xxx
   CORS_ORIGIN=http://localhost:3000
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   ```
   
   Edit `.env`:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
   ```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
App will open on `http://localhost:3000`

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Run Backend:**
```bash
cd backend
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/verify` - Verify token

### Generations
- `POST /api/generations` - Create new generation
- `GET /api/generations` - Get user's generations
- `GET /api/generations/:id` - Get specific generation
- `PATCH /api/generations/:id/like` - Like generation
- `DELETE /api/generations/:id` - Delete generation

### Subscriptions
- `POST /api/subscriptions/checkout` - Create checkout session
- `GET /api/subscriptions/status` - Get subscription status
- `POST /api/subscriptions/cancel` - Cancel subscription
- `POST /api/subscriptions/webhook` - Stripe webhook

### Users
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update profile
- `GET /api/users/credits` - Get credit balance
- `POST /api/users/credits/add` - Add credits

## Configuration

### Environment Variables

**Backend (.env)**
- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_EXPIRE` - Token expiration time
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_PUBLISHABLE_KEY` - Stripe public key
- `OPENAI_API_KEY` - OpenAI API key
- `STABLE_DIFFUSION_API_KEY` - Stable Diffusion API key
- `CORS_ORIGIN` - Frontend URL for CORS

**Frontend (.env)**
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_STRIPE_PUBLISHABLE_KEY` - Stripe public key

## Database Models

### User
- name, email, password
- subscriptionTier, subscription reference
- credits, maxGenerationsPerDay
- stripeCustomerId
- timestamps

### Subscription
- user reference
- tier, status
- monthlyCredits, creditsUsed
- stripeSubscriptionId
- startDate, renewalDate
- features

### Generation
- user reference
- prompt, imageUrl, imageData
- model, resolution, style
- status, creditsCost
- isLiked, isPublic
- timestamps

## Subscription Tiers

### Free
- 10 credits/month
- 5 generations/day
- Basic models
- Standard support

### Pro ($9.99/month)
- 100 credits/month
- 50 generations/day
- Advanced models
- Priority support
- Faster generation

### Enterprise ($29.99/month)
- 500 credits/month
- Unlimited generations
- All models
- 24/7 support
- API access

## Payment Integration

This project uses Stripe for payment processing:

1. **Checkout**: Create checkout session via `/api/subscriptions/checkout`
2. **Webhooks**: Handle subscription events via `/api/subscriptions/webhook`
3. **Subscription Management**: Update subscription status automatically

## Future Enhancements

- [ ] Image editing tools
- [ ] Gallery sharing & collaboration
- [ ] Team accounts
- [ ] Batch generation
- [ ] Advanced filters and effects
- [ ] Mobile app
- [ ] Social sharing features
- [ ] Marketplace for prompts
- [ ] Custom model training
- [ ] Real-time generation status

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, email support@promptpix.com or open an issue in the repository.

## Acknowledgments

- OpenAI for DALL-E API
- Stability AI for Stable Diffusion
- Stripe for payment processing
- MongoDB for database
- React community

---

Built with ❤️ by the PromptPix team
