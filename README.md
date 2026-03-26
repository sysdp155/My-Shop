<div align="center">

# 🛋️ Furniture Store

### Modern E-Commerce Platform with Web3 Integration

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![MetaMask](https://img.shields.io/badge/MetaMask-Enabled-F6851B?style=for-the-badge&logo=metamask&logoColor=white)](https://metamask.io/)

<img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80" alt="Furniture Store Banner" width="800"/>

*A premium furniture e-commerce platform featuring seamless Web3 wallet integration, modern UI/UX, and comprehensive product management.*

[Features](#-features) • [Quick Start](#-quick-start) • [Tech Stack](#-tech-stack) • [API Docs](#-api-documentation) • [Screenshots](#-screenshots)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Development](#-development)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

A full-stack furniture e-commerce application that combines traditional online shopping with modern Web3 technology. Users can browse premium furniture collections, manage their cart, and complete purchases using cryptocurrency wallets like MetaMask.

<div align="center">
<img src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80" alt="Product Showcase" width="400"/>
</div>

### Why This Project?

- 🔐 **Web3 Authentication** - Passwordless login using Ethereum wallets
- 🎨 **Modern UI/UX** - Built with Shadcn UI and TailwindCSS
- ⚡ **Lightning Fast** - Vite for instant HMR and optimized builds
- 🛡️ **Type Safe** - Full TypeScript implementation
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🔄 **Real-time Updates** - TanStack Query for efficient data fetching

---

## ✨ Features

### 🛍️ Frontend Features

<table>
<tr>
<td width="50%">

#### Shopping Experience
- 🏠 **Product Catalog** - Browse 80+ furniture items
- 🔍 **Smart Search** - Filter by category, price, features
- 🛒 **Shopping Cart** - Real-time cart management
- ⭐ **Product Reviews** - Ratings and customer feedback
- 🎨 **Color Variants** - Multiple color options per product
- 📐 **Detailed Specs** - Dimensions, materials, and more

</td>
<td width="50%">

#### Web3 Integration
- 🦊 **MetaMask Connect** - One-click wallet connection
- 💰 **Crypto Balance** - View ETH and USDC balances
- 🔗 **Multi-Chain** - Support for multiple networks
- 🔐 **Secure Auth** - Wallet-based authentication
- 📊 **Transaction History** - Track your orders
- ⚡ **Gas Optimization** - Efficient smart contract calls

</td>
</tr>
</table>

### 🔧 Backend Features

<table>
<tr>
<td width="50%">

#### API & Database
- 🗄️ **MongoDB** - Scalable NoSQL database
- 🔌 **REST API** - Clean, documented endpoints
- ✅ **Validation** - Express validator middleware
- 🔒 **JWT Auth** - Secure token-based authentication
- 📄 **Pagination** - Efficient data loading
- 🔎 **Full-text Search** - Fast product search

</td>
<td width="50%">

#### Admin Features
- 👥 **User Management** - Role-based access control
- 📦 **Product CRUD** - Complete product management
- 📊 **Order Tracking** - Monitor order status
- 🏷️ **Category Management** - Organize products
- 📈 **Analytics Ready** - Structured data for insights
- 🔧 **Easy Seeding** - Sample data scripts

</td>
</tr>
</table>

---

## 🏗️ Architecture

<div align="center">

```mermaid
graph TB
    subgraph "Frontend - React + Vite"
        A[User Interface] --> B[React Router]
        B --> C[Context API]
        C --> D[TanStack Query]
        D --> E[Ethers.js]
    end
    
    subgraph "Backend - Node.js + Express"
        F[Express Server] --> G[JWT Middleware]
        G --> H[Route Handlers]
        H --> I[Mongoose Models]
    end
    
    subgraph "External Services"
        J[(MongoDB)]
        K[MetaMask Wallet]
        L[Ethereum Network]
    end
    
    D -->|HTTP/REST| F
    E -->|Web3| K
    K -->|Blockchain| L
    I -->|CRUD| J
    
    style A fill:#61DAFB
    style F fill:#339933
    style J fill:#47A248
    style K fill:#F6851B
```

</div>

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | [nodejs.org](https://nodejs.org/) |
| MongoDB | 6.0+ | [mongodb.com](https://www.mongodb.com/try/download/community) |
| MetaMask | Latest | [metamask.io](https://metamask.io/download/) |

### Installation

<div align="center">
<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80" alt="Development Setup" width="500"/>
</div>

#### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd furniture-store
```

#### 2️⃣ Install Dependencies

```bash
npm run install:all
```

This command installs dependencies for both frontend and backend.

#### 3️⃣ Configure Environment

The `.env` file is already created in the `Backend` folder. Update if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/furniture-store
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### 4️⃣ Start MongoDB

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### 5️⃣ Seed the Database

```bash
npm run seed
```

This populates your database with sample products and categories.

#### 6️⃣ Start the Application

```bash
npm start
```

The startup script will:
- ✅ Start the backend server on `http://localhost:5000`
- ✅ Wait for backend health check
- ✅ Start the frontend on `http://localhost:5173`

<div align="center">

### 🎉 You're Ready!

Open [http://localhost:5173](http://localhost:5173) in your browser

</div>

---

## 🛠️ Tech Stack

### Frontend

<table>
<tr>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="48" height="48" alt="React" />
<br>React 18
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
<br>TypeScript
</td>
<td align="center" width="96">
<img src="https://vitejs.dev/logo.svg" width="48" height="48" alt="Vite" />
<br>Vite
</td>
<td align="center" width="96">
<img src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" width="48" height="48" alt="Tailwind" />
<br>Tailwind
</td>
<td align="center" width="96">
<img src="https://avatars.githubusercontent.com/u/139895814?s=200&v=4" width="48" height="48" alt="Shadcn" />
<br>Shadcn UI
</td>
</tr>
</table>

**Key Libraries:**
- `react-router-dom` - Client-side routing
- `@tanstack/react-query` - Server state management
- `ethers.js` - Ethereum wallet integration
- `zod` - Schema validation
- `sonner` - Toast notifications

### Backend

<table>
<tr>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" width="48" height="48" alt="Node.js" />
<br>Node.js
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" width="48" height="48" alt="Express" />
<br>Express
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" width="48" height="48" alt="MongoDB" />
<br>MongoDB
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="48" height="48" alt="JavaScript" />
<br>ES Modules
</td>
</tr>
</table>

**Key Libraries:**
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT authentication
- `express-validator` - Request validation
- `bcryptjs` - Password hashing
- `cors` - Cross-origin resource sharing

---

## 📁 Project Structure

```
furniture-store/
│
├── 📂 Frontend/                 # React frontend application
│   ├── 📂 src/
│   │   ├── 📂 components/       # Reusable UI components
│   │   │   ├── 📂 cart/         # Shopping cart components
│   │   │   ├── 📂 home/         # Homepage components
│   │   │   ├── 📂 products/     # Product display components
│   │   │   ├── 📂 wallet/       # Web3 wallet components
│   │   │   └── 📂 ui/           # Shadcn UI components
│   │   ├── 📂 context/          # React Context providers
│   │   │   ├── CartContext.tsx  # Shopping cart state
│   │   │   └── WalletContext.tsx # Wallet connection state
│   │   ├── 📂 pages/            # Route pages
│   │   ├── 📂 hooks/            # Custom React hooks
│   │   ├── 📂 lib/              # Utility functions
│   │   ├── 📂 data/             # Static data
│   │   └── 📂 types/            # TypeScript definitions
│   ├── package.json
│   └── vite.config.ts
│
├── 📂 Backend/                  # Node.js backend API
│   ├── 📂 src/
│   │   ├── 📂 models/           # Mongoose schemas
│   │   │   ├── Product.js       # Product model
│   │   │   ├── User.js          # User model
│   │   │   ├── Order.js         # Order model
│   │   │   └── Category.js      # Category model
│   │   ├── 📂 routes/           # Express routes
│   │   │   ├── products.js      # Product endpoints
│   │   │   ├── orders.js        # Order endpoints
│   │   │   ├── auth.js          # Authentication endpoints
│   │   │   └── categories.js    # Category endpoints
│   │   ├── 📂 middleware/       # Express middleware
│   │   │   ├── auth.js          # JWT authentication
│   │   │   └── validate.js      # Request validation
│   │   ├── 📂 config/           # Configuration files
│   │   │   └── db.js            # MongoDB connection
│   │   ├── 📂 scripts/          # Utility scripts
│   │   │   └── seedData.js      # Database seeding
│   │   └── server.js            # Express app entry point
│   ├── .env                     # Environment variables
│   ├── .env.example             # Environment template
│   └── package.json
│
├── 📄 start.js                  # Smart startup script
├── 📄 package.json              # Root package manager
└── 📄 README.md                 # This file
```

---

## 📚 API Documentation

<div align="center">
<img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80" alt="API Documentation" width="500"/>
</div>

### Base URL

```
http://localhost:5000/api
```

### Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```bash
Authorization: Bearer <your-jwt-token>
```

### Endpoints Overview

#### 🛍️ Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/products` | Get all products (with filters) | ❌ |
| `GET` | `/products/:id` | Get single product | ❌ |
| `POST` | `/products` | Create product | ✅ Admin |
| `PUT` | `/products/:id` | Update product | ✅ Admin |
| `DELETE` | `/products/:id` | Delete product | ✅ Admin |

**Query Parameters:**
- `category` - Filter by category slug
- `featured` - Filter featured products
- `bestseller` - Filter bestsellers
- `search` - Full-text search
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

#### 📦 Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/orders` | Create new order | ❌ |
| `GET` | `/orders/wallet/:address` | Get orders by wallet | ❌ |
| `GET` | `/orders/:id` | Get single order | ❌ |
| `PATCH` | `/orders/:id/status` | Update order status | ✅ Admin |
| `GET` | `/orders` | Get all orders | ✅ Admin |

#### 🏷️ Categories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/categories` | Get all categories | ❌ |
| `GET` | `/categories/:slug` | Get category by slug | ❌ |
| `POST` | `/categories` | Create category | ✅ Admin |
| `PUT` | `/categories/:id` | Update category | ✅ Admin |
| `DELETE` | `/categories/:id` | Delete category | ✅ Admin |

#### 🔐 Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/auth/wallet` | Login/Register with wallet | ❌ |
| `GET` | `/auth/me` | Get current user | ✅ |
| `PUT` | `/auth/profile` | Update profile | ✅ |

### Example Requests

#### Get Products

```bash
curl http://localhost:5000/api/products?category=sofas&page=1&limit=10
```

#### Create Order

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    "items": [
      {
        "product": "product_id_here",
        "quantity": 2,
        "price": 1249,
        "selectedColor": "Cream"
      }
    ],
    "totalAmount": 2498
  }'
```

#### Wallet Authentication

```bash
curl -X POST http://localhost:5000/api/auth/wallet \
  -H "Content-Type: application/json" \
  -d '{
    "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  }'
```

---

## 📸 Screenshots

<div align="center">

### Homepage
<img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80" alt="Homepage" width="700"/>

### Product Catalog
<img src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80" alt="Product Catalog" width="700"/>

### Product Details
<img src="https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80" alt="Product Details" width="700"/>

### Shopping Cart
<img src="https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80" alt="Shopping Cart" width="700"/>

</div>

---

## 💻 Development

### Available Scripts

#### Root Level

```bash
npm start              # Start both backend and frontend
npm run install:all    # Install all dependencies
npm run seed           # Seed database with sample data
npm run backend        # Run backend only
npm run frontend       # Run frontend only
```

#### Frontend (`Frontend/`)

```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Run ESLint
npm test              # Run tests
```

#### Backend (`Backend/`)

```bash
npm run dev           # Start with nodemon (auto-reload)
npm start             # Start production server
npm run seed          # Seed database
```

### Development Workflow

1. **Start Development Environment**
   ```bash
   npm start
   ```

2. **Make Changes**
   - Frontend changes auto-reload via Vite HMR
   - Backend changes auto-restart via nodemon

3. **Test Your Changes**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api`
   - Health Check: `http://localhost:5000/api/health`

4. **Database Management**
   ```bash
   # Reset and reseed database
   npm run seed
   ```

### Environment Variables

#### Backend `.env`

```env
PORT=5000                                              # Server port
MONGODB_URI=mongodb://localhost:27017/furniture-store # MongoDB connection
JWT_SECRET=your-secret-key                             # JWT signing key
NODE_ENV=development                                   # Environment
FRONTEND_URL=http://localhost:5173                     # CORS origin
```

---

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)

1. **Build the frontend:**
   ```bash
   cd Frontend
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Update environment variables** in your hosting dashboard

### Backend Deployment (Railway/Render/Heroku)

1. **Set environment variables:**
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - Strong secret key
   - `NODE_ENV=production`
   - `FRONTEND_URL` - Your frontend URL

2. **Deploy from GitHub** or use CLI tools

3. **Run database seeding** (one-time):
   ```bash
   npm run seed
   ```

### MongoDB Atlas Setup

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

---

## 🔧 Troubleshooting

<details>
<summary><b>Backend won't start</b></summary>

**Problem:** Backend fails to start or crashes

**Solutions:**
- ✅ Ensure MongoDB is running: `mongod --version`
- ✅ Check port 5000 is available: `netstat -ano | findstr :5000`
- ✅ Verify `.env` file exists in `Backend/` folder
- ✅ Check MongoDB connection string in `.env`
- ✅ Install dependencies: `cd Backend && npm install`

</details>

<details>
<summary><b>Frontend can't connect to backend</b></summary>

**Problem:** API requests fail or CORS errors

**Solutions:**
- ✅ Ensure backend is running first
- ✅ Check `FRONTEND_URL` in backend `.env`
- ✅ Verify CORS settings in `Backend/src/server.js`
- ✅ Check browser console for specific errors
- ✅ Test backend health: `http://localhost:5000/api/health`

</details>

<details>
<summary><b>MetaMask connection issues</b></summary>

**Problem:** Can't connect wallet or transactions fail

**Solutions:**
- ✅ Install MetaMask browser extension
- ✅ Create/import a wallet
- ✅ Connect to correct network (Ethereum Mainnet or testnet)
- ✅ Ensure wallet has funds for gas fees
- ✅ Check browser console for Web3 errors
- ✅ Try disconnecting and reconnecting wallet

</details>

<details>
<summary><b>Database seeding fails</b></summary>

**Problem:** `npm run seed` command fails

**Solutions:**
- ✅ Ensure MongoDB is running
- ✅ Check MongoDB connection string
- ✅ Verify database permissions
- ✅ Clear existing data manually if needed
- ✅ Check `Backend/src/scripts/seedData.js` for errors

</details>

<details>
<summary><b>Port already in use</b></summary>

**Problem:** Error: Port 5000 or 5173 already in use

**Solutions:**
- ✅ Kill process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  ```
- ✅ Change port in `.env` (backend) or `vite.config.ts` (frontend)

</details>

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style

- Use TypeScript for frontend code
- Follow ESLint rules
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Shadcn UI](https://ui.shadcn.com/) - Beautiful UI components
- [Unsplash](https://unsplash.com/) - High-quality images
- [MetaMask](https://metamask.io/) - Web3 wallet integration
- [MongoDB](https://www.mongodb.com/) - Database solution
- [Vite](https://vitejs.dev/) - Lightning-fast build tool

---

<div align="center">

### 🌟 Star this repo if you find it helpful!

Made with ❤️ by developers, for developers

<img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80" alt="Thank You" width="400"/>

**[⬆ Back to Top](#-furniture-store)**

</div>
