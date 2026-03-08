import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AquariumProvider } from "@/context/AquariumContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aquarium 22",
  description: "Interactive 3D Fish Tank",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AquariumProvider>
          {children}
        </AquariumProvider>
      </body>
    </html>
  );
}
