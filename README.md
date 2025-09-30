# 🚗 Car Rental Website

A complete full-stack car rental website built with modern technologies. Features include car browsing, booking management, and admin dashboard.

## ✨ Features

- **🚗 Car Fleet Management**: Browse and search through available rental cars
- **📅 Booking System**: Easy-to-use booking form with date selection
- **👤 Admin Dashboard**: View and manage all bookings
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **⚡ Real-time Updates**: Live booking status and management

## 🛠️ Technology Stack

### Frontend
- **⚡ Next.js 15** - React framework with App Router
- **📘 TypeScript 5** - Type-safe development
- **🎨 Tailwind CSS 4** - Utility-first CSS framework
- **🧩 shadcn/ui** - High-quality, accessible components
- **🎯 Lucide React** - Beautiful icon library

### Backend
- **🗄️ Prisma** - Modern ORM for database operations
- **🔜 SQLite** - Lightweight database
- **🌐 Next.js API Routes** - RESTful API endpoints

### Development
- **🔧 ESLint** - Code quality and consistency
- **🏃‍♂️ Hot Reload** - Instant development feedback

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Push database schema
npm run db:push

# Seed database with sample cars (optional)
curl -X POST http://localhost:3000/api/seed

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the application running.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   │   ├── bookings/      # Booking endpoints
│   │   ├── cars/          # Car endpoints
│   │   └── seed/          # Database seeding
│   ├── booking/           # Booking form page
│   ├── cars/              # Cars listing page
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── navigation.tsx    # Navigation component
│   ├── footer.tsx        # Footer component
│   └── ui/               # shadcn/ui components
├── hooks/                 # Custom React hooks
└── lib/                   # Utility functions and configurations
```

## 📋 Pages

### 1. Home Page (`/`)
- Hero section with call-to-action
- Featured cars display
- Company features overview
- Customer testimonials

### 2. About Page (`/about`)
- Company story and mission
- Services offered
- Customer testimonials
- Contact information

### 3. Cars Page (`/cars`)
- Complete car listing
- Search and filter functionality
- Sorting options
- Detailed car information

### 4. Booking Page (`/booking`)
- Comprehensive booking form
- Car selection
- Date picker
- Real-time price calculation
- Booking summary

### 5. Admin Page (`/admin`)
- Booking statistics
- Complete booking list
- Status management
- Recent activity feed

## 🔌 API Endpoints

### Cars API
- `GET /api/cars` - Get all available cars
- `POST /api/cars` - Create a new car (admin)

### Bookings API
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create a new booking

### Database Seeding
- `POST /api/seed` - Seed database with sample cars

## 🗄️ Database Schema

### Cars
- `id` - Unique identifier
- `name` - Car display name
- `model` - Car model
- `brand` - Car brand
- `year` - Manufacturing year
- `price` - Daily rental price
- `image` - Car image URL
- `available` - Availability status
- `description` - Car description
- `createdAt/updatedAt` - Timestamps

### Bookings
- `id` - Unique identifier
- `name` - Customer name
- `email` - Customer email
- `phone` - Customer phone
- `carId` - Associated car
- `startDate` - Rental start date
- `endDate` - Rental end date
- `status` - Booking status (pending, confirmed, cancelled)
- `message` - Additional notes
- `createdAt/updatedAt` - Timestamps

## 🎨 UI Components

### Layout Components
- **Navigation** - Responsive navbar with mobile menu
- **Footer** - Comprehensive footer with links and info

### shadcn/ui Components Used
- **Card** - Car displays and info sections
- **Button** - Actions and navigation
- **Input** - Form fields
- **Select** - Dropdown selections
- **Badge** - Status indicators
- **Table** - Admin data display
- **Toast** - User notifications

## 🚀 Deployment

The application is ready for deployment to platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Digital Ocean App Platform

### Environment Variables
Create a `.env` file with:
```
DATABASE_URL="file:./dev.db"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for the car rental industry. Powered by modern web technologies. 🚗✨
