# Glow - Plants & Seeds (React Frontend)

This project is a modern **React application** converted from a static HTML/CSS/JS website. It showcases a beautiful, responsive user interface for a Plant & Seeds e-commerce store.

## 🚀 Architecture Overview

The project uses **Vite** + **React** for a blazing fast frontend experience.

```
Glow-main/
├── client/     # Main React Application
```

## 🛠 Transformation Journey

We successfully migrated the original static site to React:
1.  **React & Vite**: Initialized a modern development environment.
2.  **Component Architecture**: Broken down the monolithic `index.html` into reusable React components:
    *   `TopBar/Header`: Navigation and Menu logic.
    *   `HomeSlider`: Main Hero sections using **Swiper.js**.
    *   `ProductCard`: Reusable component for displaying plants.
    *   `DealsSection`: Features dynamic countdown timer logic using **React Hooks**.
    *   `ContactForm`: Interactive contact section.
3.  **Modern State Management**: Converted legacy DOM manipulation (like sticky headers and mobile menus) into clean `useState` and `useEffect` hooks.
4.  **Modular CSS**: Adapted the original `glowstyles.css` to work seamlessly with the component structure.

## 💻 How to Run Locally

### Prerequisites
*   Node.js installed

### Steps
1. Navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the link provided (usually `http://localhost:5173`) to view the site.

## 📋 Features
*   **Responsive Design**: Fully functional on Mobile, Tablet, and Desktop.
*   **Interactive UI**: Smooth sliders, hover effects, and sticky navigation.
*   **Dynamic Components**: Data-driven component structure ready for future API integration.
