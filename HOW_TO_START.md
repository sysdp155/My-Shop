# 🚀 How to See the UI - Quick Start Guide

## ✅ Fixed Issues
1. Removed malware package `pino-debugger` from Backend
2. Fixed TypeScript error in `tsconfig.app.json`

## 📋 Prerequisites

Make sure you have these installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)

## 🎯 Steps to See the UI

### Step 1: Clean Install Backend Dependencies

Since we removed the malicious package, you need to reinstall:

```bash
cd Backend
rm -rf node_modules package-lock.json
npm install
cd ..
```

### Step 2: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

Or if you installed MongoDB manually, run:
```bash
mongod
```

### Step 3: Install All Dependencies (if not done)

From the root folder:
```bash
npm install
cd Frontend
npm install
cd ..
```

### Step 4: Start the Application

From the root folder, run:
```bash
npm start
```

This will:
- ✅ Start the backend server on http://localhost:5000
- ✅ Wait for backend to be ready
- ✅ Start the frontend on http://localhost:5173

### Step 5: Open Your Browser

Open your browser and go to:
```
http://localhost:5173
```

## 🎨 What You'll See

- **Homepage** with featured furniture products
- **Product catalog** with categories (Sofas, Chairs, Tables, Lighting)
- **Shopping cart** functionality
- **MetaMask wallet** connection option (optional)

## 🔧 Alternative: Start Manually

If the automatic start doesn't work, you can start each part separately:

### Terminal 1 - Backend:
```bash
cd Backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd Frontend
npm run dev
```

Then open http://localhost:5173 in your browser.

## ❓ Troubleshooting

### Port Already in Use
If you get a port error:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### MongoDB Not Running
Make sure MongoDB is installed and running. Check with:
```bash
mongod --version
```

### Backend Won't Start
1. Check if `.env` file exists in `Backend/` folder
2. Make sure MongoDB is running
3. Check the console for error messages

## 🎉 Success!

Once everything is running, you should see:
- Backend: "✅ Backend server running on http://localhost:5000"
- Frontend: Opens automatically in your browser at http://localhost:5173

Enjoy exploring the furniture store! 🛋️
