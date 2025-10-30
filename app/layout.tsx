import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./NavBar";

export const metadata: Metadata = {
  title: "Simple fb",
  description: "Simple fb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <NavBar />
        </header>
        <main className='bg-[#F0F2F5] pt-12 min-h-screen'>
          {children}
        </main>
      </body>
    </html>
  );
}
