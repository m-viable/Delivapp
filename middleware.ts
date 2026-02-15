import { NextRequest, NextResponse } from 'next/server';

const IL_LOCALES = ['he', 'ru', 'en'];
const IL_DEFAULT_LOCALE = 'he';

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block Keystatic admin UI in production
  if (pathname.startsWith('/keystatic') && process.env.NODE_ENV !== 'development') {
    return new NextResponse('Not found', { status: 404 });
  }

  // Redirect /il to /il/he (default Israeli locale)
  if (pathname === '/il' || pathname === '/il/') {
    return NextResponse.redirect(new URL(`/il/${IL_DEFAULT_LOCALE}`, request.url));
  }

  // Validate IL locale — if someone hits /il/fr, redirect to default
  if (pathname.startsWith('/il/')) {
    const segments = pathname.split('/').filter(Boolean); // filter empty segments from double slashes
    const locale = segments[1]; // ['il', '{locale}', ...]
    if (locale && !IL_LOCALES.includes(locale)) {
      const rest = segments.slice(2).join('/');
      return NextResponse.redirect(
        new URL(`/il/${IL_DEFAULT_LOCALE}${rest ? '/' + rest : ''}`, request.url)
      );
    }

    // Set x-locale header so root layout can read it for <html lang/dir>
    const response = NextResponse.next();
    response.headers.set('x-locale', locale || IL_DEFAULT_LOCALE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // keystatic included so middleware can block it in production
    '/((?!_next|api|favicon.ico|.*\\.).*)',
  ],
};
