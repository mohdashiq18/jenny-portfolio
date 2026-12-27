# Data Analyst Portfolio & Dynamic Admin CMS (Next.js + MongoDB)

A complete, production-ready, full-stack **Data Analyst Portfolio Website** built with **Next.js (App Router)**, **MongoDB (Mongoose)**, **Tailwind CSS**, **Framer Motion**, **Recharts**, **Axios**, and **JWT Authentication**. Every section on the public portfolio can be customized dynamically from `/admin` without editing code.

---

## Folder Structure

```text
jenny/
├── public/
│   └── uploads/                     # Local fallback storage for uploaded images & Resume PDF
├── scripts/
│   └── seed.js                      # Seeds sample Data Analyst case studies, skills, & admin user
├── src/
│   ├── app/
│   │   ├── admin/page.js            # Protected Admin CMS Dashboard (/admin)
│   │   ├── api/
│   │   │   ├── auth/                # login, logout, me (JWT + bcryptjs)
│   │   │   ├── certifications/      # GET, POST, PUT, DELETE
│   │   │   ├── experiences/         # GET, POST, PUT, DELETE
│   │   │   ├── messages/            # GET, POST, PATCH (read/unread), DELETE
│   │   │   ├── portfolio/           # Aggregated public portfolio endpoint
│   │   │   ├── profile/             # GET, PUT
│   │   │   ├── projects/            # GET, POST, PUT, DELETE, /reorder
│   │   │   ├── skills/              # GET, POST, PUT, DELETE
│   │   │   └── upload/              # Multipart upload (Cloudinary or local /public/uploads)
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js                  # Public Data Analyst Portfolio (/)
│   ├── components/
│   │   ├── admin/                   # AdminLogin, AdminDashboard, CRUD managers & Inbox
│   │   ├── CaseStudyModal.jsx       # Detailed Case Study modal with metrics & embeds
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioClient.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SkillsSection.jsx        # Categorized skills + Recharts Radar/Bar charts
│   │   └── ThemeProvider.jsx        # Dark / Light mode toggle
│   ├── lib/
│   │   ├── apiClient.js             # Axios instance with Bearer token interceptor
│   │   ├── auth.js                  # JWT sign/verify & requireAdmin middleware
│   │   └── mongodb.js               # Cached Mongoose connection
│   └── models/                      # User, Profile, Project, Skill, Experience, Certification, Message
├── .env.example
├── next.config.mjs
├── package.json
└── tailwind.config.js
```

---

## Step-by-Step Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Update `.env.local`:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/data_analyst_portfolio
JWT_SECRET=your-strong-random-secret-key

# Optional: Leave blank to store uploads locally in /public/uploads
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Optional: Default Admin Seed Credentials
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=Admin@123
```

### 3. Start MongoDB
Make sure MongoDB is running locally (e.g., `brew services start mongodb-community` on macOS, or use a MongoDB Atlas URI in `MONGODB_URI`).

### 4. Seed the Database
Populate sample Data Analysis case studies, skills, experience, certifications, messages, and the default admin user:
```bash
npm run seed
```

Default Admin Credentials:
- **Email:** `admin@portfolio.com`
- **Password:** `Admin@123`

### 5. Run the Development Server
```bash
npm run dev
```

- **Public Portfolio:** [http://localhost:3000](http://localhost:3000)
- **Admin Dashboard:** [http://localhost:3000/admin](http://localhost:3000/admin)

