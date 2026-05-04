# 🏡 أورا هوم (Aura Home) - Luxury E-Commerce Platform

A modern, fully responsive, and localized (Arabic/RTL) e-commerce front-end built for a luxury home decor brand. The application provides a seamless shopping experience with a focus on high-quality visuals, smooth animations, and a well-thought-out user flow.

## ✨ Features

* **RTL & Arabic Localized:** Fully designed from the ground up for Arabic users with a Right-to-Left (RTL) layout.
* **Complete Shopping Flow:** Includes a dynamic home page, product catalog with category filtering, detailed product pages, a sliding cart drawer, and a multi-step checkout process.
* **Admin Dashboard:** A dedicated admin panel (`/admin`) for full CRUD (Create, Read, Update, Delete) operations on the product catalog.
* **Local Data Persistence:** Utilizes React Context API combined with `localStorage` to persist the user's shopping cart and the admin's product modifications across sessions.
* **Micro-interactions & UX:** Incorporates Framer Motion for premium page transitions, scroll animations, and interactive component feedback.
* **Responsive Design:** Mobile-first architecture carefully optimized for mobile phones, tablets, and large desktop screens using Tailwind CSS.

## 🛠️ Tech Stack & Skills Demonstrated

* **Core Framework:** React 18, TypeScript, Vite
* **Routing & State Management:** React Router DOM v6, React Context API
* **Styling & Layout:** Tailwind CSS
* **Animations:** Framer Motion (`motion/react`)
* **Assets / Icons:** Lucide React

## 🚀 Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   *The application will open on `http://localhost:3000` (or another available port).*

4. **Build for production:**
   ```bash
   npm run build
   ```
   *This command prepares the optimized static files in the `/dist` directory for deployment on platforms like Hostinger, Vercel, Netlify, or GitHub Pages.*

## 📁 Key Project Structure

* `/src/components`: Reusable UI components including the Navigation bar, Footer, and sliding Cart Drawer.
* `/src/context`: React Context providers holding global application state (`CartContext` and `ProductContext`).
* `/src/pages`: Distinct page-level views corresponding to application routes (`Home`, `Shop`, `ProductDetail`, `Checkout`, `Admin`).
* `/src/data`: Contains the initial product seeding data and TypeScript interfaces for data models.

---
*This project was built to demonstrate proficiency in modern frontend development practices, clean UI/UX implementation, component-driven architecture, and robust state management using React & TypeScript.*
