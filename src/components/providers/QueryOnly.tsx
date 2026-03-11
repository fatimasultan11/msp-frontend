"use client";

import { useState, useEffect } from "react";

export function QueryOnly({ children }: { children: React.ReactNode }) {
  const [Provider, setProvider] = useState<React.ComponentType<{ children: React.ReactNode }> | null>(null);

  useEffect(() => {
    void import("@tanstack/react-query").then(({ QueryClient, QueryClientProvider }) => {
      const client = new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60 * 1000, retry: 1 },
        },
      });
      setProvider(() => (props: { children: React.ReactNode }) => (
        <QueryClientProvider client={client}>{props.children}</QueryClientProvider>
      ));
    });
  }, []);

  if (!Provider) return <>{children}</>;
  return <Provider>{children}</Provider>;
}
