# ShopSwift — Full-Stack E-Commerce Platform

A modern, full-stack e-commerce platform built as a monorepo with a **User Storefront**, an **Admin Dashboard**, and a **RESTful Node.js + PostgreSQL + Cloudinary Backend** — featuring a cohesive **Orange + White (Light)** and **Orange + Black (Dark)** design system.

---

## Live Deployments

| Module | Hosting | URL |
| :--- | :--- | :--- |
| **User Storefront** | Vercel | `https://shop-swift-two.vercel.app` |
| **Admin Panel** | Vercel | `https://shop-swift-one.vercel.app` |
| **REST API** | Render | `https://shopswift-api-m18b.onrender.com/api/v1` |

---

## Monorepo Architecture

```text
ShopSwift/
├── user/       # Customer-facing React storefront (Root Directory: user)
├── admin/      # Admin management & analytics dashboard (Root Directory: admin)
└── backend/    # Express + Prisma + PostgreSQL + Cloudinary API (Root Directory: backend)
```

---

## Tech Stack

- **Frontend (`user/` & `admin/`):** React 18, React Router v6, Axios (JWT interceptors), Framer Motion, Recharts (Admin analytics), React Icons, React Toastify
- **Backend (`backend/`):** Node.js, Express, Prisma ORM, `bcryptjs`, `jsonwebtoken`, Multer (in-memory uploads), Helmet, `express-rate-limit`, CORS
- **Database:** PostgreSQL (hosted on **Neon**)
- **Media CDN:** **Cloudinary** (`Shop-Swift/categories` & `Shop-Swift/products`)

---

## Features

### User Storefront (`user/`)
- **Editorial Bento Hero & Storefront:** Live featured product showcase, smooth slide transitions, category cards with item counts, and light/dark theme toggle persisted in `localStorage`.
- **Catalog Search, Filter & Sort:** Real-time keyword search (navbar & catalog), category filtering, price sorting (`newest`, `price_asc`, `price_desc`), and server-side pagination.
- **Product Details & Reviews:** Stock availability, star ratings, and authenticated customer reviews (`POST /products/:id/reviews`).
- **Cart & Wishlist:** Stock-validated cart quantity stepper (`+` / `-`), wishlist management, and atomic move-to-cart.
- **Transactional Checkout & Order History:** Server-verified totals, atomic stock decrement, and order tracking (`pending`, `confirmed`, `shipped`, `delivered`, `cancelled`).

### Admin Panel (`admin/`)
- **Sidebar & Analytics Dashboard:** Responsive left sidebar (collapses to mobile topbar), KPI overview (`Revenue`, `Orders`, `Products`, `Customers`, `Categories`), **Recharts** inventory stock bar chart & order status donut chart, and low-stock alerts.
- **Category & Product Management:** Full CRUD with custom drag-and-drop image upload (`FileUploadField`) to Cloudinary and automatic asset cleanup on update/delete.
- **Order & Customer Management:** Filter orders by status, update order status inline (automatically restoring stock when cancelled), inspect order line items, and view customer profiles.
- **Custom Themed Controls:** Custom animated dropdowns (`CustomSelect`) and theme-matched bottom-right toast notifications.

---

## REST API Overview (`/api/v1`)

| Group | Endpoints |
| :--- | :--- |
| **Health** | `GET /api/v1/health` |
| **Auth** | `POST /auth/register`, `POST /auth/login`, `POST /auth/admin/login`, `GET /auth/me`, `PATCH /auth/change-password` |
| **Categories** | `GET /categories`, `GET /categories/:id`, `POST /categories` *(Admin)*, `PATCH /categories/:id` *(Admin)*, `DELETE /categories/:id` *(Admin)* |
| **Products** | `GET /products`, `GET /products/:id`, `POST /products` *(Admin)*, `PATCH /products/:id` *(Admin)*, `DELETE /products/:id` *(Admin)*, `POST /products/:id/reviews` *(Auth)* |
| **Cart** | `GET /cart`, `POST /cart`, `PATCH /cart/:id`, `DELETE /cart/:id` |
| **Wishlist** | `GET /wishlist`, `POST /wishlist`, `POST /wishlist/:id/move-to-cart`, `DELETE /wishlist/:id` |
| **Orders** | `POST /orders`, `GET /orders/my`, `GET /orders` *(Admin)*, `GET /orders/:id`, `PATCH /orders/:id/status` *(Admin)* |
| **Admin** | `GET /admin/stats`, `GET /admin/users`, `GET /admin/users/:id` |

---

## Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/JyotDhamelia/ShopSwift.git
cd ShopSwift
```

### 2. Configure & Start Backend (`backend/`)
```bash
cd backend
npm install
cp .env.example .env
```
Fill in `DATABASE_URL` (Neon PostgreSQL), `JWT_SECRET`, `CLOUDINARY_*` keys, and `ALLOWED_ORIGINS="http://localhost:3000,http://localhost:3001"` inside `backend/.env`, then run:
```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
npm start
```
The API runs at `http://localhost:5000/api/v1`.

**Seeded Demo Credentials:**
- **Admin:** `admin@shopswift.com` / `Admin@123`
- **Customer:** `customer@shopswift.com` / `Customer@123`

### 3. Start User Storefront (`user/`)
```bash
cd user
npm install
cp .env.example .env.local
npm start
```
Runs at `http://localhost:3000`.

### 4. Start Admin Panel (`admin/`)
```bash
cd admin
npm install
cp .env.example .env.local
npm start
```
Runs at `http://localhost:3001` (or next available port).

---

## Deployment

- **Backend (Render):** Connect repo with Root Directory `backend`, Build Command `npm install && npx prisma generate && npx prisma db push`, Start Command `npm start`, Health Check `/api/v1/health`, and configure env vars (`DATABASE_URL`, `JWT_SECRET`, `CLOUDINARY_*`, `ALLOWED_ORIGINS`).
- **Frontends (Vercel):** Deploy `user/` and `admin/` as separate Vercel projects with `REACT_APP_API_URL=https://<your-render-service>.onrender.com/api/v1`.

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
