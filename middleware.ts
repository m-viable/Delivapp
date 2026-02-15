import { NextRequest, NextResponse } from 'next/server';

const IL_LOCALES = ['he', 'ru', 'en'];
const IL_DEFAULT_LOCALE = 'he';

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect /il to /il/he (default Israeli locale)
  if (pathname === '/il' || pathname === '/il/') {
    return NextResponse.redirect(new URL(`/il/${IL_DEFAULT_LOCALE}`, request.url));
  }

  // Validate IL locale — if someone hits /il/fr, redirect to default
  if (pathname.startsWith('/il/')) {
    const segments = pathname.split('/');
    const locale = segments[2]; // /il/{locale}/...
    if (locale && !IL_LOCALES.includes(locale)) {
      const rest = segments.slice(3).join('/');
      return NextResponse.redirect(
        new URL(`/il/${IL_DEFAULT_LOCALE}${rest ? '/' + rest : ''}`, request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/il',
    '/il/:path*',
  ],
};
