import type { Metadata } from "next";
import { Inter, Antonio } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portafolio Profesional | Diego",
  description: "Portafolio web profesional desarrollado con Next.js 15, Tailwind CSS y Framer Motion.",
  keywords: ["Desarrollador Full Stack", "Next.js", "React", "Framer Motion", "IoT", "ESP32", "PHP", "Portafolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${antonio.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
