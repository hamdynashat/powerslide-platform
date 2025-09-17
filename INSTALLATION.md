# PowerSlide Platform - Installation Guide

This guide will help you set up PowerSlide Platform on your local development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **PostgreSQL 14+** - [Download here](https://www.postgresql.org/download/)
- **Redis 6+** - [Download here](https://redis.io/download)
- **Git** - [Download here](https://git-scm.com/)

### Optional but Recommended
- **Docker** - [Download here](https://www.docker.com/)
- **VS Code** - [Download here](https://code.visualstudio.com/)
- **Postman** - [Download here](https://www.postman.com/)

## Quick Start (Automated Setup)

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/powerslide-platform.git
   cd powerslide-platform
   ```

2. **Run the setup script**
   ```bash
   chmod +x scripts/setup.sh
   ./scripts/setup.sh
   ```

3. **Update environment variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Manual Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Database

1. **Create PostgreSQL database**
   ```sql
   CREATE DATABASE powerslide_platform;
   CREATE USER powerslide_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE powerslide_platform TO powerslide_user;
   ```

2. **Run database migrations**
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

3. **Seed the database**
   ```bash
   npx prisma db seed
   ```

### Step 3: Set Up Redis

1. **Start Redis server**
   ```bash
   redis-server
   ```

2. **Verify Redis is running**
   ```bash
   redis-cli ping
   # Should return: PONG
   ```

### Step 4: Configure Environment Variables

1. **Copy environment template**
   ```bash
   cp env.example .env.local
   ```

2. **Update .env.local with your configuration**
   ```env
   # Database
   DATABASE_URL="postgresql://powerslide_user:your_password@localhost:5432/powerslide_platform"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # OAuth Providers (Optional for development)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   
   # AI Services (Optional for development)
   OPENAI_API_KEY="your-openai-api-key"
   REPLICATE_API_TOKEN="your-replicate-api-token"
   
   # File Storage (Optional for development)
   AWS_ACCESS_KEY_ID="your-aws-access-key"
   AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
   AWS_REGION="us-east-1"
   AWS_S3_BUCKET="powerslide-media"
   
   # Redis
   REDIS_URL="redis://localhost:6379"
   ```

### Step 5: Start Development Server

```bash
npm run dev
```

## Docker Setup (Alternative)

If you prefer using Docker:

1. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     postgres:
       image: postgres:14
       environment:
         POSTGRES_DB: powerslide_platform
         POSTGRES_USER: powerslide_user
         POSTGRES_PASSWORD: your_password
       ports:
         - "5432:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data
   
     redis:
       image: redis:6-alpine
       ports:
         - "6379:6379"
   
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - DATABASE_URL=postgresql://powerslide_user:your_password@postgres:5432/powerslide_platform
         - REDIS_URL=redis://redis:6379
       depends_on:
         - postgres
         - redis
   
   volumes:
     postgres_data:
   ```

2. **Start services**
   ```bash
   docker-compose up -d
   ```

3. **Run migrations**
   ```bash
   docker-compose exec app npx prisma migrate dev
   docker-compose exec app npx prisma db seed
   ```

## Verification

After setup, verify everything is working:

1. **Check database connection**
   ```bash
   npx prisma studio
   ```

2. **Check Redis connection**
   ```bash
   redis-cli ping
   ```

3. **Run tests**
   ```bash
   npm run test
   ```

4. **Check linting**
   ```bash
   npm run lint
   ```

## Troubleshooting

### Common Issues

#### Database Connection Error
```
Error: P1001: Can't reach database server
```
**Solution**: Ensure PostgreSQL is running and the connection string is correct.

#### Redis Connection Error
```
Error: Redis connection failed
```
**Solution**: Ensure Redis is running on the correct port.

#### Port Already in Use
```
Error: Port 3000 is already in use
```
**Solution**: Kill the process using port 3000 or change the port in package.json.

#### Missing Environment Variables
```
Error: Missing required environment variable
```
**Solution**: Ensure all required environment variables are set in .env.local.

### Development Tips

1. **Use Prisma Studio** to inspect your database
   ```bash
   npx prisma studio
   ```

2. **Check logs** for debugging
   ```bash
   npm run dev -- --verbose
   ```

3. **Reset database** if needed
   ```bash
   npx prisma migrate reset
   ```

4. **Generate Prisma client** after schema changes
   ```bash
   npx prisma generate
   ```

## Next Steps

Once you have the development environment running:

1. **Explore the codebase** - Start with `/src/app/page.tsx`
2. **Read the documentation** - Check out `/docs` folder
3. **Run the tests** - `npm run test`
4. **Start developing** - Create your first feature!

## Getting Help

If you encounter issues:

1. **Check the logs** - Look for error messages in the console
2. **Search issues** - Check GitHub issues for similar problems
3. **Ask for help** - Create a new issue with detailed information
4. **Join Discord** - Get help from the community

## Production Deployment

For production deployment, see the [DEPLOYMENT.md](DEPLOYMENT.md) guide.

---

Happy coding! 🚀
