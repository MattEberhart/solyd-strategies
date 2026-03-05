# Solyd Strategies Portfolio

A modern portfolio website built with Next.js 14+ and deployed on Vercel. This site showcases digital marketing, design, and content creation services.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Built with SEO best practices in mind
- **Fast Performance**: Optimized images and code splitting
- **Contact Form**: Integrated contact form (requires Formspree setup)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd lyd-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Replace Placeholder Content

1. **Resume**: Add your resume PDF to `/public/resume.pdf`
2. **Projects**: Update project data in `/app/work/page.tsx`
3. **Blog Posts**: Replace placeholder posts in `/app/blog/page.tsx`
4. **Contact Info**: Update contact information in `/app/contact/page.tsx`
5. **Images**: Replace Unsplash placeholder images with your own project images

### Contact Form Setup

The contact form is configured to use Formspree. To enable it:

1. Sign up for a free account at [Formspree](https://formspree.io/)
2. Create a new form and get your form ID
3. Replace `YOUR_FORM_ID` in `/app/contact/page.tsx` with your actual form ID

Alternatively, you can integrate with other form services like:
- [EmailJS](https://www.emailjs.com/)
- [SendGrid](https://sendgrid.com/)
- [Resend](https://resend.com/)

## Deployment on Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and sign in
3. Click "New Project" and import your repository
4. Vercel will automatically detect Next.js and configure the build settings
5. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

The site will be live at a `vercel.app` URL. You can add a custom domain in the Vercel dashboard.

## Project Structure

```
lyd-portfolio/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── work/               # Work/Portfolio page
│   ├── contact/            # Contact page
│   └── blog/               # Blog page
├── components/             # Reusable React components
│   ├── Navigation.tsx     # Main navigation
│   ├── Footer.tsx          # Footer component
│   ├── Hero.tsx            # Home page hero
│   └── ProjectCard.tsx     # Project card component
├── public/                 # Static assets
└── vercel.json             # Vercel configuration
```

## Technologies Used

- **Next.js 14+**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Vercel**: Deployment platform

## Notes

- All images are currently using Unsplash placeholders. Replace them with your actual project images.
- The contact form requires Formspree setup (or another form service) to function.
- Blog posts are currently static placeholders. Consider integrating with a CMS for dynamic content.
- Social media links in the footer are placeholders - update with actual links.

## License

This project is private and proprietary.
