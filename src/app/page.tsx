import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      {/* Cursor Personalizado */}
      <CustomCursor />

      {/* Navbar Global */}
      <Navbar />

      {/* Contenedor Principal */}
      <main className="flex-grow pt-24">
        {/* Sección Inicio (Hero) */}
        <Hero />

        {/* Sección Proyectos */}
        <Projects />

        {/* Sección Sobre Mí */}
        <About />

        {/* Sección Contacto */}
        <Contact />
      </main>

      {/* Footer Global */}
      <Footer />
    </>
  );
}
