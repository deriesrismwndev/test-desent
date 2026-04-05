import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DeSent Studio — Design Your Perfect Workspace",
  description:
    "Create and customize your dream workspace setup. Choose from chairs, desks, accessories, and themed zones. Rent your perfect office configuration monthly.",
  keywords: [
    "workspace design",
    "office furniture",
    "desk setup",
    "rent furniture",
    "workspace configurator",
  ],
  openGraph: {
    title: "DeSent Studio — Design Your Perfect Workspace",
    description:
      "Create and customize your dream workspace setup. Rent your perfect office configuration monthly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="h-full flex flex-col font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
