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
  title: "Diego | Desarrollador Full Stack & IoT | Portafolio Profesional",
  description: "Explora el portafolio profesional de Diego, desarrollador Full Stack y especialista en IoT. Aplicaciones web de alto rendimiento, automatización de hardware inteligente e interfaces de usuario premium.",
  icons: {
    icon: "/elements/ico_page.svg",
  },
  keywords: [
    "Diego Dev",
    "Desarrollador Full Stack",
    "Desarrollador IoT",
    "ESP32-CAM",
    "Next.js 15",
    "React",
    "TypeScript",
    "Framer Motion",
    "Tailwind CSS",
    "Dashboard de Inventario",
    "Telemedicina",
    "Segundo Cerebro digital"
  ],
  authors: [{ name: "Diego" }],
  openGraph: {
    title: "Diego | Desarrollador Full Stack & IoT",
    description: "Aplicaciones web modernas e integración con dispositivos inteligentes. Explora mis proyectos destacados y trayectoria.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${antonio.variable} h-full antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
