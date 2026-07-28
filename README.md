# 🚗 Tycod Autotech

Tycod Autotech is a modern web application designed for automotive manufacturing and technology showcase. The project features a responsive, beautifully styled client portal and a comprehensive administration dashboard to manage products, categories, site settings, enquiries, blogs, testimonials, presence, and gallery items.

---

## 🛠️ Technology Stack

### Frontend
* **Core**: React (v19) & Vite (v7) for ultra-fast, modern module bundling.
* **Styling**: TailwindCSS & PostCSS for a responsive utility-first CSS framework.
* **Animations**: Framer Motion for premium, high-fidelity micro-interactions and transitions.
* **Rich Text Editing**: TipTap editor integrated into the administration workspace.
* **Navigation**: React Router DOM (v7) for declarative, dynamic routing.
* **Networking**: Axios client for API resource fetching.
* **Carousels**: Swiper for highly customizable slide showcases.

### Backend
* **Runtime**: Node.js & Express.js.
* **Database**: MongoDB (via Mongoose ODM) with robust schemas for testimonials, products, categories, enquiries, and blogs.
* **Security & Auth**: JWT-based authentication combined with bcryptjs password hashing.
* **File Uploads**: Multer with Cloudinary integration for cloud-based asset management.

---

## 📁 Repository Structure

The project is organized as a monorepo separated into `frontend` (client-facing app + admin panel) and `backend` (Express API) services:

```text
public/
├── backend/                  # Express REST API Server
│   ├── seed/                 # Seeding scripts for initial database population
│   ├── src/
│   │   ├── config/           # Database configurations
│   │   ├── models/           # Mongoose schemas & database models
│   │   └── routes/           # API routes for all models (auth, products, etc.)
│   ├── server.js             # Main backend application entry
│   └── .env                  # Environment configurations (ignored by git)
├── frontend/                 # React client + Admin Dashboard
│   ├── public/               # Static assets (images, logos, videos)
│   ├── src/
│   │   ├── admin/            # Admin Panel views and layout components
│   │   ├── components/       # Shared presentation components
│   │   ├── page/             # Client-facing pages (Home, Gallery, Products)
│   │   ├── utils/            # Helper files (API instances, date formatters)
│   │   ├── App.jsx           # Root UI layout
│   │   └── main.jsx          # Entry point
│   ├── vite.config.js        # Vite configurations
│   └── tailwind.config.js    # Tailwind configuration
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Ensure you have the following installed on your local machine:
* [Node.js](https://nodejs.org/) (v18+ recommended)
* [MongoDB](https://www.mongodb.com/) (Local server or MongoDB Atlas URI)

---

### 🔧 Installation & Setup

#### 1. Clone the Repository
```bash
git clone https://github.com/GauravYadav-G/Tycod-Autotech.git
cd Tycod-Autotech
```

#### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `backend/` directory using the following template:
   ```env
   PORT=5001
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   NODE_ENV=development
   ```
4. Populate initial database seeds (optional):
   ```bash
   npm run seed
   ```
5. Run the backend development server:
   ```bash
   npm run dev
   ```

#### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Run the frontend development server:
   ```bash
   npm run dev
   ```
4. Build the application for production (results in `frontend/dist/`):
   ```bash
   npm run build
   ```

---

## 🔒 Authentication & Security

All admin features are protected by JWT Bearer authentication. Admin users need to log in to the dashboard to modify products, edit sliders, respond to enquiries, and change website settings. 

---

## 👥 Contributors

* Gaurav Yadav ([GauravYadav-G](https://github.com/GauravYadav-G))
* Ritik Tyagi ([Ritiktyagi151](https://github.com/Ritiktyagi151))
