import { NextResponse, type NextRequest } from 'next/server';

import { canViewPortfolio } from './lib/portfolio-visibility';

// The holding page was retired by Iryna on 2026-12-02: canViewPortfolio now
// returns true in every environment, so the portfolio serves on production
// too and the HOLDING_HTML branch below is dormant. Every served response
// still carries X-Robots-Tag: noindex, nofollow — the site is live for
// anyone with the link but not indexed, until she says otherwise.
const HOLDING_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Iryna Sheremeta</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; }
  body {
    background: #121316;
    color: #f4f4f2;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 24px;
    -webkit-font-smoothing: antialiased;
  }
  main { max-width: 560px; }
  .eyebrow {
    font-size: 12px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: #9a9aa0;
    margin-bottom: 28px;
  }
  h1 {
    font-size: clamp(40px, 7vw, 64px);
    line-height: 1.08;
    font-weight: 500;
    letter-spacing: -0.02em;
  }
  h1 em {
    font-family: Georgia, "Times New Roman", serif;
    font-style: italic;
    font-weight: 400;
    color: #f2908f;
  }
  .rule {
    width: 48px;
    height: 1px;
    background: #3a3b40;
    margin: 32px auto;
  }
  p {
    font-size: 17px;
    line-height: 1.6;
    color: #c9c9cd;
  }
</style>
</head>
<body>
  <main>
    <p class="eyebrow">Portfolio</p>
    <h1>Iryna <em>Sheremeta</em></h1>
    <div class="rule"></div>
    <p>This portfolio is under development and will be back soon.</p>
  </main>
</body>
</html>`;

export function middleware(req: NextRequest) {
  if (canViewPortfolio({
    vercelEnv: process.env.VERCEL_ENV,
    nodeEnv: process.env.NODE_ENV,
    vercel: process.env.VERCEL,
    localPreview: process.env.PORTFOLIO_LOCAL_PREVIEW,
  })) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/_next/') || pathname === '/favicon.ico') {
    return NextResponse.next();
  }
  return new NextResponse(HOLDING_HTML, {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
