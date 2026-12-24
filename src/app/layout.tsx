import type { Metadata } from "next";
import Script from "next/script";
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
        <Script src="https://staging.z11.dev/pt/l.js" data-key="z11pk_b5clF4QVCdespl1l4SHJTQ" strategy="afterInteractive" />
      </body>
    </html>
  );
}
