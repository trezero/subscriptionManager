import type { Session } from "next-auth"; // Keep Session type
import { type NextRequest } from "next/server"; // Import NextRequest for request object
import Google from "next-auth/providers/google";

// Ensure environment variables are checked (can cause build errors if missing)
if (!process.env.GOOGLE_CLIENT_ID) {
  throw new Error("GOOGLE_CLIENT_ID is not set in auth.config.ts");
}
if (!process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error("GOOGLE_CLIENT_SECRET is not set in auth.config.ts");
}

export const authConfig = {
  providers: [
    // Add providers here if needed for specific checks, but often not required
    // just for middleware session validation if using JWT/database cookies.
    // Google provider details are needed if middleware logic relies on provider info,
    // but primarily for the main auth flow. Let's keep it for consistency.
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/google`,
          access_type: 'offline',
          prompt: 'consent',
          response_type: 'code'
        }
      },
      checks: ['pkce', 'state']
    }),
  ],
  pages: {
    signIn: "/login", // Redirect users to /login if not authenticated
  },
  callbacks: {
    // This authorized callback runs in the middleware
    authorized(params: { auth: Session | null; request: NextRequest }): Response | boolean {
      const { auth, request: { nextUrl } } = params; // Destructure with types
      const isLoggedIn = !!auth?.user;
      const isTryingToAccessProtected = nextUrl.pathname !== '/login' && !nextUrl.pathname.startsWith('/api/auth'); // Adjust if you have other public pages
      const isTryingToAccessLogin = nextUrl.pathname === '/login';

      if (isTryingToAccessProtected && !isLoggedIn) {
        // Redirect unauthenticated users trying to access protected routes to login page
        return Response.redirect(new URL("/login", nextUrl));
      }

      if (isTryingToAccessLogin && isLoggedIn) {
        // Redirect logged-in users trying to access login page to dashboard
        // Assuming '/dashboard' is your main authenticated route
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      // Allow access in all other cases (logged in on protected, logged out on public, etc.)
      return true;
    },
  },
  // adapter: NOT included here
  // session: strategy is determined in the main auth.ts
  // secret: NOT needed here if middleware only reads session cookie
}; // Remove 'satisfies NextAuthConfig'
