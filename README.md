# Glow - Plants & Seeds (React Migration)

This project documents the successful conversion of a legacy static HTML/CSS/JavaScript website into a modern, component-based **React Application**.

## 🔄 The Migration Process

We followed a systematic approach to convert the monolithic static site into a manageable React codebase:

1.  **Environment Setup**:
    *   Initialized a new project using **Vite** for optimized build performance.
    *   Organized the structure into a `client` directory to keep the frontend isolated.

2.  **Asset Migration**:
    *   Moved all images (`Images/`) and the favicon to the `public/` folder to serve them statically.
    *   Ported the global stylesheet (`glowstyles.css`) into `src/index.css`.
    *   Integrated **FontAwesome** via CDN in `index.html` for icons.

3.  **Component Extraction**:
    *   Analyzed `index.html` and identified logical sections (Header, Hero, Products, etc.).
    *   Created individual React components (`.jsx` files) for each section.
    *   Replaced hardcoded HTML repeats with reusable structures.

4.  **Logic Conversion**:
    *   Migrated functionality from `script.js` into **React Hooks**:
        *   **Sticky Header**: Used `useEffect` to listen for window scroll events.
        *   **Mobile Menu**: Used `useState` to toggle the navbar visibility.
        *   **Countdown Timer**: Used `useEffect` and `setInterval` to create a live ticker for the Deal section.
        *   **Sliders**: Replaced manual DOM sliders with **Swiper.js (React)**.

## 📂 File Breakdown & Contents

Here is a detailed list of every file we created and what logic it encapsulates from the original site:

### Core Configuration
*   **`client/index.html`**: The main entry point. We kept the original `<meta>` tags and added the FontAwesome CDN here.
*   **`client/src/App.jsx`**: The root component. It acts as the "layout" file, importing and stitching together all the individual section components.
*   **`client/src/index.css`**: Contains the full port of your original `glowstyles.css`, ensuring the design remains identical to the original.

### Component Map (HTML → React)

| React Component (`client/src/components/`) | Original Content (Static HTML) | Logic / Features Added |
| :--- | :--- | :--- |
| **`Header.jsx`** | `<header>`, `.header-1`, `.header-2`, `.header-3` | **State logic** for the mobile menu toggle (`.navbar.active`) and sticky header class application on scroll. |
| **`Home.jsx`** | `<section class="home">` | Replaced standard HTML structure with **Swiper JS** for the interactive hero slider (autoplay, pagination). |
| **`Banner.jsx`** | `<section class="banner-container">` | Static promotional banners ("New Arrivals"). logic-less presentational component. |
| **`Category.jsx`** | `<section class="category">` | Displays shop categories (Bonsai, Home Decors, etc.). |
| **`Product.jsx`** | `<section class="product">` | Displays the grid of product cards. Ready to accept dynamic data props in the future. |
| **`Deal.jsx`** | `<section class="deal">` | Contains the "Deal of the Day" layout. **Crucially**, it implements the **Countdown Timer** logic using `useState` and `useEffect` to update days/hours/minutes/seconds live. |
| **`Contact.jsx`** | `<section class="contact">` | The contact form and Google Maps iframe embed. |
| **`Footer.jsx`** | `<section class="footer">` | Site footer with links and branch locations. |
| **`ScrollTop.jsx`** | `<a class="scroll-top">` | An interactive button that appears only after scrolling down 250px. Logic migrated from `script.js`. |

## 🚀 How to Run the Project

1.  **Navigate to the project folder**:
    ```bash
    cd client
    ```
2.  **Install Dependencies** (including React, Vite, Swiper):
    ```bash
    npm install
    ```
3.  **Start Development Server**:
    ```bash
    npm run dev
    ```
4.  **Open in Browser**:
    http://localhost:5173
