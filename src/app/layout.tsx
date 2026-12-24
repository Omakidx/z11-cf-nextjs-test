import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corner Café",
  description: "A tiny café site used to test monitoring.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
