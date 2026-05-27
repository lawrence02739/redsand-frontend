import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/auth-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "Redsands | Premium Real Estate Platform",
  description: "Discover your dream property with Redsands. We offer the finest selection of apartments, villas, and houses in the UAE.",
  keywords: ["real estate", "dubai property", "abu dhabi property", "luxury villas", "apartments for sale"],
  openGraph: {
    title: "Redsands | Premium Real Estate Platform",
    description: "Discover your dream property with Redsands. We offer the finest selection of apartments, villas, and houses in the UAE.",
    url: "https://redsands.com",
    siteName: "Redsands",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} min-h-full flex flex-col antialiased bg-gray-50 dark:bg-white`} suppressHydrationWarning>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow ">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
