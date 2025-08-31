"use client";

import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import DevAuth from "./login";

const TOKEN_KEY = process.env.NEXT_PUBLIC_AUTH_TOKEN;

export default function RootLayoutClient({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_NODE_ENV === "development") {
      setIsDev(true);
      const token = localStorage.getItem(TOKEN_KEY ?? "");
      if (token) {
        setAuthenticated(true);
      }
    } else {
      setAuthenticated(true);
    }
  }, []);

  if (isDev && !authenticated) {
    return <DevAuth onAuthSuccess={() => setAuthenticated(true)} />;
  }

  return <div className="page-layout">{children}</div>;
}
