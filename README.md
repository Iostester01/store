# DepartmentalStore - Setup and Run Guide

This project consists of a **Node.js/Express backend** and a **React/Vite frontend** for a departmental store management system.

## Prerequisites

Before running the project, make sure you have the following installed:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)
3. **npm** (comes with Node.js) or **yarn**

## Project Structure

```
DepartmentalStore/
├── backend/          # Node.js/Express API server
└── frontend/         # React/Vite frontend application
```

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory (optional, defaults are provided):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/departmentalstore
   JWT_SECRET=your-secret-key-here
   ```

4. Make sure MongoDB is running:
   - **Local MongoDB**: Start MongoDB service on your system
   - **MongoDB Atlas**: Update `MONGODB_URI` in `.env` with your Atlas connection string

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `frontend` directory (optional):
   ```env
   VITE_API_URL=http://localhost:5000
   ```

## Running the Project

### Option 1: Run Both Separately (Recommended for Development)

#### Terminal 1 - Backend:
```bash
cd DepartmentalStore/backend
npm run dev
```
The backend will start on **http://localhost:5000**

#### Terminal 2 - Frontend:
```bash
cd DepartmentalStore/frontend
npm run dev
```
The frontend will start on **http://localhost:5173**

### Option 2: Production Mode

#### Backend:
```bash
cd DepartmentalStore/backend
npm start
```

#### Frontend:
```bash
cd DepartmentalStore/frontend
npm run build
npm run preview
```

## Accessing the Application

- **Frontend**: Open your browser and go to `http://localhost:5173`
- **Backend API**: The API will be available at `http://localhost:5000`
- **API Health Check**: Visit `http://localhost:5000` to see the API status

## Troubleshooting

### Backend Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running locally, or
   - Update the `MONGODB_URI` in `.env` file with correct connection string

2. **Port Already in Use**:
   - Change the `PORT` in `.env` file or kill the process using port 5000

### Frontend Issues

1. **Cannot Connect to Backend**:
   - Ensure backend is running on port 5000
   - Check `VITE_API_URL` in frontend `.env` file matches backend URL

2. **Port Already in Use**:
   - Vite will automatically try the next available port, or
   - Change the port in `vite.config.js`

## Available Scripts

### Backend Scripts
- `npm start` - Run server in production mode
- `npm run dev` - Run server in development mode with auto-reload (nodemon)

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

The backend provides the following API routes:
- `/api/auth` - Authentication (register, login)
- `/api/products` - Product management
- `/api/inventory` - Inventory management
- `/api/sales` - Sales operations
- `/api/suppliers` - Supplier management
- `/api/reports` - Reports and analytics

## Notes

- The backend uses CORS to allow frontend requests
- Authentication is handled via JWT tokens
- Make sure both servers are running simultaneously for the application to work properly
