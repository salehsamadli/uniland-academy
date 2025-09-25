# UniLand Academy

A comprehensive exam preparation platform built with modern technologies.

## 🚀 Tech Stack

- **Backend**: NestJS + Prisma + PostgreSQL
- **Frontend**: Next.js 15 + Tailwind CSS
- **Infrastructure**: Docker Compose (PostgreSQL, Redis, MailHog)
- **Authentication**: JWT with role-based access control

## 📋 Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- Git

## 🛠️ Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/salehsamadli/uniland-academy.git
cd uniland-academy
```

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Start Infrastructure
```bash
npm run infra:up
```

### 4. Setup Database
```bash
npm run db:setup
```

### 5. Start Development Servers
```bash
npm run dev
```

This will start:
- API Server: http://localhost:8087
- Web App: http://localhost:8089
- Swagger Docs: http://localhost:8087/api/docs

## 👥 Demo Accounts

### Admin
- **Email**: admin@uniland.az
- **Password**: AdminPassword123!
- **Access**: /admin

### Teacher
- **Email**: teacher1@uniland.az
- **Password**: TeacherPass123!
- **Access**: /teacher

### Student
- **Email**: student1@uniland.az
- **Password**: StudentPass123!
- **Access**: / (homepage)

## 🎯 Features

- **Multi-role Authentication** (Admin, Teacher, Student)
- **Course Management** with video lessons
- **Exam System** with real-time scoring
- **Payment Integration** (mock implementation)
- **Admin Dashboard** with KPIs and analytics
- **Responsive UI** in Azerbaijani language
- **Real-time Updates** and notifications

## 🔧 Development

### Environment Files

Create `.env` files from examples:
```bash
# API
cp api/.env.example api/.env

# Web
cp web/.env.local.example web/.env.local
```

### Available Scripts

```bash
npm run dev              # Start both API and Web in development
npm run dev:api          # Start only API server
npm run dev:web          # Start only Web server
npm run build            # Build both applications
npm run lint             # Lint both applications
npm run db:setup         # Reset and seed database
npm run infra:up         # Start Docker services
npm run infra:down       # Stop Docker services
```

### IntelliJ IDEA Setup

1. Open project in IntelliJ IDEA
2. Install Node.js plugin if not available
3. Create Run Configurations:
   - **API Development**: `cd api && npm run start:dev`
   - **Web Development**: `cd web && npm run dev`
   - **Full Development**: `npm run dev`

Or use the compound configuration to run both simultaneously.

## 🗄️ Database

The application uses PostgreSQL with Prisma ORM. The database includes:

- User management with roles
- Course and lesson structure
- Exam system with questions and attempts
- Subscription management
- Admin analytics

## 🔒 Security

- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcrypt
- CORS protection
- Helmet security headers
- Rate limiting

## 🌐 Deployment

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for production deployment instructions.

## 📖 API Documentation

Interactive API documentation is available at:
- Development: http://localhost:8087/api/docs
- Production: https://api.uniland.az/api/docs

## 🛟 Troubleshooting

See [docs/diagnostics/](./docs/diagnostics/) for common issues and solutions.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support, email info@uniland.az or create an issue on GitHub.