# SmartSprout - Kids Routine App 🌟

A complete, production-ready full-stack application where kids, parents, and schools can manage daily routines, homework, classes, and activities in a structured and synchronized way.

## 🧱 Tech Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS v4, Framer Motion, Socket.io-client
- **Backend**: Node.js, Express, TypeScript, MongoDB (Mongoose), Socket.io, JWT
- **Real-Time**: Socket.io for instant cross-device updates

## 📂 Project Structure
- `/frontend` - Contains the Next.js application.
- `/backend` - Contains the Node.js Express server.

## 🚀 Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/smartsprout
   JWT_SECRET=your_super_secret_key_change_in_production
   CLIENT_URL=http://localhost:3000
   NODE_ENV=development
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000`.

## 🌐 Deployment Steps

### Deploying the Backend (Render / Heroku)
1. Push your repository to GitHub.
2. Go to [Render.com](https://render.com) and create a new **Web Service**.
3. Connect your GitHub repository and select the `backend` directory as the root.
4. Set the build command to: `npm install && npm run build`
5. Set the start command to: `npm start`
6. Add all the Environment Variables from your `.env` file.
7. Click **Deploy**.

### Deploying the Frontend (Vercel)
1. Go to [Vercel.com](https://vercel.com) and create a new project.
2. Import your GitHub repository.
3. In the Vercel project settings, set the **Root Directory** to `frontend`.
4. The framework preset should automatically detect **Next.js**.
5. Add any necessary Environment Variables (e.g., pointing the API URL to your deployed Render backend URL).
6. Click **Deploy**.

## 🎨 UI Features
- **Glassmorphism**: Elegant transparent cards with blur effects.
- **Framer Motion**: Smooth bouncy animations on buttons and task completion.
- **Kid-Friendly Aesthetics**: Large icons, color-coded task types (Amber for Homework, Blue for Class, Purple for Activity).
- **Gamified Completion**: Extremely satisfying checkmark completion animations for kids.
