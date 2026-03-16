import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/Navbar";
import { ThemeProvider } from "next-themes";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const pixel = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Katung.dev | Ekkrit Kanchanasiri - Developer & Farmer",
  description: "A cozy developer portfolio inspired by Stardew Valley. Building software with passion in Bangkok.",
  keywords: ["Ekkrit Kanchanasiri", "Developer Portfolio", "Stardew Valley Portfolio", "Full Stack Developer", "Bangkok Developer"],
  authors: [{ name: "Ekkrit Kanchanasiri" }],
  openGraph: {
    title: "Katung.dev | Ekkrit Kanchanasiri",
    description: "Personal portfolio of Ekkrit Kanchanasiri. Computer Science student and Developer.",
    url: "https://katung.dev",
    siteName: "Katung.dev",
    images: [
      {
        url: "/profilePic.webp",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Katung.dev | Ekkrit Kanchanasiri",
    description: "A cozy developer portfolio inspired by Stardew Valley.",
    images: ["/profilePic.webp"],
  },
  icons: {
    icon: "/chicken.png", // Using the chicken as a favicon mascot
    apple: "/chicken.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${pixel.variable} antialiased bg-background text-foreground flex flex-col min-h-screen transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <Navbar />
          <main className="grow w-full max-w-[1100px] mx-auto px-4 py-8">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
