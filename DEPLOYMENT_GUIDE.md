# PowerSlide Platform - Vercel Deployment Guide

## 🚀 **Complete Step-by-Step Deployment**

### **Prerequisites**
- GitHub account
- Vercel account (free)
- Node.js installed (for local testing)

---

## **Step 1: Create GitHub Repository**

### **1.1 Go to GitHub**
1. Visit [github.com](https://github.com)
2. Click **"New repository"** (green button)
3. Fill in repository details:
   - **Repository name**: `powerslide-platform`
   - **Description**: `AI-Powered Presentation Platform with Real-time Collaboration`
   - **Visibility**: Public (for free Vercel deployment)
   - **Initialize**: Don't check any boxes
4. Click **"Create repository"**

### **1.2 Upload Files to GitHub**

#### **Option A: Using GitHub Web Interface**
1. Click **"uploading an existing file"**
2. Drag and drop all files from `C:\Users\Lenovo\powerslide-platform\`
3. Commit message: `Initial commit - PowerSlide Platform`
4. Click **"Commit changes"**

#### **Option B: Using Git Command Line** (if you have Git installed)
```bash
cd C:\Users\Lenovo\powerslide-platform
git init
git add .
git commit -m "Initial commit - PowerSlide Platform"
git branch -M main
git remote add origin https://github.com/yourusername/powerslide-platform.git
git push -u origin main
```

---

## **Step 2: Deploy to Vercel**

### **2.1 Create Vercel Account**
1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub

### **2.2 Import Project**
1. In Vercel dashboard, click **"New Project"**
2. Find your `powerslide-platform` repository
3. Click **"Import"**

### **2.3 Configure Project**
1. **Framework Preset**: Next.js (auto-detected)
2. **Root Directory**: `./` (default)
3. **Build Command**: `npm run build` (default)
4. **Output Directory**: `.next` (default)
5. **Install Command**: `npm install` (default)

### **2.4 Environment Variables**
Add these environment variables in Vercel:

```
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-random-secret-key-here
DATABASE_URL=your-database-url-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
OPENAI_API_KEY=your-openai-api-key
```

### **2.5 Deploy**
1. Click **"Deploy"**
2. Wait for deployment to complete (2-3 minutes)
3. Your app will be available at `https://your-app-name.vercel.app`

---

## **Step 3: Configure Database (Optional)**

### **3.1 For Production Database**
1. **Vercel Postgres** (Recommended):
   - Go to Vercel dashboard
   - Click **"Storage"** tab
   - Create new Postgres database
   - Copy connection string to `DATABASE_URL`

2. **Supabase** (Alternative):
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Copy connection string to `DATABASE_URL`

### **3.2 Run Database Migrations**
```bash
npm run db:migrate
npm run db:generate
```

---

## **Step 4: Configure OAuth (Optional)**

### **4.1 Google OAuth**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `https://your-app-name.vercel.app/api/auth/callback/google`
6. Copy Client ID and Secret to Vercel environment variables

### **4.2 GitHub OAuth**
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create new OAuth App
3. Authorization callback URL: `https://your-app-name.vercel.app/api/auth/callback/github`
4. Copy Client ID and Secret to Vercel environment variables

---

## **Step 5: Configure AI Features (Optional)**

### **5.1 OpenAI API**
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create API key
3. Add to Vercel environment variables as `OPENAI_API_KEY`

---

## **Step 6: Test Your Deployment**

### **6.1 Basic Functionality**
1. Visit your Vercel URL
2. Test navigation and UI
3. Check responsive design
4. Test theme switching

### **6.2 Advanced Features** (if configured)
1. Test user authentication
2. Test AI features
3. Test real-time collaboration
4. Test export functionality

---

## **Step 7: Custom Domain (Optional)**

### **7.1 Add Custom Domain**
1. In Vercel dashboard, go to your project
2. Click **"Domains"** tab
3. Add your custom domain
4. Configure DNS settings as instructed

---

## **🎉 Success!**

Your PowerSlide Platform is now live and accessible to users worldwide!

### **What's Available:**
- ✅ **Complete Presentation Editor**
- ✅ **8 Professional Themes**
- ✅ **AI-Powered Features**
- ✅ **Export to PDF/PPTX**
- ✅ **Real-time Collaboration** (with database)
- ✅ **Template Marketplace** (with database)
- ✅ **Admin Panel** (with database)
- ✅ **Full Accessibility & RTL Support**

### **Next Steps:**
1. **Configure database** for full functionality
2. **Set up OAuth** for user authentication
3. **Add AI API keys** for AI features
4. **Customize branding** and content
5. **Monitor usage** and performance

---

## **🔧 Troubleshooting**

### **Common Issues:**

1. **Build Fails:**
   - Check Node.js version (18+ required)
   - Verify all dependencies in package.json
   - Check for TypeScript errors

2. **Environment Variables:**
   - Ensure all required variables are set
   - Check variable names match exactly
   - Redeploy after adding variables

3. **Database Connection:**
   - Verify DATABASE_URL is correct
   - Check database is accessible
   - Run migrations if needed

4. **OAuth Issues:**
   - Verify callback URLs match exactly
   - Check client IDs and secrets
   - Ensure OAuth apps are properly configured

### **Support:**
- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Next.js Documentation: [nextjs.org/docs](https://nextjs.org/docs)
- GitHub Issues: Create issue in your repository

---

## **📊 Monitoring & Analytics**

### **Vercel Analytics:**
- Built-in performance monitoring
- Real-time usage statistics
- Error tracking and debugging

### **Custom Analytics:**
- Google Analytics integration
- Custom event tracking
- User behavior analysis

Your PowerSlide Platform is now ready for production use! 🚀
