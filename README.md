# ☕ Cafe Management System

A sleek, full-stack Cafe Management System designed for modern cafes. Built with **React**, **Node.js**, and **Supabase**, this application provides a seamless experience for both customers and administrators to manage orders, menus, and users effectively.

---

## ✨ Features

### 🔐 Security & Authentication
- **Secure Auth**: JWT-based authentication with Bcrypt password hashing.
- **User Roles**: Distinct permissions for **Administrators** and **Standard Users**.
- **Registration & Login**: Easy signup and secure login for customers.

### 📊 Dashboard & Analytics
- **Real-time Stats**: Track total available menu items and order statistics.
- **Activity Logs**: System-wide logging of major actions (Menu updates, Order placements).
- **Notifications**: Stay updated with new order alerts and status changes.

### 📜 Menu Management
- **Full CRUD**: Add new items, update details, or remove seasonal offerings.
- **Visual Appeal**: Display items with descriptions and professional food imagery.
- **Availability Toggle**: Quickly mark items as available or out of stock.

### 🛒 Ordering System
- **Interactive Cart**: Seamlessly add/remove items and calculate totals in real-time.
- **Multiple Payment Modes**: 
  - **Cash**: Traditional payment method.
  - **Online**: Dynamic QR code scanning for UPI/Online payments with transaction ID verification.
- **Order Status**: Track orders through different stages.

### 👥 User Management (Admin Only)
- **User Directory**: View a full list of registered customers.
- **User Control**: Ability to delete or manage user accounts globally.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: [React](https://reactjs.org/) (Powered by **Vite**)
- **State Management**: [React Context / Local State]
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [Lucide-React](https://lucide.dev/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)
- **HTTP Client**: [Axios](https://axios-http.com/)


### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Auth**: [JWT](https://jwt.io/) & [BcryptJS](https://www.npmjs.com/package/bcryptjs)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Supabase Account (for API Key and URL)

### 1. Project Setup
Clone the repository and install dependencies in both folders:

```bash
# Clone the repository
git clone [your-repo-link]
cd cafe-management-project

# Install Backend dependencies
cd backend
npm install

# Install Frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Variables
Create a `.env` file in the `backend` directory:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
PORT=5000
JWT_SECRET=your_jwt_secret
```

### 3. Database Migration
Run the seed script in the `backend` directory to populate initial menu data:
```bash
cd backend
npm run seed
```

### 4. Running the Application
Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

The application will be live at `http://localhost:5173`.

---

## 📂 Project Structure

```text
/cafe-management-project
├── /backend
│   ├── /controllers     # Business logic
│   ├── /routes          # API endpoints
│   ├── /middleware      # Auth & Role verification
│   ├── /config          # Supabase & DB config
│   ├── server.js        # Entry point
│   └── seed.js          # DB Seeding
└── /frontend
    ├── /src
    │   ├── /components  # Shared UI parts (Sidebar, Navbar)
    │   ├── /pages       # Full page views (Dashboard, Menu, etc.)
    │   ├── App.jsx      # Root component & Routing
    │   └── index.css    # Modern Styling
```

---

## 🛡️ API Endpoints

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | User Signup | Public |
| `POST` | `/api/auth/login` | User Login | Public |
| `GET` | `/api/menu` | Fetch all menu items | User |
| `POST` | `/api/orders` | Place a new order | User |
| `GET` | `/api/dashboard/stats` | View admin statistics | User |
| `GET` | `/api/auth/users` | List all users | Admin |

---

## 🎨 Aesthetics
The UI follows a warm, cafe-inspired theme using:
- 🍦 **Cream / Soft Beige** backgrounds.
- ☕ **Deep Coffee Brown** accents.
- 🌿 **Sage Green** for success/positivity.

---

## 🤝 Contributing
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

# cafe-management-system
