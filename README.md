# Modern Portfolio Website

A clean, performant, and fully responsive portfolio website built with Next.js 15, React 19, and Tailwind CSS. Features real-time Discord and Spotify integration via Lanyard API, smooth animations, and a modern dock-style navigation.

## Features

- Modern, minimalist design with dark/light theme support
- Real-time Discord status and activity display
- Live Spotify playback integration with progress tracking
- Smooth scroll animations powered by Lenis
- Responsive dock navigation with animated tooltips
- Blog system with Markdown support
- Project showcase with detailed case studies
- Fully responsive across all devices
- Optimized performance with Next.js App Router
- Type-safe with TypeScript

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS
- **Animations**: Motion (Framer Motion)
- **Theme**: next-themes
- **Smooth Scroll**: Lenis
- **Icons**: React Icons, Lucide React, Devicon
- **Markdown**: react-markdown with remark-gfm
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Discord account (for Lanyard integration)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Discord User ID:

```env
NEXT_PUBLIC_DISCORD_USER_ID=your_discord_user_id_here
```

To get your Discord User ID:
1. Enable Developer Mode in Discord (User Settings > Advanced > Developer Mode)
2. Right-click your profile and select "Copy User ID"

4. Join the Lanyard Discord server:

Join https://discord.gg/lanyard and make sure your Discord status is visible to enable real-time presence features.

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Customization

### Personal Information

Update the following files with your information:

#### Projects (`data/projects.ts`)

```typescript
export const PROJECTS: Project[] = [
  {
    slug: 'your-project-slug',
    title: 'Project Title',
    type: 'Web Application',
    image: '/project-image.png',
    description: 'Short description',
    longDescription: 'Detailed description',
    technologies: ['Next.js', 'TypeScript'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/repo',
    highlights: ['Feature 1', 'Feature 2'],
    role: 'Your role and contributions',
  },
];
```

#### Blogs (`data/blogs.ts`)

```typescript
export const BLOGS: Blog[] = [
  {
    slug: 'blog-post-slug',
    title: 'Blog Post Title',
    description: 'Brief description',
    date: 'Month Day, Year',
    content: `# Markdown content here`,
  },
];
```

#### About Section (`components/About.tsx`)

Update the description and bio text.

#### Dock Links (`components/Dock.tsx`)

Update social media links and email:

```typescript
<DockBtn href="https://github.com/yourusername" label="GitHub" icon={<FaGithub size={19} />} external />
<DockBtn href="mailto:your@email.com" label="Email" icon={<FaEnvelope size={17} />} />
```

### Theme Colors

Customize colors in `tailwind.config.ts` and `app/globals.css`.

### Images

Add your project images to the `public` folder and reference them in the projects data.

## Project Structure

```
portfolio/
├── app/                    # Next.js app router
│   ├── blogs/             # Blog listing and detail pages
│   ├── projects/          # Project listing and detail pages
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── About.tsx          # About section
│   ├── Blogs.tsx          # Blog listing component
│   ├── BlurFade.tsx       # Animation component
│   ├── Dock.tsx           # Navigation dock
│   ├── Header.tsx         # Page header
│   ├── LenisProvider.tsx  # Smooth scroll provider
│   ├── Projects.tsx       # Project listing component
│   ├── TechStack.tsx      # Technology stack display
│   └── ThemeToggle.tsx    # Dark/light theme toggle
├── contexts/              # React contexts
│   └── LanyardContext.tsx # Lanyard API integration
├── data/                  # Content data
│   ├── blogs.ts           # Blog posts
│   └── projects.ts        # Project information
├── public/                # Static assets
└── ...config files
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- Render
- Docker

Ensure environment variables are configured on your chosen platform.

## Performance

- Lighthouse Score: 95+ on all metrics
- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Server-side rendering where beneficial
- Edge-ready with Vercel Edge Functions support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for your own portfolio.

## Acknowledgments

- Lanyard API for Discord presence integration
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
