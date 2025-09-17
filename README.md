# PowerSlide Platform

A comprehensive AI-powered presentation platform with real-time collaboration, professional templates, and advanced export capabilities.

## Features

### 🚀 Core Features
- **AI-Powered Generation**: Create presentations from text prompts using advanced AI
- **Real-time Collaboration**: Work together with live editing and instant synchronization
- **Professional Templates**: Hundreds of beautiful templates inspired by top design agencies
- **Multiple Export Formats**: PDF, PowerPoint, PNG, MP4, and HTML
- **WYSIWYG Editor**: Intuitive drag-and-drop slide editor with precise controls
- **Template Marketplace**: Share and discover community-created templates

### 🎨 Design & Customization
- **8 Professional Themes**: Gamma Pro, Canva Modern, Pitch Deck, Tech Startup, Neon Future, Glassmorphism, Gradient Wave, Cyberpunk
- **Advanced Typography**: Multiple font families with full customization
- **Color Palettes**: Smart color suggestions and accessibility checking
- **Animations**: Smooth transitions and element animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🤖 AI Capabilities
- **Deck Generation**: Transform any text into a complete presentation
- **Content Enhancement**: Improve, rewrite, and optimize existing content
- **Image Generation**: Create custom visuals with AI
- **Smart Suggestions**: Layout optimization and design recommendations
- **Multi-language Support**: Generate content in multiple languages

### 👥 Collaboration
- **Real-time Editing**: See changes as they happen
- **Comments & Feedback**: Threaded discussions on slides and elements
- **Version History**: Track changes and restore previous versions
- **Permissions**: Granular control over who can view, edit, or share
- **Presence Indicators**: See who's working on what

### 📤 Export & Sharing
- **High-Quality PDF**: Print-ready presentations with speaker notes
- **PowerPoint Compatible**: Full .pptx export with animations
- **Image Sets**: Individual slide images in multiple resolutions
- **Video Export**: MP4 with custom timing and transitions
- **Web Presentations**: Interactive HTML with navigation
- **Public Sharing**: Share via link with customizable permissions

### ♿ Accessibility & Internationalization
- **WCAG 2.1 AA Compliant**: Full accessibility support
- **RTL Support**: Complete right-to-left layout for Arabic
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Optimized for assistive technologies
- **High Contrast Mode**: Enhanced visibility options
- **Multi-language UI**: English and Arabic with more coming

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Konva.js** - 2D canvas library for slide editor
- **Slate.js** - Rich text editor
- **Framer Motion** - Smooth animations
- **React Hook Form** - Form management
- **Zustand** - State management

### Backend
- **Node.js** - Runtime environment
- **Next.js API Routes** - Serverless functions
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **Redis** - Caching and queues
- **WebSockets** - Real-time communication
- **Yjs** - Conflict-free replicated data types

### AI & External Services
- **OpenAI GPT-4** - Content generation
- **Replicate** - Image generation
- **AWS S3** - File storage
- **Cloudinary** - Image optimization
- **SendGrid** - Email delivery

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Unit testing
- **Playwright** - E2E testing
- **Storybook** - Component development
- **GitHub Actions** - CI/CD

## Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/powerslide-platform.git
   cd powerslide-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/powerslide_platform"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   
   # OAuth Providers
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   
   # AI Services
   OPENAI_API_KEY="your-openai-api-key"
   REPLICATE_API_TOKEN="your-replicate-api-token"
   
   # File Storage
   AWS_ACCESS_KEY_ID="your-aws-access-key"
   AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
   AWS_REGION="us-east-1"
   AWS_S3_BUCKET="powerslide-media"
   
   # Redis
   REDIS_URL="redis://localhost:6379"
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── editor/            # Editor pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── dashboard/        # Dashboard-specific components
│   ├── editor/           # Editor-specific components
│   ├── landing/          # Landing page components
│   └── providers.tsx     # Context providers
├── lib/                  # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Database client
│   ├── utils.ts          # Utility functions
│   └── i18n.ts           # Internationalization
├── types/                # TypeScript type definitions
├── hooks/                # Custom React hooks
├── utils/                # Utility functions
└── styles/               # CSS and styling
```

## API Documentation

### Authentication Endpoints
- `POST /api/auth/signin` - Sign in with credentials
- `POST /api/auth/signup` - Create new account
- `GET /api/auth/session` - Get current session
- `POST /api/auth/signout` - Sign out

### Presentation Endpoints
- `GET /api/presentations` - List user presentations
- `POST /api/presentations` - Create new presentation
- `GET /api/presentations/[id]` - Get presentation details
- `PUT /api/presentations/[id]` - Update presentation
- `DELETE /api/presentations/[id]` - Delete presentation
- `POST /api/presentations/[id]/share` - Share presentation
- `POST /api/presentations/[id]/export` - Export presentation

### AI Endpoints
- `POST /api/ai/generate-deck` - Generate presentation from prompt
- `POST /api/ai/generate-image` - Generate image from prompt
- `POST /api/ai/rewrite-text` - Rewrite text content
- `GET /api/ai/jobs/[id]` - Get AI job status

### Collaboration Endpoints
- `POST /api/collaborations` - Invite collaborators
- `PUT /api/collaborations/[id]` - Update permissions
- `DELETE /api/collaborations/[id]` - Remove collaborator
- `GET /api/collaborations/[id]/presence` - Get presence data

## Development

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# All tests
npm run test:all
```

### Code Quality
```bash
# Lint code
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### Database Management
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# View database
npx prisma studio
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Docker
```bash
# Build image
docker build -t powerslide-platform .

# Run container
docker run -p 3000:3000 powerslide-platform
```

### Manual Deployment
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Set up reverse proxy (nginx/Apache)
4. Configure SSL certificate

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure accessibility compliance
- Test with multiple browsers

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- 📧 Email: support@powerslide.com
- 💬 Discord: [Join our community](https://discord.gg/powerslide)
- 📖 Documentation: [docs.powerslide.com](https://docs.powerslide.com)
- 🐛 Issues: [GitHub Issues](https://github.com/your-org/powerslide-platform/issues)

## Roadmap

### Q1 2024
- [ ] Mobile app (React Native)
- [ ] Advanced animation editor
- [ ] Voice-to-slide generation
- [ ] Advanced analytics dashboard

### Q2 2024
- [ ] Team workspaces
- [ ] Advanced AI models
- [ ] Plugin system
- [ ] White-label solutions

### Q3 2024
- [ ] Offline mode
- [ ] Advanced collaboration features
- [ ] Enterprise SSO
- [ ] API rate limiting

## Acknowledgments

- Design inspiration from Gamma AI, Canva, and Pitch.com
- Open source libraries and frameworks
- Community contributors and feedback
- Beta testers and early adopters

---

Made with ❤️ by the PowerSlide Team
