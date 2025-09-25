#!/bin/bash

# UniLand Academy Development Bootstrap Script
# This script sets up the complete development environment

echo "🚀 UniLand Academy Development Bootstrap"
echo "========================================"

# Check prerequisites
echo "📋 Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version must be 18+. Current version: $(node --version)"
    exit 1
fi

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check Docker Compose
if ! command -v docker compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install API dependencies
echo "📦 Installing API dependencies..."
cd api
npm install
cd ..

# Install Web dependencies
echo "📦 Installing Web dependencies..."
cd web
npm install
cd ..

# Start infrastructure
echo "🐳 Starting Docker infrastructure..."
docker compose -f infra/compose.dev.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Setup database
echo "🗄️ Setting up database..."
cd api
npm run db:push
npm run db:seed
cd ..

echo ""
echo "🎉 Bootstrap completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Start development servers: npm run dev"
echo "2. Open API: http://localhost:8087"
echo "3. Open Web: http://localhost:8089"
echo "4. Open Swagger: http://localhost:8087/api/docs"
echo ""
echo "👥 Demo accounts:"
echo "- Admin: admin@uniland.az / AdminPassword123!"
echo "- Teacher: teacher1@uniland.az / TeacherPass123!"
echo "- Student: student1@uniland.az / StudentPass123!"
echo ""
echo "📚 Documentation:"
echo "- API: docs/API.md"
echo "- Deployment: docs/DEPLOYMENT.md"
echo "- Troubleshooting: docs/diagnostics/troubleshooting.md"