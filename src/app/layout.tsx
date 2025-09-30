import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CarRental - Premium Car Rental Services",
  description: "Your trusted partner for premium car rental services. We offer a wide range of vehicles to suit your needs, from economy cars to luxury vehicles.",
  keywords: ["Car Rental", "Vehicle Hire", "Premium Cars", "Luxury Rental", "Transportation"],
  authors: [{ name: "CarRental Team" }],
  openGraph: {
    title: "CarRental - Premium Car Rental Services",
    description: "Your trusted partner for premium car rental services",
    url: "https://carrental.com",
    siteName: "CarRental",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CarRental - Premium Car Rental Services",
    description: "Your trusted partner for premium car rental services",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
