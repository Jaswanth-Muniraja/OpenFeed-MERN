# 🚀 OpenFeed — Full-Stack MERN Feed & Content Platform

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.1.0-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose--8.18-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

**OpenFeed** is a modern, responsive, full-stack content creation and sharing platform built using the MERN stack (MongoDB, Express.js, React, Node.js). It enables users to publish, edit, explore, bookmark, and manage rich articles and community posts with image attachment support.

---

## 📌 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#1-backend-setup)
  - [Frontend Setup](#2-frontend-setup)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [License](#-license)

---

## ✨ Features

- 🔐 **Authentication & Security**: Secure User Registration and Login using JWT (JSON Web Tokens) and bcrypt password hashing.
- 📝 **Rich Content Publishing**: Create and publish posts featuring titles, detailed instructions/content, estimated reading time, and image cover uploads.
- 🖼 **Image Upload Handling**: Multipart form handling via `multer` for direct file attachments and static asset hosting.
- 🗂 **Feed & Filters**:
  - **All Posts Feed**: Discover all posts published across the platform community.
  - **My Posts**: Access a personalized dashboard containing only posts authored by the logged-in user.
  - **Saved Posts**: Bookmark favorite posts for quick offline access per user session.
- ⚡ **Full CRUD Capabilities**: Authorized users can create, view, update, and delete their own posts.
- 🎨 **Modern & Responsive UI**: Styled with Tailwind CSS, supporting clean card layouts, dynamic modals, responsive navigation, and intuitive UI transitions.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/) (utilizing Data Loaders)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) & PostCSS
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js v5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose v8](https://mongoosejs.com/)
- **Authentication**: `jsonwebtoken` & `bcryptjs`
- **File Uploads**: `multer`
- **Middleware**: `cors`, `dotenv`, custom JWT verification middleware

---

## 📁 Project Architecture

```
OpenFeed/
├── backend/
│   ├── config/
│   │   └── connectionDB.js      # MongoDB database connection setup
│   ├── controllers/
│   │   ├── postController.js    # Logic for Post CRUD & multer uploads
│   │   └── userController.js    # Logic for auth (signup, login, user info)
│   ├── middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── modules/                 # Mongoose schemas / models
│   │   ├── postSchema.js        # Post schema definition
│   │   └── userSchema.js        # User schema definition
│   ├── public/
│   │   └── images/              # Static file upload directory
│   ├── routes/
│   │   ├── post.js              # Post API routes (/home)
│   │   └── user.js              # User API routes (/, /signup, /login)
│   ├── .env                     # Environment variables (Ignored in git)
│   ├── server.js                # Express app entry point
│   └── package.json
│
└── frontend/
    └── OpenFeed/
        ├── public/
        ├── src/
        │   ├── assets/          # Static assets & images
        │   ├── components/      # UI Components (Navbar, Footer, Modal, AllPosts, etc.)
        │   ├── pages/           # Application views (Home, AddPost, EditPost, PostDetails, About)
        │   ├── apiPaths.js      # API Endpoint constants
        │   ├── App.jsx          # Main Router & Data Loaders configuration
        │   ├── main.jsx         # React application entry point
        │   └── index.css        # Tailwind CSS imports & styles
        ├── tailwind.config.js
        ├── vite.config.js
        └── package.json
```

---

## 🚀 Getting Started

Follow these steps to set up and run OpenFeed locally on your machine.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) instance (Local MongoDB server or MongoDB Atlas cluster URI)

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` directory (refer to [Environment Variables](#-environment-variables)).

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on `http://localhost:5000` (or specified `PORT`).

---

### 2. Frontend Setup

1. Open a new terminal tab and navigate to the frontend directory:
   ```bash
   cd frontend/OpenFeed
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend/` root directory with the following variables:

```env
PORT=5000
CONNECTION_STRING_DB=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/<dbname>?retryWrites=true&w=majority
SECRET_JWT_KEY=your_jwt_secret_key_here
```

---

## 📡 API Reference

### User & Authentication Routes (`/`)

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/signup` | ❌ | Register a new user |
| `POST` | `/login` | ❌ | Authenticate user & receive JWT |
| `GET` | `/user/:id` | ❌ | Retrieve public user details by ID |

---

### Post Routes (`/home`)

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/home` | ❌ | Fetch all community posts |
| `GET` | `/home/:id` | ❌ | Fetch specific post details by ID |
| `POST` | `/home` | ✅ | Create a new post (Supports single file upload) |
| `PUT` | `/home/:id` | ✅ | Update an existing post (Supports single file upload) |
| `DELETE` | `/home/:id` | ❌ | Delete a post by ID |

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve OpenFeed:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
