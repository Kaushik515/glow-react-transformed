# Glow - Plants & Seeds E-Commerce (MERN Stack Conversion)

This project has been converted from a static HTML/CSS/JS website into a modern **MERN Stack** (MongoDB, Express, React, Node.js) application.

## 🚀 Architecture Overview

The project is structured as a mono-repo containing both the frontend and backend:

```
Glow-main/
├── client/     # Frontend (React + Vite)
├── server/     # Backend (Node.js + Express)
```

## 🛠 Transformation Journey

### Phase 1: React Conversion (Frontend)
We successfully verified the original static site and migrated it to React:
1.  **Initialized React App**: Used `Vite` to create a fast, modern React environment in the `client/` directory.
2.  **Component Architecture**: Broken down the monolithic `index.html` into reusable React components:
    *   `Header`: Navigation and Menu logic.
    *   `Home`: Main Hero slider (Swiper.js).
    *   `Banner`: Promotional images.
    *   `Category`: Product categories.
    *   `Product`: Product listings.
    *   `Deal`: Daily deals with countdown timer logic.
    *   `Contact`: Contact form and map.
    *   `Footer`: Site footer.
3.  **State Management**: Converted vanilla JS DOM manipulation (like the sticky header, mobile menu, and countdown timer) into **React Hooks** (`useState`, `useEffect`).
4.  **Styling**: Ported vanilla CSS (`glowstyles.css`) into the React modular structure.

### Phase 2: Backend Setup (In Progress)
1.  **Server Initialization**: Set up `server/` with Express.js.
2.  **Database Connection**: Configured MongoDB connection (Mongoose).
3.  **API Structure**: Prepared for Product APIs to serve dynamic content.

## 💻 How to Run Locally

### Prerequisites
*   Node.js installed
*   MongoDB installed (or use Atlas text connection string)

### 1. Frontend (Client)
Navigate to the client folder and start the development server:
```bash
cd client
npm install
npm run dev
```
The site will be available at user specified port (e.g., `http://localhost:5173`).

### 2. Backend (Server)
Navigate to the server folder and start the backend:
```bash
cd server
npm install
npm start
```

## 📋 Next Steps
*   **Database Integration**: Move hardcoded products from React components into MongoDB.
*   **API Development**: Build `GET /products` endpoints.
*   **Authentication**: Add User Sign-up/Login.
*   **Shopping Cart**: Implement persistent cart functionality.
