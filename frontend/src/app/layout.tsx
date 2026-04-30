import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SmartSprout | Daily Routine Planner",
  description: "A premium 3D daily routine and homework planner for kids and parents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col mesh-bg relative overflow-x-hidden`}>
        <div className="noise-overlay"></div>
        {children}
        <Toaster position="top-center" richColors theme="light" />
      </body>
    </html>
  );
}
