'use client';

import "../styles/globals.css";
import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import DevAuth from "./login"; // Adjust this path if your component is elsewhere

const TOKEN_KEY = process.env.NEXT_PUBLIC_AUTH_TOKEN;

export default function RootLayout({ children }: { children: ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // Only apply auth in development
    if (process.env.NEXT_PUBLIC_NODE_ENV === 'development') {
      setIsDev(true);
      const token = localStorage.getItem(TOKEN_KEY);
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

  return (
    <html lang="en">
      <body className="root-layout">
        <div className="page-layout">{children}</div>
      </body>
    </html>
  );
}

