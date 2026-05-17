# Deployment Guide

## Local Development

### Prerequisites
- Node.js 16+
- npm/yarn
- MongoDB (local or Atlas)
- Git

### Quick Start

1. **Clone & Install**
   ```bash
   git clone <repository>
   cd PromptPix
   npm install
   ```

2. **Configure Environment**
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   # Edit .env with your values
   
   # Frontend
   cd ../frontend
   cp .env.example .env
   # Edit .env with your values
   ```

3. **Start Development**
   ```bash
   cd ..
   npm start
   ```

## Production Deployment

### Backend Deployment (Render or Heroku)

1. **Build Backend**
   ```bash
   cd backend
   npm install
   ```

2. **Set Environment Variables** on Hosting Platform:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/promptpix
   JWT_SECRET=your_production_secret
   STRIPE_SECRET_KEY=sk_live_xxx
   STRIPE_PUBLISHABLE_KEY=pk_live_xxx
   OPENAI_API_KEY=sk-xxx
   CORS_ORIGIN=https://yourdomain.com
   NODE_ENV=production
   ```

3. **Deploy**
   - Connect repository to hosting platform
   - Set runtime: Node.js
   - Build command: `cd backend && npm install`
   - Start command: `cd backend && npm start`

### Frontend Deployment (Vercel or Netlify)

1. **Build Frontend**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. **Environment Variables**
   ```
   REACT_APP_API_URL=https://api.yourdomain.com
   REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
   ```

3. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

   Or use Git-based deployment on Netlify/Vercel

### Database Setup

1. **MongoDB Atlas** (Recommended)
   - Create account on mongodb.com/cloud
   - Create cluster
   - Get connection string
   - Use in MONGODB_URI

2. **Local MongoDB**
   ```bash
   # macOS with Homebrew
   brew install mongodb-community
   brew services start mongodb-community
   
   # Or use Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

## Docker Deployment

### Dockerfile - Backend
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --production
COPY backend/src ./src
CMD ["node", "src/server.js"]
```

### Dockerfile - Frontend
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: promptpix

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/promptpix
      - JWT_SECRET=${JWT_SECRET}
      - STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongo_data:
```

## SSL/HTTPS Setup

### Using Let's Encrypt with Nginx
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Configure Nginx to use SSL
```

## Performance Optimization

### Backend
- Enable gzip compression
- Use caching headers
- Implement rate limiting
- Database indexing on frequently queried fields

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- CDN for static assets

## Monitoring & Logging

### Error Tracking
- Set up Sentry for error monitoring
- Configure logging service

### Performance Monitoring
- Use New Relic or similar
- Monitor API response times
- Track database performance

## Scaling

### For High Traffic
- Use load balancer
- Implement Redis for caching
- Use CDN for static assets
- Horizontal scaling of backend services
- Database replication

## Backup Strategy

- Daily MongoDB backups
- Test restoration regularly
- Store backups in multiple locations
- Document recovery procedures

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Use environment variables for secrets
- [ ] Enable CORS properly
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention
- [ ] XSS protection headers
- [ ] CSRF tokens where needed
- [ ] Regular security updates

## Support

For deployment issues, contact support@promptpix.com
