import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import { authConfig } from "./auth.config"; // Import base config
import type { DefaultSession } from "next-auth"; // Keep type augmentation if needed

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

const prisma = new PrismaClient();

if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("NEXTAUTH_SECRET is not set in auth.ts");
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig, // Spread the base config (providers, pages, authorized callback)
  adapter: PrismaAdapter(prisma), // Add the adapter ONLY here
  session: { strategy: "database" }, // Specify database session strategy
  cookies: {
    sessionToken: {
      name: `__Secure-next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
    callbackUrl: {
      name: `__Secure-next-auth.callback-url`,
      options: {
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
    csrfToken: {
      name: `__Host-next-auth.csrf-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  callbacks: {
    ...authConfig.callbacks, // Include callbacks from base config (like authorized)
    // Add specific callbacks needed for the main auth flow (e.g., session)
    async session({ session, user }) {
      // Add user ID to the session object
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
    // Add other callbacks like jwt, signIn if needed
  },
  secret: process.env.NEXTAUTH_SECRET, // Secret is needed for main flow
});
