# Deployment Guide

## Development Environment

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

### Quick Setup
```bash
# 1. Clone repository
git clone https://github.com/salehsamadli/uniland-academy.git
cd uniland-academy

# 2. Install all dependencies
npm run install:all

# 3. Start infrastructure
npm run infra:up

# 4. Setup database
npm run db:setup

# 5. Start development
npm run dev
```

### Port Configuration
- API: http://localhost:8087
- Web: http://localhost:8089
- PostgreSQL: localhost:5432
- Redis: localhost:6379
- MailHog Web: http://localhost:8025

## Production Deployment

### Environment Variables

#### API (.env)
```env
NODE_ENV=production
PORT=8087
DATABASE_URL=postgresql://username:password@host:5432/database
REDIS_URL=redis://host:6379
JWT_SECRET=your-super-secure-jwt-secret-256-bit
JWT_REFRESH_SECRET=your-super-secure-refresh-secret-256-bit
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_FROM=no-reply@uniland.az
CORS_ORIGIN=https://yourdomain.com
```

#### Web (.env.local)
```env
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
NEXT_PUBLIC_PRIMARY_COLOR=#083335
NEXT_PUBLIC_ACCENT_COLOR=#2BB4A6
NEXT_PUBLIC_BYPASS_MIDDLEWARE=false
```

### Docker Production Setup

#### 1. Build Images
```bash
# API
docker build -t uniland-api ./api

# Web
docker build -t uniland-web ./web
```

#### 2. Production Compose
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: uniland_prod
      POSTGRES_USER: uniland
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: unless-stopped

  api:
    image: uniland-api
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://uniland:${POSTGRES_PASSWORD}@postgres:5432/uniland_prod
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis
    restart: unless-stopped

  web:
    image: uniland-web
    environment:
      - NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - api
      - web
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

### Cloud Deployment Options

#### Vercel (Web) + Railway (API)
1. **Web on Vercel**:
   - Connect GitHub repository
   - Set build command: `cd web && npm run build`
   - Set environment variables
   - Deploy from `main` branch

2. **API on Railway**:
   - Connect GitHub repository
   - Set start command: `cd api && npm run start:prod`
   - Add PostgreSQL and Redis services
   - Set environment variables

#### AWS ECS/EKS
- Use container images built above
- Configure ALB for load balancing
- Set up RDS PostgreSQL and ElastiCache Redis
- Configure auto-scaling policies

#### DigitalOcean App Platform
- Connect GitHub repository
- Configure build and run commands
- Add managed PostgreSQL and Redis
- Set custom domains and SSL

### Database Migration

#### Production Database Setup
```bash
# 1. Generate Prisma client
npx prisma generate

# 2. Apply schema changes
npx prisma db push

# 3. Seed initial data (optional)
npx prisma db seed
```

#### Backup Strategy
```bash
# Daily backup script
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Restore from backup
psql $DATABASE_URL < backup-20250126.sql
```

### Monitoring & Logging

#### Application Logs
- API: Use Winston or similar for structured logging
- Web: Next.js built-in logging + custom error boundaries

#### Health Checks
- API: `/api/health` endpoint
- Database: Connection pool monitoring
- Redis: Connection status

#### Metrics
- Response times
- Error rates
- User activity
- Resource usage

### Security Considerations

#### SSL/TLS
- Use Let's Encrypt for free SSL certificates
- Configure HTTPS redirects
- Set secure headers

#### Database Security
- Use connection pooling
- Enable SSL connections
- Regular security updates

#### Application Security
- JWT token expiration
- Rate limiting
- Input validation
- CORS configuration

### Performance Optimization

#### API Optimization
- Database query optimization
- Redis caching strategy
- Connection pooling
- Response compression

#### Web Optimization
- Next.js optimization
- Image optimization
- Code splitting
- CDN usage

### Scaling Strategies

#### Horizontal Scaling
- Multiple API instances behind load balancer
- Database read replicas
- Redis clustering

#### Vertical Scaling
- Increase container resources
- Database performance tuning
- Memory optimization

## Development vs Production

| Feature | Development | Production |
|---------|-------------|------------|
| Database | Local PostgreSQL | Managed PostgreSQL |
| Redis | Local Redis | Managed Redis |
| Email | MailHog | Real SMTP |
| SSL | HTTP | HTTPS |
| Logs | Console | Structured logs |
| Error Handling | Detailed errors | Generic errors |
| Performance | Debug mode | Optimized build |