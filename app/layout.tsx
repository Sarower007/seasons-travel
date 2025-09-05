import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/Header/NavBar";
import Footer from "@/components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export async function generateMetadata({
  params,
  searchParams,
}: {
  params?: Record<string, string>;
  searchParams?: Record<string, string | string[] | undefined>;
}): Promise<Metadata> {
  const siteName = process.env.SITE_NAME ?? "Seasons Travels";

  const titleQuery =
    searchParams && typeof searchParams.title === "string"
      ? searchParams.title
      : undefined;
  const descQuery =
    searchParams && typeof searchParams.description === "string"
      ? searchParams.description
      : undefined;

  const title = titleQuery ? `${titleQuery} — ${siteName}` : siteName;
  const description = descQuery ?? "A travel blog sharing seasonal journeys.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen bg-slate-50 text-black">
          <NavBar />
              {children}
          <Footer />
        </div>
        
      </body>
    </html>
  );
}
