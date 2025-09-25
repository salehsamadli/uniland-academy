# UniLand Academy Development Bootstrap (PowerShell)
# This script sets up the complete development environment

Write-Host "🚀 UniLand Academy Development Bootstrap" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

# Check prerequisites
Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow

# Check Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

$nodeVersion = (node --version).Substring(1).Split('.')[0]
if ([int]$nodeVersion -lt 18) {
    Write-Host "❌ Node.js version must be 18+. Current version: $(node --version)" -ForegroundColor Red
    exit 1
}

# Check Docker
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Docker is not installed. Please install Docker first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Prerequisites check passed" -ForegroundColor Green

# Install root dependencies
Write-Host "📦 Installing root dependencies..." -ForegroundColor Yellow
npm install

# Install API dependencies
Write-Host "📦 Installing API dependencies..." -ForegroundColor Yellow
cd api
npm install
cd ..

# Install Web dependencies
Write-Host "📦 Installing Web dependencies..." -ForegroundColor Yellow
cd web
npm install
cd ..

# Start infrastructure
Write-Host "🐳 Starting Docker infrastructure..." -ForegroundColor Yellow
docker compose -f infra/compose.dev.yml up -d

# Wait for services to be ready
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Setup database
Write-Host "🗄️ Setting up database..." -ForegroundColor Yellow
cd api
npm run db:push
npm run db:seed
cd ..

Write-Host ""
Write-Host "🎉 Bootstrap completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start development servers: npm run dev"
Write-Host "2. Open API: http://localhost:8087"
Write-Host "3. Open Web: http://localhost:8089"
Write-Host "4. Open Swagger: http://localhost:8087/api/docs"
Write-Host ""
Write-Host "👥 Demo accounts:" -ForegroundColor Cyan
Write-Host "- Admin: admin@uniland.az / AdminPassword123!"
Write-Host "- Teacher: teacher1@uniland.az / TeacherPass123!"
Write-Host "- Student: student1@uniland.az / StudentPass123!"
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "- API: docs/API.md"
Write-Host "- Deployment: docs/DEPLOYMENT.md"
Write-Host "- Troubleshooting: docs/diagnostics/troubleshooting.md"