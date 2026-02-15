import { makeRouteHandler } from '@keystatic/next/route-handler';
import { NextResponse } from 'next/server';
import keystaticConfig from '../../../../keystatic.config';

// Keystatic API routes are only available in development.
// In production, content is managed via Git and deployed statically.

const isDev = process.env.NODE_ENV === 'development';

const { GET: keysticGet, POST: keystaticPost } = makeRouteHandler({
  config: keystaticConfig,
});

export const GET = isDev
  ? keysticGet
  : () => NextResponse.json({ error: 'Not available' }, { status: 404 });

export const POST = isDev
  ? keystaticPost
  : () => NextResponse.json({ error: 'Not available' }, { status: 404 });
