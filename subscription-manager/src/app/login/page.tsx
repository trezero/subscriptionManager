"use client";

import { signIn } from "next-auth/react"; // Import client-safe signIn
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-8 px-4">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight">
            Sign in to your account
          </h2>
        </div>
        <div className="rounded-lg bg-white p-8 shadow">
          <Button
            className="w-full"
            onClick={() => signIn("google")}
          >
            Sign in with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
