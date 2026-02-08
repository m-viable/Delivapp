# DelivApp Marketing Website

Marketing website for DelivApp - Israel's largest food delivery network infrastructure.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **next-intl** - Internationalization (i18n)
- **Keystatic** - Headless CMS (content management)
- **Supabase** - Database for contact forms
- **Vercel** - Deployment

## Features

- 🌍 **Multilingual** - English, Hebrew (RTL), Russian
- 📱 **Responsive** - Mobile-first design
- ⚡ **Fast** - Optimized Next.js 14 App Router
- 🎨 **Bold Design** - Custom brand colors (coral, teal, dark)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000)

## URLs

- 🇺🇸 English: `/en`
- 🇮🇱 Hebrew: `/he`
- 🇷🇺 Russian: `/ru`

## Project Structure

```
├── app/[locale]/         # Internationalized pages
├── components/           # React components
├── messages/             # Translations (en.json, he.json, ru.json)
├── public/               # Static assets
└── i18n/                 # i18n configuration
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud
```

## Deployment

Deployed automatically via Vercel on push to `main` branch.
