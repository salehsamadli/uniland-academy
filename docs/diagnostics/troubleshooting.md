# Troubleshooting Guide

## Common Issues

### Port Conflicts
**Problem**: Port 8087 or 8089 already in use
**Solution**:
```bash
# Check what's using the port
netstat -ano | findstr :8087
netstat -ano | findstr :8089

# Kill process if needed
taskkill /PID <process_id> /F

# Or change ports in environment files
```

### Database Connection Issues
**Problem**: Cannot connect to PostgreSQL
**Solutions**:
1. Ensure Docker is running: `docker ps`
2. Start infrastructure: `npm run infra:up`
3. Check database URL in `.env`
4. Reset database: `npm run db:setup`

### JWT Token Issues
**Problem**: Token authentication fails
**Solutions**:
1. Check JWT secrets in API `.env`
2. Clear browser cookies and localStorage
3. Restart API server
4. Verify token expiration settings

### CORS Errors
**Problem**: Cross-origin requests blocked
**Solutions**:
1. Check `CORS_ORIGIN` in API `.env`
2. Ensure web app URL matches CORS config
3. Restart API server after changes

### Build Failures
**Problem**: npm run build fails
**Solutions**:
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Check Node.js version compatibility
3. Update dependencies: `npm update`
4. Check for TypeScript errors

### Prisma Issues
**Problem**: Prisma client errors
**Solutions**:
```bash
# Regenerate client
cd api && npx prisma generate

# Reset database
npx prisma db push --force-reset

# Reseed data
npx prisma db seed
```

## Environment Setup Issues

### Windows PowerShell
If you get execution policy errors:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### IntelliJ IDEA Setup
1. Install Node.js plugin
2. Set Node.js interpreter path
3. Create run configurations:
   - Name: "API Dev", Script: `cd api && npm run start:dev`
   - Name: "Web Dev", Script: `cd web && npm run dev`
   - Name: "Full Dev", Script: `npm run dev`