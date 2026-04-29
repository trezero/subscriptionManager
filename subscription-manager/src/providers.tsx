"use client";

import { SessionProvider } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

function ErrorFallback({ error }: { error: Error }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
    </div>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div suppressHydrationWarning>{children}</div>;
  }

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <SessionProvider>
        <div suppressHydrationWarning>{children}</div>
      </SessionProvider>
    </ErrorBoundary>
  );
}
