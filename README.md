# IonCore Energy Website

A minimal, research-focused website for IonCore Energy Inc., featuring an interactive 3D Earth intro, contact form with email notifications, SEO optimization, and analytics.

## Features

- 🌍 **3D Earth Intro** - Interactive globe with atmospheric effects
- 📧 **Contact Form** - Email notifications via Resend API
- 🔍 **SEO Optimized** - Meta tags, Open Graph, sitemap, robots.txt
- 📊 **Analytics** - Vercel Analytics for visitor tracking
- ♿ **Accessible** - Semantic HTML and ARIA labels
- 📱 **Responsive** - Mobile-first design

## Getting Started

### 1. Environment Variables

Copy `.env.example` to `.env.local` and add your Resend API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=onboarding@resend.dev
RESEND_TO_EMAIL=your-email@example.com
```

Get your Resend API key from: https://resend.com/api-keys

### 2. Install Dependencies

```bash
npm install
```

### 3. Running the Development Server

**Normal start:**
```bash
npm run dev
```

**If you encounter a lock error:**
```bash
npm run dev:clean
```

This cleans up any stuck processes and cache before starting.

**To stop the server properly:**
- Press `Ctrl+C` in the terminal
- Wait for the process to fully terminate before closing the terminal

### Common Issues

**Lock Error (`Unable to acquire lock`)**
- This happens when a previous dev server didn't shut down properly
- Solution: Run `npm run dev:clean` instead of `npm run dev`
- Or manually run: `npm run clean` then `npm run dev`

**Port Already in Use**
- Make sure only one instance of `npm run dev` is running
- Check Task Manager for any stuck `node.exe` processes

### Available Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run dev:clean` - Clean and start dev server
- `npm run clean` - Remove stuck processes and cache
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
  app/
    page.tsx              # Home page with hero and research grid
    about/                # About page
    technology/           # Research & Technology page
    contact/              # Contact page with form
    api/
      contact/route.ts    # Contact form API endpoint
    sitemap.ts            # Dynamic sitemap
    robots.ts             # Robots.txt
    layout.tsx            # Root layout with SEO & Analytics
  components/
    ThreeIntro.tsx        # 3D Earth intro animation
    Navbar.tsx            # Navigation bar
    Footer.tsx            # Footer component
```

## Deployment

### Deploy to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and import your repository

3. Add Environment Variables in Vercel:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `RESEND_TO_EMAIL`

4. Deploy!

### SEO Setup (After Deployment)

1. **Google Search Console**: Add your domain and submit sitemap:
   - Sitemap URL: `https://yourdomain.com/sitemap.xml`

2. **Analytics**: Check Vercel Dashboard → Analytics tab

## Design Philosophy

- **Minimal & Clean**: White background, dark green accents (#047857)
- **Research-Focused**: Founder-oriented aesthetic
- **Editorial Layout**: 900px max-width for content pages
- **Card-Based Home**: Modern grid layout for research areas

## Technologies

- **Next.js 16.1.6** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **Three.js** - 3D graphics (@react-three/fiber)
- **GSAP** - Animations
- **Resend** - Email API
- **Vercel Analytics** - Web analytics

## Security

- ✅ API keys stored in environment variables (not in code)
- ✅ `.env.local` in `.gitignore` (never committed)
- ✅ Form validation on both client and server
- ✅ Email regex validation

## License

Private - IonCore Energy Inc.
