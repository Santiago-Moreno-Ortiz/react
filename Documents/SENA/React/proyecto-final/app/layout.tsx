// app/layout.tsx
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import React from "react";

export const metadata = {
  title: "Mi PokeApp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main style={{ padding: 50 }}>{children}</main>
      </body>
    </html>
  );
}
