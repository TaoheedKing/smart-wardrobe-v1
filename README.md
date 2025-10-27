# Smart Wardrobe Management Platform

A full-stack wardrobe management application with secure authentication, image uploads for outfit visualization, and weather API integration for daily clothing recommendations.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.3-blue.svg)

## Features

- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Digital Wardrobe**: Upload and manage your clothing items with images
- **Smart Outfit Builder**: Create and save outfit combinations
- **Weather Integration**: Real-time weather data from OpenWeatherMap API
- **AI Recommendations**: Get daily clothing suggestions based on weather conditions
- **Cloud Storage**: Cloudinary integration for image hosting
- **Analytics Dashboard**: Track wardrobe usage and statistics
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## Tech Stack

### Backend
- **Runtime**: Node.js (v20+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **File Upload**: Multer + Cloudinary
- **Weather API**: OpenWeatherMap

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Build Tool**: Vite

### DevOps
- **Containerization**: Docker + Docker Compose
- **Database**: PostgreSQL 15

## Project Structure

```
smart-wardrobe-v1/
├── backend/
│   ├── src/
│   │   ├── config/          # Database and cloud storage config
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Auth, validation, upload middleware
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Helper functions
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── context/         # React context
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Helper functions
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
├── LICENSE
└── README.md
```

## Prerequisites

- Node.js >= 20.0.0
- npm or yarn
- Docker and Docker Compose (for containerized setup)
- PostgreSQL 15+ (if running locally)
- Cloudinary account (for image uploads)
- OpenWeatherMap API key (for weather data)

## Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-wardrobe-v1
   ```

2. **Set up environment variables**

   Backend (`backend/.env`):
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env and add your API keys
   ```

   Frontend (`frontend/.env`):
   ```bash
   cp frontend/.env.example frontend/.env
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health: http://localhost:5000/api/health

5. **Stop the application**
   ```bash
   docker-compose down
   ```

## Local Development Setup

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up database**
   ```bash
   # Make sure PostgreSQL is running
   npm run prisma:generate
   npm run prisma:migrate
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Server will be running on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API URL
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Application will be running on http://localhost:3000

## Environment Variables

### Backend (.env)

```env
# Server
NODE_ENV=development
PORT=5000

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/smart_wardrobe

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your-refresh-token-secret
REFRESH_TOKEN_EXPIRES_IN=30d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# OpenWeatherMap
OPENWEATHERMAP_API_KEY=your-openweathermap-api-key

# CORS
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## API Documentation

### Authentication Endpoints

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "location": "New York"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Clothing Items Endpoints

#### Get All Items
```http
GET /api/clothing?category=tops&season=summer
Authorization: Bearer <token>
```

#### Create Item
```http
POST /api/clothing
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Blue T-Shirt",
  "category": "tops",
  "color": "blue",
  "season": "summer",
  "weatherSuitability": "hot",
  "brand": "Nike"
}
```

#### Upload Image
```http
POST /api/clothing/:id/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

image: [file]
```

### Outfits Endpoints

#### Create Outfit
```http
POST /api/outfits
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Casual Summer",
  "occasion": "casual",
  "season": "summer",
  "items": [
    {
      "clothingItemId": "uuid",
      "position": "top"
    },
    {
      "clothingItemId": "uuid",
      "position": "bottom"
    }
  ]
}
```

### Weather & Recommendations

#### Get Current Weather
```http
GET /api/weather/current
Authorization: Bearer <token>
```

#### Get Today's Recommendation
```http
GET /api/weather/recommendations/today
Authorization: Bearer <token>
```

## Database Schema

The application uses PostgreSQL with Prisma ORM. Key models:

- **User**: User accounts with authentication
- **ClothingItem**: Individual clothing items with metadata
- **Outfit**: Saved outfit combinations
- **OutfitItem**: Many-to-many relation between outfits and items
- **WeatherRecommendation**: Cached weather-based recommendations

## Features Breakdown

### 1. Authentication System
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and API endpoints
- Token refresh mechanism

### 2. Wardrobe Management
- CRUD operations for clothing items
- Image upload to Cloudinary
- Filtering by category, season, color
- Search functionality

### 3. Outfit Builder
- Create outfit combinations
- Save outfits for different occasions
- Visual outfit preview
- Edit and delete outfits

### 4. Weather Integration
- Real-time weather data
- 5-day weather forecast
- Location-based weather
- Caching for performance

### 5. Recommendation Engine
- Temperature-based clothing suggestions
- Weather condition filtering
- Smart outfit recommendations
- Daily and weekly forecasts

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token authentication
- Input validation with Zod
- SQL injection prevention (Prisma ORM)
- XSS protection with Helmet
- CORS configuration
- Rate limiting on API endpoints
- File upload validation and size limits

## Production Deployment

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

### Deployment Checklist

- [ ] Set strong JWT secrets
- [ ] Configure production database
- [ ] Set up Cloudinary account
- [ ] Get OpenWeatherMap API key
- [ ] Configure CORS for production domain
- [ ] Enable HTTPS
- [ ] Set up environment variables
- [ ] Configure rate limiting
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- OpenWeatherMap for weather data
- Cloudinary for image hosting
- Prisma for the excellent ORM
- The open-source community

## Contact

Taoheed King - [@TaoheedKing](https://github.com/TaoheedKing)

Project Link: [https://github.com/TaoheedKing/smart-wardrobe-v1](https://github.com/TaoheedKing/smart-wardrobe-v1)

---

Built with by Taoheed King | 2025
