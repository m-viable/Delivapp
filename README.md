# Delivapp - Multilingual Website

A modern, multilingual website for Delivapp built with the latest web technologies.

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **next-intl** - Internationalization (i18n)
- **Framer Motion** - Animation library

## Features

- 🌍 **Multilingual Support** - English, Spanish, and French
- 🎨 **Modern Design** - Clean, responsive UI with smooth animations
- ⚡ **High Performance** - Optimized with Next.js 14 App Router
- 📱 **Responsive** - Mobile-first design approach
- 🎭 **Animations** - Smooth transitions with Framer Motion
- 🔍 **SEO Optimized** - Built-in Next.js SEO features

## Supported Languages

- 🇺🇸 English (en)
- 🇪🇸 Spanish (es)
- 🇫🇷 French (fr)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

The app will automatically redirect to `/en` (English) by default.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Project Structure

```
delivapp/
├── app/
│   ├── [locale]/          # Locale-specific routes
│   │   ├── layout.tsx     # Root layout with i18n provider
│   │   ├── page.tsx       # Home page
│   │   └── globals.css    # Global styles
│   └── page.tsx           # Root redirect to default locale
├── components/
│   ├── Navigation.tsx     # Header with language switcher
│   ├── Hero.tsx          # Hero section
│   ├── Features.tsx      # Features showcase
│   ├── Solutions.tsx     # Solutions grid
│   ├── CTA.tsx           # Call-to-action section
│   └── Footer.tsx        # Footer
├── messages/
│   ├── en.json           # English translations
│   ├── es.json           # Spanish translations
│   └── fr.json           # French translations
├── i18n.ts               # i18n configuration
├── middleware.ts         # Locale detection middleware
└── next.config.js        # Next.js configuration
```

## Adding a New Language

1. Create a new translation file in `messages/` (e.g., `de.json`)
2. Add the locale to `middleware.ts` in the `locales` array
3. Update the language switcher in `components/Navigation.tsx`

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ }
}
```

### Content

Update translations in the `messages/` directory:
- `messages/en.json` - English
- `messages/es.json` - Spanish
- `messages/fr.json` - French

## License

Proprietary - © 2026 Delivapp
