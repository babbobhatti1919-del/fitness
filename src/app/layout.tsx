import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { GlobalBackground } from "@/components/landing/GlobalBackground";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "FitTrack Pro | The Elite Fitness Platform",
  description: "Track your workouts, nutrition, and progress with advanced AI-powered insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${montserrat.variable} ${dmSans.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-[#0A0A0A] text-foreground relative dark" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* Global noise grain */}
          <div className="noise-overlay" />
          {/* Premium site-wide background */}
          <GlobalBackground />
          {/* Page content */}
          <div className="relative z-10 flex flex-col min-h-full">
            {children}
          </div>
          <Toaster theme="dark" closeButton richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
