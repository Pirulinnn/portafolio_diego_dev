import { Mail, MapPin } from "lucide-react";
import { contactInfo } from "@/lib/data";
import { Contact } from "@/components/sections/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative w-full overflow-hidden bg-[#5a915e] text-white">
      {/* Ripple Background Graphics */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes ripple-anim {
            0% { transform: scale(0.8); }
            50% { transform: scale(1.2); }
            100% { transform: scale(0.8); }
          }
        `}} />
        <div 
          className="absolute rounded-full bg-white" 
          style={{ 
            width: '1000px', 
            height: '1000px', 
            left: '-500px', 
            bottom: '-500px', 
            opacity: 0.2,
            boxShadow: '0px 0px 1px 0px #508fb9',
            animation: 'ripple-anim 15s infinite ease-in-out'
          }}
        />
        <div 
          className="absolute rounded-full bg-white" 
          style={{ 
            width: '800px', 
            height: '800px', 
            left: '-400px', 
            bottom: '-400px', 
            opacity: 0.5,
            boxShadow: '0px 0px 1px 0px #508fb9',
            animation: 'ripple-anim 15s infinite ease-in-out'
          }}
        />
        <div 
          className="absolute rounded-full bg-white" 
          style={{ 
            width: '600px', 
            height: '600px', 
            left: '-300px', 
            bottom: '-300px', 
            opacity: 0.7,
            boxShadow: '0px 0px 1px 0px #508fb9',
            animation: 'ripple-anim 15s infinite ease-in-out'
          }}
        />
        <div 
          className="absolute rounded-full bg-white" 
          style={{ 
            width: '400px', 
            height: '400px', 
            left: '-200px', 
            bottom: '-200px', 
            opacity: 0.8,
            boxShadow: '0px 0px 1px 0px #508fb9',
            animation: 'ripple-anim 15s infinite ease-in-out'
          }}
        />
        <div 
          className="absolute rounded-full bg-white" 
          style={{ 
            width: '200px', 
            height: '200px', 
            left: '-100px', 
            bottom: '-100px', 
            opacity: 0.9,
            boxShadow: '0px 0px 1px 0px #508fb9',
            animation: 'ripple-anim 15s infinite ease-in-out'
          }}
        />
      </div>

      {/* Main Layout Container */}
      <div className="relative z-10 pt-16 sm:pt-28 pb-12 sm:pb-16">

        {/* 3. Contact Form (integrated inside the footer backdrop container) */}
        <Contact />

        {/* Spatial Hierarchy: Increased vertical padding between form and bottom metadata */}
        <div className="h-12 sm:h-20" />

        {/* 4. Bottom Content Footer Grid */}
        <div className="border-t border-white/15 pt-10 sm:pt-14 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">

            {/* Column 1: Branding, Copyright & Status */}
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-antonio tracking-widest text-white font-bold">
                  DIEGO<span className="text-white/60">.</span>DEV
                </p>
                <p className="text-xs text-white/70 font-medium">
                  © {currentYear} Todos los derechos reservados.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-white/10 border border-white/15 px-4 py-2 rounded-full w-fit backdrop-blur-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-semibold text-white/90">
                  Disponible para nuevos proyectos
                </span>
              </div>
            </div>

            {/* Column 2: Direct contact details */}
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-6 sm:gap-10 text-sm text-[#1C1B1A] lg:text-white">
              {/* Email */}
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#1C1B1A]/10 lg:bg-white/10 border border-[#1C1B1A]/15 lg:border-white/15 rounded-lg text-[#1C1B1A] lg:text-white">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#1C1B1A]/60 lg:text-white/60 tracking-wider uppercase block">Correo</span>
                  <a href={`mailto:${contactInfo.email}`} className="font-bold text-[#1C1B1A] lg:text-white hover:opacity-85 transition-opacity">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#1C1B1A]/10 lg:bg-white/10 border border-[#1C1B1A]/15 lg:border-white/15 rounded-lg text-[#1C1B1A] lg:text-white">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#1C1B1A]/60 lg:text-white/60 tracking-wider uppercase block">Ubicación</span>
                  <span className="font-bold text-[#1C1B1A] lg:text-white">
                    {contactInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Column 3: WhatsApp & Socials */}
            <div className="flex md:justify-end items-center">
              <a
                href={`https://wa.me/${contactInfo.phone.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold transition-all duration-300 shadow-md shadow-[#25D366]/20 focus:outline-hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="Contactar por WhatsApp"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
