import { NextResponse, type NextRequest } from 'next/server';

// Function to check if the user is likely authenticated based on cookie presence
function isAuthenticated(request: NextRequest): boolean {
  // Check for standard session token cookie names used by NextAuth.js v5
  // Adjust cookie names if you have customized them in your main auth config
  const sessionTokenCookie = process.env.NODE_ENV === 'production'
    ? request.cookies.get('__Secure-authjs.session-token') // Production cookie name
    : request.cookies.get('authjs.session-token'); // Development cookie name

  return !!sessionTokenCookie; // Return true if the cookie exists
}

export function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const isLoggedIn = isAuthenticated(request);

  const isTryingToAccessLogin = nextUrl.pathname === '/login';
  // Define protected routes (adjust as needed)
  const isTryingToAccessProtected = !isTryingToAccessLogin && !nextUrl.pathname.startsWith('/api/auth'); // Example: all routes except /login and /api/auth/*

  // Redirect unauthenticated users trying to access protected routes
  if (isTryingToAccessProtected && !isLoggedIn) {
    console.log(`Middleware: Unauthenticated access to ${nextUrl.pathname}, redirecting to /login`);
    return NextResponse.redirect(new URL('/login', nextUrl.origin)); // Use nextUrl.origin for base
  }

  // Redirect authenticated users trying to access the login page
  if (isTryingToAccessLogin && isLoggedIn) {
    console.log(`Middleware: Authenticated access to /login, redirecting to /dashboard`);
    // Redirect to a default authenticated page, e.g., /dashboard
    return NextResponse.redirect(new URL('/dashboard', nextUrl.origin)); // Use nextUrl.origin for base
  }

  // Allow the request to proceed if none of the above conditions are met
  return NextResponse.next();
}

// Apply middleware to relevant paths
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
