"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from "framer-motion";
import {
  Sparkles,
  Play,
  Check,
  ArrowUpRight,
  Film,
  Zap,
  Layers,
  MessageCircle,
  Maximize2,
  X,
  Palette,
  Wand2,
  Clock,
  Volume2,
  VolumeX,
  Target,
  Rocket,
  Crown,
  Plus,
} from "lucide-react";
import { trackVideoView, trackWhatsAppClick } from "@/lib/analytics";
import SmartQuoteSection from "@/components/SmartQuote";
import {
  ComparisonSection,
  ResultsSocialProofSection,
  GuaranteeAndPaymentsBar,
  FaqSection,
} from "@/components/ConversionSections";

const AntigravityScene = dynamic(() => import("@/components/AntigravityScene"), {
  ssr: false,
});

// Número oficial de WhatsApp de Waly Marketing (+57 302 232 3472)
const WHATSAPP_NUMBER = "573022323472";
const WHATSAPP_DISPLAY = "+57 302 232 3472";

function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ============================================================================
   MEDIA ULTRA-RÁPIDA BAJO DEMANDA:
   - Muestra primero el poster WebP (~28 KB) con 0 peticiones de video al inicio.
   - Solo inyecta y reproduce el <video> cuando la tarjeta permanece visible
     en el viewport por >= 180ms (evitando descargas al hacer scroll rápido)
     o al interactuar con ella. Al salir de pantalla, libera el decodificador.
   ============================================================================ */
function LazyPortfolioVideo({
  src,
  poster,
  muted = true,
  priority = false,
  className = "",
}: {
  src: string;
  poster: string;
  muted?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(priority);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            setShouldMountVideo(true);
            videoRef.current?.play().catch(() => {});
          }, priority ? 0 : 180);
        } else {
          if (timer) clearTimeout(timer);
          if (!priority) {
            setIsVideoReady(false);
            setShouldMountVideo(false);
          } else {
            videoRef.current?.pause();
          }
        }
      },
      { rootMargin: priority ? "150px 0px" : "40px 0px", threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [priority, src]);

  useEffect(() => {
    if (!muted) {
      setShouldMountVideo(true);
    }
    if (videoRef.current) {
      videoRef.current.muted = muted;
      if (!muted) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [muted]);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      {/* Poster WebP ultraligero pintado desde el instante 0 */}
      <img
        src={poster}
        alt=""
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {shouldMountVideo && (
        <video
          ref={videoRef}
          src={src}
          muted={muted}
          loop
          playsInline
          autoPlay
          preload={priority ? "auto" : "metadata"}
          onPlaying={() => setIsVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isVideoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

/* ============================================================================
   FLOTACIÓN PERPETUA EN GRAVEDAD CERO (100% GPU CSS COMPOSITOR, 0% CPU JS)
   ============================================================================ */
interface ZeroGravityProps {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  delay?: number;
  rotateRange?: number;
  className?: string;
}

function ZeroGravity({
  children,
  amplitude = 7,
  duration = 5.5,
  delay = 0,
  rotateRange = 0.5,
  className = "",
}: ZeroGravityProps) {
  return (
    <div
      style={
        {
          "--zg-amp": `${amplitude}px`,
          "--zg-dur": `${duration}s`,
          "--zg-del": `${delay}s`,
          "--zg-rot": `${rotateRange}deg`,
        } as React.CSSProperties
      }
      className={`zero-g-anim ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   ATMÓSFERA ESPACIAL LIGERA EN GPU
   ============================================================================ */
function CosmicMeshOrbs() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1050px] h-[480px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,229,255,0.26) 0%, rgba(124,58,237,0.24) 45%, transparent 75%)",
        }}
      />

      <div className="animate-orb-a absolute -top-36 -left-36 w-[520px] h-[520px] rounded-full bg-purple-900/28 blur-[130px]" />
      <div className="animate-orb-b absolute top-[20%] -right-40 w-[480px] h-[480px] rounded-full bg-cyan-500/18 blur-[135px]" />
      <div className="animate-orb-a absolute bottom-[-12%] left-[22%] w-[600px] h-[600px] rounded-full bg-indigo-900/25 blur-[140px]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
    </div>
  );
}

/* ============================================================================
   CATÁLOGO CURADO: 45 PRODUCCIONES VERIFICADAS CON POSTERS WEBP
   ============================================================================ */
type ReelCategory =
  | "todos"
  | "navidenos"
  | "clinicas"
  | "comerciales"
  | "ugc"
  | "marcas";

interface PortfolioVideo {
  id: string;
  title: string;
  duration: string;
  category: Exclude<ReelCategory, "todos">;
  categoryLabel: string;
  styleName: string;
  styleHighlights: string[];
  styleDescription: string;
  videoSrc: string;
  posterSrc: string;
  palette: string;
  featuredTag?: string;
}

const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  // ================= 1. CAMPAÑAS NAVIDEÑAS (4) =================
  {
    id: "nav-01",
    title: "Anchetas Gourmet Bogotá — Regalos que Enamoran",
    duration: "0:18",
    category: "navidenos",
    categoryLabel: "CAMPAÑA NAVIDEÑA",
    styleName: "Storytelling Sensorial + Diseño Sonoro",
    styleHighlights: ["Hook 0.5s con Destello", "Cortes cada 2.5s", "SFX Inmersivo"],
    styleDescription:
      "Abre desde el primer fotograma con acercamiento cálido al producto real, iluminación navideña dorada, subtítulos editoriales palabra por palabra y efectos de sonido envolventes (cristal, destellos y campanas) directo a WhatsApp.",
    videoSrc: "/videos/navidad-anchetas-bogota.mp4",
    posterSrc: "/posters/navidad-anchetas-bogota.webp",
    palette: "from-amber-500/30 via-purple-950/50 to-[#07070c]",
    featuredTag: "TEMPORADA",
  },
  {
    id: "nav-02",
    title: "Glamping Villa Coffee — Escapada Navideña",
    duration: "0:16",
    category: "navidenos",
    categoryLabel: "CAMPAÑA NAVIDEÑA",
    styleName: "Cine Experiencial & Atmósfera IA",
    styleHighlights: ["Paisaje Animado IA", "Fusión Foto Real + IA", "Voz Cálida"],
    styleDescription:
      "Convierte fotografías reales del lugar en cine aspiracional: neblina moviéndose entre montañas, luces cálidas encendiéndose en los domos al atardecer y vapor saliendo del café para vender reservas de alto valor.",
    videoSrc: "/videos/navidad-glamping-coffee.mp4",
    posterSrc: "/posters/navidad-glamping-coffee.webp",
    palette: "from-cyan-500/30 via-emerald-950/45 to-[#07070c]",
  },
  {
    id: "nav-03",
    title: "Regalos Corporativos Medellín — Edición Empresas",
    duration: "0:21",
    category: "navidenos",
    categoryLabel: "CAMPAÑA NAVIDEÑA",
    styleName: "Presentadora IA + Catálogo Mayorista",
    styleHighlights: ["Vocera Comercial IA", "Enfoque B2B", "Vitrina Animada"],
    styleDescription:
      "Presentadora generada con IA hablando directo a gerentes y líderes de equipo, combinada con vitrina animada de canastas reales y precios especiales al por mayor.",
    videoSrc: "/videos/navidad-anchetas-medellin.mp4",
    posterSrc: "/posters/navidad-anchetas-medellin.webp",
    palette: "from-purple-600/35 via-indigo-950/50 to-[#07070c]",
  },
  {
    id: "nav-04",
    title: "Lotes Navideños Empresariales — Cierre por Volumen",
    duration: "0:17",
    category: "navidenos",
    categoryLabel: "CAMPAÑA NAVIDEÑA",
    styleName: "Ángulo de Urgencia RR. HH. + Prueba Social",
    styleHighlights: ["6 Cortes Rápidos", "Reseña Real en Pantalla", "Pedidos por Lote"],
    styleDescription:
      "Ataca en los primeros 2.8 segundos el dolor de dejar los detalles empresariales para última hora, muestra sala de juntas llena de pedidos y cierra con reseña verificada.",
    videoSrc: "/videos/navidad-corporativo-cra39a.mp4",
    posterSrc: "/posters/navidad-corporativo-cra39a.webp",
    palette: "from-rose-500/25 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "nav-05",
    title: "Cooperativa ARE — Navidad sin Trámites Pendientes",
    duration: "0:42",
    category: "navidenos",
    categoryLabel: "CAMPAÑA NAVIDEÑA",
    styleName: "Drama Navideño + Toggles de Solución",
    styleHighlights: ["Problema en Primer Plano", "UI de Checklist", "Brindis de Cierre"],
    styleDescription:
      "Empresario estresado por la planilla de seguridad social en plena temporada navideña que pasa a celebrar tranquilo: los interruptores animados (EPS, ARL, 24 horas) muestran la solución en segundos.",
    videoSrc: "/videos/navidad-are-tramite.mp4",
    posterSrc: "/posters/navidad-are-tramite.webp",
    palette: "from-red-500/30 via-emerald-950/45 to-[#07070c]",
  },

  // ================= 2. CLÍNICAS, BELLEZA & NEGOCIOS (7) =================
  {
    id: "cli-01",
    title: "Smile Elite Dental (Miami) — Agenda Automatizada",
    duration: "0:38",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Caso Clínico Internacional + Dashboard UI",
    styleHighlights: ["Mercado USA", "Gráficas de Crecimiento", "Chat IA en Vivo"],
    styleDescription:
      "Doctora en clínica estética dental de lujo combinada con simulación de conversación inteligente y panel de resultados en tiempo real (33 citas agendadas y curva ascendente).",
    videoSrc: "/videos/clinica-smile-miami.mp4",
    posterSrc: "/posters/clinica-smile-miami.webp",
    palette: "from-cyan-400/35 via-slate-900/60 to-[#07070c]",
    featuredTag: "HIGH TICKET",
  },
  {
    id: "cli-02",
    title: "Dental Aesthetics Center (Houston) — Captación Premium",
    duration: "0:36",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Autoridad Médica & Notificaciones Flotantes",
    styleHighlights: ["Dirección Fotográfica", "UI de Pacientes", "Alta Confianza"],
    styleDescription:
      "Storytelling audiovisual para clínicas odontológicas y estéticas que proyecta prestigio médico mientras demuestra cómo el sistema llena el calendario de valoraciones.",
    videoSrc: "/videos/clinica-dental-houston.mp4",
    posterSrc: "/posters/clinica-dental-houston.webp",
    palette: "from-sky-500/30 via-slate-950/60 to-[#07070c]",
  },
  {
    id: "cli-03",
    title: "Norma Styles — Transformación Capilar Boutique",
    duration: "0:29",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Dirección de Arte Editorial + Stickers Dinámicos",
    styleHighlights: ["Continuidad de Luz", "Narrativa Antes/Después", "9 Tomas"],
    styleDescription:
      "Recreación fotorrealista de salón boutique en tonos rosa palo y dorado con continuidad perfecta de personaje, checklist animado de beneficios y revelación final de alto impacto.",
    videoSrc: "/videos/output-norma-style.mp4",
    posterSrc: "/posters/output-norma-style.webp",
    palette: "from-pink-500/30 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "cli-04",
    title: "Bellísimas Studio — Spot Editorial de Estética",
    duration: "0:19",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Estética Luxury & Tipografía de Revista",
    styleHighlights: ["Composición Editorial", "Tráfico Local", "Cierre de Citas"],
    styleDescription:
      "Pieza elegante en paleta vino y oro diseñada para salones, centros de uñas y spas que buscan atraer clientas dispuestas a pagar por calidad.",
    videoSrc: "/videos/local-bellisimas-estetica.mp4",
    posterSrc: "/posters/local-bellisimas-estetica.webp",
    palette: "from-rose-500/35 via-purple-950/55 to-[#07070c]",
  },
  {
    id: "cli-05",
    title: "Hernando Hair Studio — Color & Diseño que Impacta",
    duration: "0:19",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Lookbook de Transformación & Reserva Rápida",
    styleHighlights: ["Contraste Negro & Oro", "Gancho Visual", "19s Directos"],
    styleDescription:
      "Spot ágil enfocado en resultados visuales inmediatos para peluquerías y estudios de coloración con botón directo de reserva por WhatsApp.",
    videoSrc: "/videos/local-hernando-peluqueria.mp4",
    posterSrc: "/posters/local-hernando-peluqueria.webp",
    palette: "from-amber-500/25 via-zinc-950/65 to-[#07070c]",
  },
  {
    id: "cli-06",
    title: "Cooperativa ARE Salud — Campaña de Afiliación",
    duration: "0:16",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Vocería Institucional en Oficina Moderna",
    styleHighlights: ["Claridad Comercial", "Tarjetas de Precio", "Generación de Leads"],
    styleDescription:
      "Presentadora ejecutiva en oficina acristalada con gráficas limpias de precio y respaldo institucional orientada a captar afiliaciones diarias.",
    videoSrc: "/videos/output-cooperativa-salud.mp4",
    posterSrc: "/posters/output-cooperativa-salud.webp",
    palette: "from-teal-500/30 via-indigo-950/50 to-[#07070c]",
  },
  {
    id: "cli-07",
    title: "Clinic Dra. Alejandra Monje — Historia de Marca",
    duration: "0:59",
    category: "clinicas",
    categoryLabel: "CLÍNICAS & BELLEZA",
    styleName: "Documental de Marca + Hologramas 3D",
    styleHighlights: ["Storytelling de Fundadora", "Equipos en Holograma", "Subtítulo Dinámico"],
    styleDescription:
      "Relato de trayectoria de la doctora que mezcla tomas aéreas, su consultorio real y equipos médicos en holograma para transmitir experiencia y confianza antes de pedir la cita.",
    videoSrc: "/videos/clinica-dra-monje.mp4",
    posterSrc: "/posters/clinica-dra-monje.webp",
    palette: "from-stone-400/30 via-slate-900/60 to-[#07070c]",
  },

  // ================= 3. COMERCIALES B2B & MOTION IA (10) =================
  {
    id: "com-01",
    title: "Cerebro Digital IA — Usted Decide, la IA Ejecuta",
    duration: "0:29",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Estética Cyberpunk Neón + Motion UI",
    styleHighlights: ["Iluminación Bicolor Neón", "Titulares de Impacto", "Alto CTR"],
    styleDescription:
      "Presentadora ejecutiva en atmósfera nocturna azul y magenta con notificaciones dinámicas en pantalla que posicionan servicios tecnológicos como una solución de élite.",
    videoSrc: "/videos/comercial-cerebro-ejecuta.mp4",
    posterSrc: "/posters/comercial-cerebro-ejecuta.webp",
    palette: "from-fuchsia-500/40 via-blue-950/55 to-[#07070c]",
    featuredTag: "TOP VISUAL",
  },
  {
    id: "com-02",
    title: "Valen Group ARL — Spot con Tracking Facial",
    duration: "0:26",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Motion Graphics con Tracking Facial & Capas 3D",
    styleHighlights: ["Titulares tras el Sujeto", "Locked-On Tracking", "Drop Musical"],
    styleDescription:
      "Segmentación inteligente cuadro a cuadro para ubicar titulares gigantes detrás de la vocera, seguimiento de rostro, transiciones Swipe y música sincronizada al golpe exacto del precio.",
    videoSrc: "/videos/output-valen-group-arl.mp4",
    posterSrc: "/posters/output-valen-group-arl.webp",
    palette: "from-purple-500/40 via-slate-900/60 to-[#07070c]",
  },
  {
    id: "com-03",
    title: "Afíliate Contratistas — Diseño Suizo & Split-Screen",
    duration: "0:30",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Tipografía Cinética Suiza & Pantalla Dividida",
    styleHighlights: ["Diseño Gráfico Limpio", "Anclaje de Precio", "B2B Construcción"],
    styleDescription:
      "Composición publicitaria de altísimo contraste con bloques tipográficos editoriales, vocera corporativa y llamado directo a cotizar cuadrillas por WhatsApp.",
    videoSrc: "/videos/comercial-afiliate-contratistas.mp4",
    posterSrc: "/posters/comercial-afiliate-contratistas.webp",
    palette: "from-indigo-500/35 via-zinc-900/65 to-[#07070c]",
  },
  {
    id: "com-04",
    title: "Acero Seguridad Industrial — Comercial Ejecutivo",
    duration: "0:23",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Vocera Corporativa + Oferta Directa",
    styleHighlights: ["Sector Ingeniería", "Gráficas Violeta & Plata", "Conversión B2B"],
    styleDescription:
      "Anuncio vertical diseñado para ingenieros y contratistas que combina presencia ejecutiva en obra y oficina con estructura clara de precios.",
    videoSrc: "/videos/industria-acero-arl.mp4",
    posterSrc: "/posters/industria-acero-arl.webp",
    palette: "from-violet-500/35 via-slate-950/60 to-[#07070c]",
  },
  {
    id: "com-05",
    title: "Embudo Web + WhatsApp — Oferta de Boceto Gratis",
    duration: "0:34",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Presentadora + Demostración de Landing Page",
    styleHighlights: ["Oferta Irresistible", "Mockup Móvil Real", "Cierre Sin Riesgo"],
    styleDescription:
      "Muestra en simultáneo a la presentadora explicando la oferta mientras despliega el recorrido real de una página de alta conversión conectada a WhatsApp.",
    videoSrc: "/videos/comercial-boceto-landing.mp4",
    posterSrc: "/posters/comercial-boceto-landing.webp",
    palette: "from-purple-500/35 via-emerald-950/40 to-[#07070c]",
  },
  {
    id: "com-06",
    title: "Vende Express — Despierta tu Negocio en 24 Horas",
    duration: "0:25",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Presentadora Golden Hour + Paneles de Cristal",
    styleHighlights: ["Glassmorphism 3D", "Titulares Dorados", "Mariposas WhatsApp"],
    styleDescription:
      "Vocera al atardecer sobre la ciudad interactuando con paneles de vidrio flotantes que revelan la oferta, el precio y los leads llegando por WhatsApp con acabado premium.",
    videoSrc: "/videos/vende-express-ventas-dormidas.mp4",
    posterSrc: "/posters/vende-express-ventas-dormidas.webp",
    palette: "from-amber-500/35 via-rose-950/45 to-[#07070c]",
    featuredTag: "NUEVO",
  },
  {
    id: "com-07",
    title: "Vende Express — Setup en 24 Horas",
    duration: "0:27",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Set Neón Futurista + Efectos de Partículas",
    styleHighlights: ["Lluvia de Billetes", "Números en Neón", "Energía Alta"],
    styleDescription:
      "Versión de alto impacto con presentadora en escenario azul neón, chispas y billetes en pantalla y cuenta regresiva luminosa para reforzar la rapidez del servicio.",
    videoSrc: "/videos/vende-express-setup-24h.mp4",
    posterSrc: "/posters/vende-express-setup-24h.webp",
    palette: "from-blue-500/40 via-indigo-950/55 to-[#07070c]",
  },
  {
    id: "com-08",
    title: "ARL para Contratistas — ¿Y si se Accidenta?",
    duration: "0:23",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Tipografía de Choque + Obra Real",
    styleHighlights: ["Gancho de Miedo", "Precio Gigante", "CTA de Seguridad Industrial"],
    styleDescription:
      "Abre con una pregunta incómoda en tipografía roja a pantalla completa, presenta al ingeniero en obra al atardecer y remata con el precio de EPS + ARL y franja de seguridad hacia WhatsApp.",
    videoSrc: "/videos/arl-construccion-accidente.mp4",
    posterSrc: "/posters/arl-construccion-accidente.webp",
    palette: "from-yellow-500/30 via-zinc-900/65 to-[#07070c]",
  },
  {
    id: "com-09",
    title: "TiendIA Express — Administra tu Tienda desde Telegram",
    duration: "0:36",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Explainer de Producto + Chat UI Animado",
    styleHighlights: ["Demo de Bot Real", "Kinetic Typography", "Paleta Verde & Violeta"],
    styleDescription:
      "Explica un producto de software en menos de 40 segundos: la comerciante escribe al asistente, el chat responde y el catálogo se actualiza en el celular frente al espectador.",
    videoSrc: "/videos/tienda-ia-telegram.mp4",
    posterSrc: "/posters/tienda-ia-telegram.webp",
    palette: "from-violet-500/35 via-emerald-950/45 to-[#07070c]",
  },
  {
    id: "com-10",
    title: "TiendIA Express — Así Funciona",
    duration: "0:40",
    category: "comerciales",
    categoryLabel: "COMERCIAL & MOTION IA",
    styleName: "Video de Lanzamiento SaaS",
    styleHighlights: ["Mockups Móviles", "Personas Reales del Público", "Cierre con Marca"],
    styleDescription:
      "Pieza de lanzamiento que alterna comerciantes reales con mockups del catálogo digital y pedidos por WhatsApp, ideal para presentar una plataforma nueva al mercado.",
    videoSrc: "/videos/tienda-ia-asi-funciona.mp4",
    posterSrc: "/posters/tienda-ia-asi-funciona.webp",
    palette: "from-purple-500/35 via-green-950/45 to-[#07070c]",
  },

  // ================= 4. UGC, INFLUENCERS IA & EMBUDOS (14) =================
  {
    id: "ugc-01",
    title: "Influencer IA — De Preguntas Sueltas a Ventas",
    duration: "0:28",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Creadora Hiperrealista + Burbujas de Chat",
    styleHighlights: ["Acabado HD", "Pop-ups de Mensajes", "Demo Integrada"],
    styleDescription:
      "Creadora digital en terraza iluminada con luz natural rodeada de las preguntas típicas de clientes (¿Precio?, ¿Tallas?, ¿Más fotos?), resolviéndolas con una tienda automatizada.",
    videoSrc: "/videos/influencer-tiendia-hd.mp4",
    posterSrc: "/posters/influencer-tiendia-hd.webp",
    palette: "from-cyan-400/35 via-purple-950/50 to-[#07070c]",
    featuredTag: "VIRAL UGC",
  },
  {
    id: "ugc-02",
    title: "Vocero en Estudio — Sistema de Ventas para Redes",
    duration: "0:59",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Spokesperson Masculino + Píldoras Interactivas",
    styleHighlights: ["Estudio de Lujo", "Automatización Chat", "Alta Autoridad"],
    styleDescription:
      "Presentador carismático en set cálido con iluminación arquitectónica y tarjetas flotantes de beneficios que invitan a comentar una palabra clave para activar el embudo.",
    videoSrc: "/videos/vocero-estudio-tienda.mp4",
    posterSrc: "/posters/vocero-estudio-tienda.webp",
    palette: "from-amber-500/30 via-slate-950/60 to-[#07070c]",
  },
  {
    id: "ugc-03",
    title: "Boutique Fashion — Pedidos Listos en tu Celular",
    duration: "0:27",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Presentadora en Tienda Física + UI de Pedido",
    styleHighlights: ["Moda & Retail", "Notificaciones Reales", "Ritmo Dinámico"],
    styleDescription:
      "Ideal para marcas de ropa, calzado y accesorios: conecta el ambiente real de una boutique moderna con la facilidad de recibir órdenes ya totalizadas.",
    videoSrc: "/videos/influencer-boutique-live.mp4",
    posterSrc: "/posters/influencer-boutique-live.webp",
    palette: "from-emerald-400/30 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "ugc-04",
    title: "De Google Maps a tu WhatsApp — Embudo en 4 Pasos",
    duration: "0:36",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Infografía Isométrica 3D + Fórmula PAS",
    styleHighlights: ["Diagrama 3D Neón", "Guion Psicológico", "Venta de Sistemas"],
    styleDescription:
      "Explica visualmente cómo convertir búsquedas locales en clientes reales mediante escenas oscuras de alto contraste e infografías tridimensionales.",
    videoSrc: "/videos/viral-cerebro-digital-pas.mp4",
    posterSrc: "/posters/viral-cerebro-digital-pas.webp",
    palette: "from-blue-500/35 via-purple-950/55 to-[#07070c]",
  },
  {
    id: "ugc-05",
    title: "Simulación de Cierre IA — Clientes Todos los Días",
    duration: "0:38",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Motion UI Futurista & Conversación en Vivo",
    styleHighlights: ["UI Animada", "Anclaje de Oferta", "Enfoque ROAS"],
    styleDescription:
      "Compara un enlace genérico que pierde ventas frente a un sistema persuasivo que responde y califica prospectos automáticamente en WhatsApp.",
    videoSrc: "/videos/embudo-chat-ui-pro.mp4",
    posterSrc: "/posters/embudo-chat-ui-pro.webp",
    palette: "from-cyan-500/35 via-indigo-950/55 to-[#07070c]",
  },
  {
    id: "ugc-06",
    title: "Recorrido en 3 Pasos — Explora, Compara y Pide",
    duration: "0:32",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Spot Explicativo con Callouts Flotantes",
    styleHighlights: ["Claridad Total", "Zoom a Producto", "Conversión E-Commerce"],
    styleDescription:
      "Guía paso a paso al comprador mostrando tallas, carrito y envío instantáneo del pedido a WhatsApp sobre estética verde esmeralda y negro profundo.",
    videoSrc: "/videos/catalogo-paso-a-paso.mp4",
    posterSrc: "/posters/catalogo-paso-a-paso.webp",
    palette: "from-emerald-500/30 via-zinc-950/60 to-[#07070c]",
  },
  {
    id: "ugc-07",
    title: "Contenido Educativo Viral — ¿Vendes Todo el Día?",
    duration: "0:36",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Reel Orgánico de Autoridad & Guardados",
    styleHighlights: ["Crecimiento Orgánico", "Storytelling Educativo", "Alto Engagement"],
    styleDescription:
      "Formato diseñado para posicionar marcas en Instagram y TikTok sin parecer anuncio: aporta valor práctico y convierte seguidores en compradores.",
    videoSrc: "/videos/contenido-educativo-viral.mp4",
    posterSrc: "/posters/contenido-educativo-viral.webp",
    palette: "from-rose-500/30 via-indigo-950/50 to-[#07070c]",
  },
  {
    id: "ugc-08",
    title: "Dramatización UGC — Adiós a Mandar Fotos toda la Noche",
    duration: "0:17",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Actuación Empática Problema–Solución",
    styleHighlights: ["17s Ultra Directos", "Identificación Inmediata", "Tráfico Frío"],
    styleDescription:
      "Conecta emocionalmente con dueños de negocio agotados de atender por chat manual y presenta el cambio hacia un flujo ordenado con código QR.",
    videoSrc: "/videos/ugc-dramatizacion-pedidos.mp4",
    posterSrc: "/posters/ugc-dramatizacion-pedidos.webp",
    palette: "from-orange-500/30 via-red-950/45 to-[#07070c]",
  },
  {
    id: "ugc-09",
    title: "Antes vs. Después — ¿20 Fotos Sueltas o 1 Solo Link?",
    duration: "0:17",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Gancho Comparativo en Primera Persona (POV)",
    styleHighlights: ["Cámara POV en Mano", "Demostración Real", "Cierre con QR"],
    styleDescription:
      "Toma en primera persona sosteniendo el teléfono en bodega que contrasta visualmente el desorden tradicional frente a una experiencia de compra impecable.",
    videoSrc: "/videos/ugc-catalogo-antes-despues.mp4",
    posterSrc: "/posters/ugc-catalogo-antes-despues.webp",
    palette: "from-amber-500/30 via-stone-950/60 to-[#07070c]",
  },
  {
    id: "ugc-10",
    title: "Influencer en Vivo — Mientras Fabricas, Empacas y Atiendes",
    duration: "0:28",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Formato Live Shopping + Notificaciones",
    styleHighlights: ["Estética de Transmisión", "Escenas en Bodega", "Pedido Directo a WhatsApp"],
    styleDescription:
      "Simula una transmisión en vivo desde la bodega: la creadora recorre la operación diaria mientras aparecen mensajes de clientes y el pedido llega ordenado al WhatsApp.",
    videoSrc: "/videos/influencer-tiendia-envivo.mp4",
    posterSrc: "/posters/influencer-tiendia-envivo.webp",
    palette: "from-red-500/30 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "ugc-11",
    title: "Reel Educativo — La Plantilla que Cierra Ventas",
    duration: "0:31",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Tutorial Guardable + Etiquetas de Acción",
    styleHighlights: ["Plantilla en Pantalla", "Etiquetas 'Prueba Esto'", "Optimizado para Guardados"],
    styleDescription:
      "Creadora en café de negocios que entrega una plantilla de respuesta lista para copiar, con etiquetas de acción y llamados a guardar el video para disparar el alcance orgánico.",
    videoSrc: "/videos/educativo-plantilla-respuesta.mp4",
    posterSrc: "/posters/educativo-plantilla-respuesta.webp",
    palette: "from-sky-400/30 via-stone-950/55 to-[#07070c]",
  },
  {
    id: "ugc-12",
    title: "Catálogo Digital — Presentadora con Pedido en Pantalla",
    duration: "0:33",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Tipografía Editorial Serif + Demo de Pedido",
    styleHighlights: ["Titulares de Revista", "Pedido Real Totalizado", "Pago Único"],
    styleDescription:
      "Presentadora en estudio claro con titulares serif de estilo editorial que muestran el catálogo y un pedido real llegando ya totalizado, pensado para tiendas de moda y calzado.",
    videoSrc: "/videos/catalogo-digital-presentadora.mp4",
    posterSrc: "/posters/catalogo-digital-presentadora.webp",
    palette: "from-emerald-400/30 via-zinc-950/60 to-[#07070c]",
  },
  {
    id: "ugc-13",
    title: "Motion 3D — ¿Estás Cometiendo estos 5 Errores?",
    duration: "0:40",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Personaje 3D + Escenas Neón Lima",
    styleHighlights: ["Animación 3D", "Listado de Errores", "Escasez: 20 Cupos"],
    styleDescription:
      "Un personaje 3D sin rostro representa al comerciante y recorre los errores más comunes de vender por WhatsApp hasta la solución, con escenas neón y cierre de cupos limitados.",
    videoSrc: "/videos/motion3d-cinco-errores.mp4",
    posterSrc: "/posters/motion3d-cinco-errores.webp",
    palette: "from-lime-400/30 via-purple-950/55 to-[#07070c]",
    featuredTag: "3D",
  },
  {
    id: "ugc-14",
    title: "Motion 3D — ¿Pregunta el Precio y Desaparece?",
    duration: "0:38",
    category: "ugc",
    categoryLabel: "UGC & EMBUDOS IA",
    styleName: "Gancho de Dolor + Chat Fantasma",
    styleHighlights: ["Hook Identificable", "UI de Chat 3D", "Cierre con Oferta"],
    styleDescription:
      "Ataca el dolor del cliente que pregunta el precio y no vuelve a escribir, mostrando el chat abandonado y cómo un catálogo claro evita perder esa venta.",
    videoSrc: "/videos/motion3d-pregunta-precio.mp4",
    posterSrc: "/posters/motion3d-pregunta-precio.webp",
    palette: "from-green-400/30 via-violet-950/55 to-[#07070c]",
  },

  // ================= 5. MARCAS, PRODUCTO & CREADORES (9) =================
  {
    id: "mar-01",
    title: "Pura Fruta — No es solo fruta, es Pura Fruta",
    duration: "0:24",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Comercial de Producto Big Bang",
    styleHighlights: ["Explosión de Fruta", "Producto Heroico", "Cierre de Marca"],
    styleDescription:
      "El empaque de pulpa aparece en el espacio y estalla en mango, mora y maracuyá hasta formar un remolino de fruta que termina en la marca: un comercial de producto con acabado de gran campaña.",
    videoSrc: "/videos/purafruta-big-bang.mp4",
    posterSrc: "/posters/purafruta-big-bang.webp",
    palette: "from-orange-500/35 via-red-950/50 to-[#07070c]",
    featuredTag: "NUEVO",
  },
  {
    id: "mar-02",
    title: "Pura Fruta — Cuando Cartagena dice 35°",
    duration: "0:20",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Situación Local + Humor de Calor",
    styleHighlights: ["Gancho Regional", "Gotas en Primer Plano", "Pedidos con Número"],
    styleDescription:
      "Arranca con el calor de Cartagena en primer plano, muestra la frustración y la resuelve con un jugo helado de pulpa. Cierra con el empaque y el número para pedir a domicilio.",
    videoSrc: "/videos/purafruta-cartagena.mp4",
    posterSrc: "/posters/purafruta-cartagena.webp",
    palette: "from-sky-500/30 via-orange-950/45 to-[#07070c]",
  },
  {
    id: "mar-03",
    title: "Pura Fruta — ¿Qué sabor eres?",
    duration: "0:23",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Carrusel de Sabores + Pregunta al Público",
    styleHighlights: ["Un Color por Sabor", "Tipografía Gigante", "Invita a Comentar"],
    styleDescription:
      "Mango, mora, lulo y níspero desfilan con su propio color y tipografía gigante; el cierre pregunta «¿cuál eres?» para que la gente comente y la marca gane alcance.",
    videoSrc: "/videos/purafruta-sabores.mp4",
    posterSrc: "/posters/purafruta-sabores.webp",
    palette: "from-lime-400/30 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "mar-04",
    title: "Pura Fruta — Así se hace la pulpa",
    duration: "0:16",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Proceso Real + Beneficios en Pantalla",
    styleHighlights: ["Planta de Producción", "Sin Azúcar ni Conservantes", "Pídela a Domicilio"],
    styleDescription:
      "Muestra la pulpa saliendo de la planta hasta la licuadora y deja claros los beneficios (sin azúcar, sin conservantes, sin colorantes) antes de invitar a pedir.",
    videoSrc: "/videos/purafruta-proceso.mp4",
    posterSrc: "/posters/purafruta-proceso.webp",
    palette: "from-yellow-400/35 via-amber-950/45 to-[#07070c]",
  },
  {
    id: "mar-05",
    title: "Pura Fruta — El raspao más fácil del mundo",
    duration: "0:16",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Receta Viral en 3 Pasos",
    styleHighlights: ["Paso a Paso", "Macro de Textura", "14 Sabores"],
    styleDescription:
      "Receta rápida que la gente quiere guardar: rallar la pulpa congelada, leche condensada y listo. El producto queda como protagonista sin parecer anuncio.",
    videoSrc: "/videos/purafruta-raspao.mp4",
    posterSrc: "/posters/purafruta-raspao.webp",
    palette: "from-rose-500/35 via-fuchsia-950/45 to-[#07070c]",
  },
  {
    id: "mar-06",
    title: "Pura Fruta — ¿15 minutos o 30 segundos?",
    duration: "0:15",
    category: "marcas",
    categoryLabel: "MARCA & PRODUCTO",
    styleName: "Versus con Cronómetro en Pantalla",
    styleHighlights: ["Pantalla Dividida", "Cronómetros en Vivo", "Comparación Directa"],
    styleDescription:
      "Pantalla dividida con dos cronómetros: pelar y picar fruta contra licuar la pulpa. La diferencia de tiempo vende el producto sin necesidad de explicarlo.",
    videoSrc: "/videos/purafruta-versus.mp4",
    posterSrc: "/posters/purafruta-versus.webp",
    palette: "from-emerald-500/30 via-yellow-950/40 to-[#07070c]",
  },
  {
    id: "mar-07",
    title: "Raúl Galezo — Jurado del Reinado de San Pacho",
    duration: "0:22",
    category: "marcas",
    categoryLabel: "CREADOR & EVENTOS",
    styleName: "Texto Cinético + Emojis 3D de Agencia",
    styleHighlights: ["Titulares Animados", "Emojis 3D", "Ritmo de Agencia"],
    styleDescription:
      "Video grabado con celular en el evento y convertido en pieza de agencia: titulares gigantes animados, emojis 3D y cortes al ritmo de la música para la marca personal del creador.",
    videoSrc: "/videos/raul-jurado-agencia.mp4",
    posterSrc: "/posters/raul-jurado-agencia.webp",
    palette: "from-violet-500/35 via-indigo-950/50 to-[#07070c]",
    featuredTag: "NUEVO",
  },
  {
    id: "mar-08",
    title: "Raúl Galezo — ¿Quién elige a la reina?",
    duration: "0:26",
    category: "marcas",
    categoryLabel: "CREADOR & EVENTOS",
    styleName: "Presentación de Personajes + Tarjetas",
    styleHighlights: ["Tarjetas de Jurado", "Titulares Dorados", "Historia del Evento"],
    styleDescription:
      "Presenta a los tres jurados con tarjetas de personaje y titulares dorados, y cuenta la historia del reinado de principio a fin con el material grabado en la mesa del jurado.",
    videoSrc: "/videos/raul-quien-elige-reina.mp4",
    posterSrc: "/posters/raul-quien-elige-reina.webp",
    palette: "from-amber-500/30 via-purple-950/50 to-[#07070c]",
  },
  {
    id: "mar-09",
    title: "Raúl Galezo — Humor en la mesa del jurado",
    duration: "0:28",
    category: "marcas",
    categoryLabel: "CREADOR & EVENTOS",
    styleName: "Reacciones + Subtítulos Palabra a Palabra",
    styleHighlights: ["Humor Natural", "Emojis de Reacción", "Subtítulos Dinámicos"],
    styleDescription:
      "Edición de humor con las reacciones reales del creador: subtítulos palabra a palabra, emojis en el momento justo y cortes rápidos que mantienen a la gente viendo hasta el final.",
    videoSrc: "/videos/raul-humor-reacciones.mp4",
    posterSrc: "/posters/raul-humor-reacciones.webp",
    palette: "from-purple-500/30 via-stone-950/55 to-[#07070c]",
  },
];

const getPortfolioVideo = (id: string) =>
  PORTFOLIO_VIDEOS.find((v) => v.id === id) ?? PORTFOLIO_VIDEOS[0];

/* Selección balanceada de las 9 mejores piezas para carga inicial instantánea en "Todos" */
const INITIAL_FEATURED_IDS = new Set([
  "mar-01",
  "mar-07",
  "nav-01",
  "com-01",
  "cli-01",
  "ugc-01",
  "mar-06",
  "com-06",
  "ugc-02",
]);

/* 4 Pantallas Flotantes 3D del Hero (usan micro-previews de ~350KB para carga en <150ms) */
interface HeroFloatingScreen {
  id: string;
  portfolioItem: PortfolioVideo;
  previewSrc: string;
  badge: string;
  positionClass: string;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  parallaxSpeed: number;
  floatDuration: number;
  floatDelay: number;
}

const HERO_FLOATING_SCREENS: HeroFloatingScreen[] = [
  {
    id: "HERO-01",
    portfolioItem: getPortfolioVideo("nav-01"),
    previewSrc: "/previews/hero-navidad.mp4",
    badge: "NAVIDAD • STORYTELLING",
    positionClass: "xl:top-[13%] xl:left-[3.5%] lg:top-[12%] lg:left-[1.5%]",
    rotateX: 11,
    rotateY: 22,
    rotateZ: -4,
    parallaxSpeed: -145,
    floatDuration: 6.2,
    floatDelay: 0,
  },
  {
    id: "HERO-02",
    portfolioItem: getPortfolioVideo("com-01"),
    previewSrc: "/previews/hero-cerebro.mp4",
    badge: "CINE IA • ESTÉTICA NEÓN",
    positionClass: "xl:top-[13%] xl:right-[3.5%] lg:top-[12%] lg:right-[1.5%]",
    rotateX: 10,
    rotateY: -22,
    rotateZ: 4,
    parallaxSpeed: -195,
    floatDuration: 7.0,
    floatDelay: 0.8,
  },
  {
    id: "HERO-03",
    portfolioItem: getPortfolioVideo("cli-01"),
    previewSrc: "/previews/hero-clinica.mp4",
    badge: "CLÍNICAS • HIGH TICKET",
    positionClass: "xl:bottom-[8%] xl:left-[5%] lg:bottom-[7%] lg:left-[2%]",
    rotateX: -11,
    rotateY: 20,
    rotateZ: 3,
    parallaxSpeed: -95,
    floatDuration: 5.8,
    floatDelay: 1.3,
  },
  {
    id: "HERO-04",
    portfolioItem: getPortfolioVideo("ugc-01"),
    previewSrc: "/previews/hero-ugc.mp4",
    badge: "UGC IA • ALTA CONVERSIÓN",
    positionClass: "xl:bottom-[8%] xl:right-[5%] lg:bottom-[7%] lg:right-[2%]",
    rotateX: -10,
    rotateY: -20,
    rotateZ: -3,
    parallaxSpeed: -170,
    floatDuration: 6.5,
    floatDelay: 0.4,
  },
];

interface PricingPlan {
  name: string;
  badge: string;
  price: string;
  valueNum: number;
  currency: string;
  summary: string;
  idealFor: string;
  featured?: boolean;
  features: string[];
  ctaText: string;
  whatsappMsg: string;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Flash",
    badge: "PROMO · SOLO 10 CUPOS",
    price: "$100.000",
    valueNum: 100000,
    currency: "COP · pago único",
    summary: "Tú grabas, nosotros editamos: 4 anuncios listos para que los clientes te escriban por WhatsApp.",
    idealFor: "Restaurantes, tiendas de ropa, salones de belleza y gimnasios.",
    featured: false,
    features: [
      "4 videos anuncio de 15 s en vertical 9:16 (Reels, TikTok y Estados)",
      "Hechos con las fotos y videos que grabas con tu celular",
      "Voz en off, subtítulos grandes, música y botón para escribirte por WhatsApp",
      "Textos de venta incluidos, no solo edición",
      "Entrega en 48 a 72 h · 1 ronda de cambios",
    ],
    ctaText: "Quiero el plan Flash",
    whatsappMsg:
      "¡Hola Waly Marketing! Quiero mi cupo del plan *Flash ($100.000 COP)*: 4 videos de 15 s con mi material + textos de venta.",
  },
  {
    name: "Impulso",
    badge: "TODO EL MES",
    price: "$220.000",
    valueNum: 220000,
    currency: "COP · pago único",
    summary: "Para que te sigan escribiendo todo el mes, no solo un día.",
    idealFor: "Negocios con 2 promos al mes o que necesitan anuncios para 2 semanas.",
    featured: false,
    features: [
      "6 videos de 15 a 20 s",
      "2 versiones del mismo video con gancho distinto para ver cuál trae más mensajes",
      "6 flyers: 2 cuadrados y 4 verticales",
      "6 textos para la publicación y para responder por WhatsApp",
      "Entrega en 72 h · 1 ronda de cambios",
    ],
    ctaText: "Quiero el plan Impulso",
    whatsappMsg:
      "¡Hola Waly Marketing! Quiero el plan *Impulso ($220.000 COP)*: 6 videos + 6 flyers + 2 ganchos para probar.",
  },
  {
    name: "Vende Más",
    badge: "MÁS ELEGIDO",
    price: "$350.000",
    valueNum: 350000,
    currency: "COP · pago único",
    summary: "Para lanzar un producto, abrir tu negocio o llenar el WhatsApp en una fecha especial.",
    idealFor: "Lanzamientos, aperturas, Black Friday, Día de la Madre y temporadas.",
    featured: true,
    features: [
      "8 videos de 15 s + 1 video principal de 30 s",
      "Uno de ellos tipo antes / después o testimonio, según tu material",
      "9 flyers: 3 para Feed y 6 verticales",
      "6 textos con llamado a escribirte y 2 enfoques distintos para probar",
      "Voz en off, música y efectos",
      "Entrega en 5 días hábiles · 2 rondas de cambios",
    ],
    ctaText: "Quiero el plan Vende Más",
    whatsappMsg:
      "¡Hola Waly Marketing! Quiero el plan *Vende Más ($350.000 COP)*: 9 videos + 9 flyers + 6 textos para un lanzamiento.",
  },
  {
    name: "Negocio Activo",
    badge: "PLAN MENSUAL",
    price: "$900.000",
    valueNum: 900000,
    currency: "COP / mes",
    summary: "Nosotros hacemos los anuncios y los ponemos a trabajar; tú respondes los mensajes.",
    idealFor: "Restaurantes, clínicas estéticas y tiendas con catálogo constante.",
    featured: false,
    features: [
      "14 videos de 15 s y 12 flyers cada mes",
      "Gestión de Meta Ads: hasta 2 campañas activas hacia tu WhatsApp",
      "Revisión y optimización 2 veces por semana",
      "Resumen semanal por WhatsApp e informe mensual de resultados",
      "1 reunión mensual de 30 min para planear tus promos",
      "Prioridad de entrega: 24 a 48 h",
    ],
    ctaText: "Quiero el plan Negocio Activo",
    whatsappMsg:
      "¡Hola Waly Marketing! Quiero el plan mensual *Negocio Activo ($900.000 COP/mes)*: 14 videos + 12 flyers + gestión de Meta Ads.",
  },
];

const PLAN_EXTRAS = [
  { label: "Video extra de 15 s", price: "$39.000" },
  { label: "Flyer extra", price: "$15.000" },
  { label: "Guion con voz humana real", price: "desde $49.000" },
  { label: "Configuración y lanzamiento de campaña Meta Ads", price: "$150.000" },
  { label: "Optimización y seguimiento por 7 días", price: "$180.000" },
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    icon: Target,
    title: "Un gancho que frena el scroll",
    description:
      "Estudiamos qué necesita tu cliente y diseñamos los primeros 2 segundos para que deje de pasar de largo y se quede viendo tu oferta.",
  },
  {
    step: "02",
    icon: Film,
    title: "Videos y flyers listos para publicar",
    description:
      "Trabajamos con tus videos de celular o con imágenes de apoyo: voz en off, subtítulos grandes, música y textos de venta, sin costos de rodaje.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Anuncios que llevan a tu WhatsApp",
    description:
      "Publicamos y ajustamos tus anuncios en Facebook e Instagram para que la gente no solo mire: te escriba por WhatsApp para comprar.",
  },
];

/* ============================================================================
   PANTALLA FLOTANTE 3D PARA EL HERO (MICRO-PREVIEWS DE ~350KB)
   ============================================================================ */
function FloatingHeroScreenCard({
  screen,
  scrollYProgress,
  onSelect,
}: {
  screen: HeroFloatingScreen;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  onSelect: (video: PortfolioVideo) => void;
}) {
  const rawY = useTransform(scrollYProgress, [0, 0.45], [0, screen.parallaxSpeed]);
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24 });

  return (
    <motion.div
      style={{ y: smoothY }}
      className={`hidden lg:block absolute z-10 w-[166px] xl:w-[198px] perspective-1400 ${screen.positionClass}`}
    >
      <ZeroGravity
        amplitude={9}
        duration={screen.floatDuration}
        delay={screen.floatDelay}
        rotateRange={0.9}
      >
        <motion.div
          onClick={() => onSelect(screen.portfolioItem)}
          initial={{
            opacity: 0,
            scale: 0.88,
            rotateX: screen.rotateX,
            rotateY: screen.rotateY,
            rotateZ: screen.rotateZ,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotateX: screen.rotateX,
            rotateY: screen.rotateY,
            rotateZ: screen.rotateZ,
          }}
          whileHover={{
            scale: 1.07,
            rotateX: screen.rotateX * 0.2,
            rotateY: screen.rotateY * 0.2,
            rotateZ: 0,
            transition: { duration: 0.3, ease: "easeOut" },
          }}
          transition={{ duration: 0.7, delay: screen.floatDelay * 0.12 }}
          style={{ transformStyle: "preserve-3d" }}
          className="group relative rounded-2xl p-[1.5px] bg-gradient-to-br from-white/45 via-cyan-400/35 to-purple-500/45 shadow-[0_30px_80px_-15px_rgba(0,210,255,0.3)] cursor-pointer"
        >
          <div className="relative aspect-[9/15] rounded-[15px] overflow-hidden bg-[#08080f]">
            <LazyPortfolioVideo
              src={screen.previewSrc}
              poster={screen.portfolioItem.posterSrc}
              priority
              className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/45" />

            <div className="relative z-10 flex items-center justify-between px-2.5 pt-2.5">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/70 border border-white/20 backdrop-blur-md text-[9px] font-mono tracking-wider text-cyan-200">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {screen.badge}
              </span>
            </div>

            <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-11 h-11 rounded-full bg-black/60 border border-cyan-300/70 backdrop-blur-xl flex items-center justify-center shadow-[0_0_25px_rgba(0,229,255,0.5)]">
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 p-3">
              <p className="text-[10px] font-mono text-cyan-300 truncate">
                {screen.portfolioItem.styleName}
              </p>
              <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
                {screen.portfolioItem.title}
              </p>
            </div>
          </div>
        </motion.div>
      </ZeroGravity>
    </motion.div>
  );
}

/* ============================================================================
   TARJETA INTERACTIVA 3D TILT CON BRILLO ESPECULAR
   ============================================================================ */
function Tilt3DCard({
  children,
  className = "",
  maxTilt = 7.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22,
  });

  const glareX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [0, 1], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(56, 189, 248, 0.18), rgba(168, 85, 247, 0.08) 42%, transparent 75%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <div className="perspective-1400 h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`group relative h-full transition-shadow duration-500 ${className}`}
      >
        <motion.div
          style={{ background: glareBackground }}
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        />
        {children}
      </motion.div>
    </div>
  );
}

/* ============================================================================
   PÁGINA PRINCIPAL: WALY MARKETING (OPTIMIZADA PARA CARGA INSTANTÁNEA)
   ============================================================================ */
export default function WalyMarketingLanding() {
  const [activeCategory, setActiveCategory] = useState<ReelCategory>("todos");
  const [showAllInTodos, setShowAllInTodos] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideo | null>(null);
  const [unmutedCardId, setUnmutedCardId] = useState<string | null>(null);
  const [mount3DScene, setMount3DScene] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Diferir la carga de Three.js / WebGL hasta que el navegador termine de pintar el Hero
  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });

    const idleCb =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => setMount3DScene(true), { timeout: 900 })
        : window.setTimeout(() => setMount3DScene(true), 450);

    return () => {
      window.removeEventListener("resize", checkViewport);
      if (typeof window.cancelIdleCallback === "function" && typeof idleCb === "number") {
        window.cancelIdleCallback(idleCb);
      }
    };
  }, []);

  const filteredVideos =
    activeCategory === "todos"
      ? showAllInTodos
        ? PORTFOLIO_VIDEOS
        : Array.from(INITIAL_FEATURED_IDS, getPortfolioVideo)
      : PORTFOLIO_VIDEOS.filter((v) => v.category === activeCategory);

  const heroRef = useRef<HTMLElement>(null);
  const reelSectionRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroTitleY = useTransform(heroScroll, [0, 1], [0, 120]);
  const heroOpacity = useTransform(heroScroll, [0, 0.82], [1, 0]);

  const { scrollYProgress: reelScroll } = useScroll({
    target: reelSectionRef,
    offset: ["start end", "end start"],
  });
  const reelRibbonX = useTransform(reelScroll, [0, 1], ["6%", "-18%"]);

  const { scrollYProgress: pricingScroll } = useScroll({
    target: pricingRef,
    offset: ["start end", "end start"],
  });
  const sideCardsParallax = useTransform(pricingScroll, [0, 1], [40, -40]);
  const centerCardParallax = useTransform(pricingScroll, [0, 1], [-18, 22]);

  const filterTabs: { id: ReelCategory; label: string; count: number }[] = [
    { id: "todos", label: "Destacados & Todos", count: PORTFOLIO_VIDEOS.length },
    {
      id: "navidenos",
      label: "Campañas Navideñas",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "navidenos").length,
    },
    {
      id: "clinicas",
      label: "Clínicas, Belleza & Negocios",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "clinicas").length,
    },
    {
      id: "comerciales",
      label: "Comerciales B2B & Motion IA",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "comerciales").length,
    },
    {
      id: "ugc",
      label: "UGC, Influencers IA & Embudos",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "ugc").length,
    },
    {
      id: "marcas",
      label: "Marcas, Producto & Creadores",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "marcas").length,
    },
  ];

  return (
    <main className="relative min-h-screen bg-[#050505] text-white overflow-x-clip">
      <CosmicMeshOrbs />
      {mount3DScene && <AntigravityScene />}

      {/* NAVBAR FLOTANTE */}
      <header className="fixed top-5 inset-x-0 z-50 px-4 sm:px-8">
        <ZeroGravity amplitude={2.5} duration={6.5} rotateRange={0}>
          <nav className="max-w-6xl mx-auto glass-panel rounded-full px-5 sm:px-7 py-3.5 flex items-center justify-between">
            <a href="#inicio" className="flex items-center group" aria-label="Waly Marketing — Inicio">
              <img
                src="/brand/waly-wordmark.webp"
                alt="Waly Marketing"
                width={480}
                height={223}
                decoding="async"
                fetchPriority="high"
                className="h-9 sm:h-10 w-auto drop-shadow-[0_0_18px_rgba(0,229,255,0.35)] transition-transform group-hover:scale-[1.03]"
              />
            </a>

            <div className="hidden md:flex items-center gap-7 text-sm text-zinc-300">
              <a href="#reel" className="hover:text-cyan-300 transition-colors">
                Portafolio ({PORTFOLIO_VIDEOS.length})
              </a>
              <a href="#comparativa" className="hover:text-cyan-300 transition-colors">
                Ventajas IA
              </a>
              <a href="#paquetes" className="hover:text-cyan-300 transition-colors">
                Paquetes
              </a>
              <a href="#cotizador" className="hover:text-cyan-300 transition-colors">
                Cotizador
              </a>
              <a href="#faq" className="hover:text-cyan-300 transition-colors">
                FAQ
              </a>
            </div>

            <a
              href={getWhatsAppLink(
                "¡Hola Waly Marketing! Vi su página y quiero anuncios para que más clientes me escriban por WhatsApp."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("Navbar Directo")}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-600/25 hover:from-cyan-500/30 hover:to-purple-600/35 border border-cyan-400/45 text-cyan-100 transition-all shadow-[0_0_24px_rgba(0,229,255,0.22)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>WhatsApp Directo</span>
            </a>
          </nav>
        </ZeroGravity>
      </header>

      {/* ========================================================================
          1. HERO SECTION (GRAVEDAD CERO + 4 PANTALLAS 3D ULTRALIGERAS)
         ======================================================================== */}
      <section
        id="inicio"
        ref={heroRef}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 pt-32 pb-20 overflow-hidden"
      >
        {/* Solo monta las pantallas 3D de escritorio cuando el viewport es >= 1024px */}
        {isDesktop &&
          HERO_FLOATING_SCREENS.map((screen) => (
            <FloatingHeroScreenCard
              key={screen.id}
              screen={screen}
              scrollYProgress={heroScroll}
              onSelect={(video) => {
                setUnmutedCardId(null);
                trackVideoView(video.title, video.categoryLabel);
                setSelectedVideo(video);
              }}
            />
          ))}

        <motion.div
          style={{ y: heroTitleY, opacity: heroOpacity }}
          className="relative z-20 max-w-3xl xl:max-w-[54rem] mx-auto text-center px-2"
        >
          <ZeroGravity amplitude={4.5} duration={4.8} rotateRange={0.35}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border-cyan-400/35 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-cyan-100/95 uppercase">
                Anuncios en video y flyers para negocios
              </span>
            </div>
          </ZeroGravity>

          <h1
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-4xl sm:text-6xl md:text-7xl xl:text-[4.9rem] font-bold tracking-tight leading-[1.03] text-white mb-7"
          >
            Anuncios que hacen que{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 text-glow">
              tus clientes te escriban por WhatsApp.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-zinc-300 font-normal leading-relaxed mb-10">
            Tú grabas con tu celular y nosotros lo convertimos en anuncios para
            Reels, TikTok y Estados, con textos que venden y un botón directo a tu
            WhatsApp. 4 videos por $100.000 COP.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <ZeroGravity amplitude={6} duration={4.4} rotateRange={0.4}>
              <a
                href="#paquetes"
                className="group relative inline-flex items-center justify-center rounded-full p-[1.5px] overflow-hidden shadow-[0_0_55px_-8px_rgba(0,229,255,0.58)] hover:shadow-[0_0_75px_-5px_rgba(168,85,247,0.8)] transition-shadow duration-500"
              >
                <span className="absolute inset-[-200%] bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#00e5ff_30%,#a855f7_65%,#050505_100%)] animate-border-spin" />

                <span className="relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-[#090914]/90 backdrop-blur-2xl text-white font-semibold text-base sm:text-lg tracking-wide group-hover:bg-[#0d0d1f]/80 transition-colors">
                  <Sparkles className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform" />
                  <span>Ver planes y precios</span>
                  <ArrowUpRight className="w-5 h-5 text-cyan-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </a>
            </ZeroGravity>

            <ZeroGravity amplitude={4.5} duration={5.2} delay={0.35} rotateRange={0.25}>
              <a
                href="#reel"
                className="inline-flex items-center gap-2.5 px-7 py-4 sm:py-5 rounded-full glass-panel text-sm sm:text-base font-medium text-zinc-100 hover:text-cyan-200 hover:border-cyan-400/45 transition-all"
              >
                <Play className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                <span>Ver {PORTFOLIO_VIDEOS.length} Casos Reales</span>
              </a>
            </ZeroGravity>
          </div>

          {/* Barra de Confianza */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {[
              { kpi: `${PORTFOLIO_VIDEOS.length}+`, label: "Videos en Portafolio" },
              { kpi: "9:16 HD", label: "Reels, TikTok y Estados" },
              { kpi: "48 h", label: "Entrega desde" },
              { kpi: "WhatsApp", label: "Clientes que te escriben" },
            ].map((stat, idx) => (
              <ZeroGravity
                key={stat.label}
                amplitude={3}
                duration={5 + idx * 0.4}
                delay={idx * 0.2}
                rotateRange={0}
              >
                <div className="rounded-2xl glass-panel px-3.5 py-3 text-center border-white/10">
                  <p
                    style={{
                      fontFamily: "'Clash Display', var(--font-inter), sans-serif",
                    }}
                    className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-purple-300"
                  >
                    {stat.kpi}
                  </p>
                  <p className="text-[11px] text-zinc-400">{stat.label}</p>
                </div>
              </ZeroGravity>
            ))}
          </div>

          {/* Tira Móvil con Posters WebP Instantáneos (~28 KB c/u) */}
          {!isDesktop && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12 lg:hidden perspective-1000">
              {HERO_FLOATING_SCREENS.map((screen, idx) => (
                <ZeroGravity
                  key={screen.id}
                  amplitude={4.5}
                  duration={5 + idx * 0.4}
                  delay={idx * 0.2}
                >
                  <div
                    onClick={() => setSelectedVideo(screen.portfolioItem)}
                    style={{
                      transform:
                        idx % 2 === 0
                          ? "rotateX(7deg) rotateY(8deg)"
                          : "rotateX(7deg) rotateY(-8deg)",
                    }}
                    className="rounded-2xl p-[1px] bg-gradient-to-br from-white/35 via-cyan-400/30 to-purple-500/35 cursor-pointer"
                  >
                    <div className="relative aspect-[9/14] rounded-2xl overflow-hidden bg-[#08080f] p-2.5 flex flex-col justify-between text-left">
                      <img
                        src={screen.portfolioItem.posterSrc}
                        alt={screen.portfolioItem.title}
                        loading="eager"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/40" />
                      <span className="relative z-10 text-[8px] font-mono text-cyan-300 truncate">
                        {screen.badge}
                      </span>
                      <div className="relative z-10 w-8 h-8 rounded-full bg-black/55 border border-white/25 backdrop-blur-md flex items-center justify-center self-center">
                        <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                      </div>
                      <p className="relative z-10 text-[11px] font-semibold text-white line-clamp-2 leading-tight">
                        {screen.portfolioItem.title}
                      </p>
                    </div>
                  </div>
                </ZeroGravity>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* ========================================================================
          2. VIDEO SHOWCASE (CARGA PROGRESIVA + DEMANDA INTELIGENTE)
         ======================================================================== */}
      <section
        id="reel"
        ref={reelSectionRef}
        className="relative z-10 py-24 sm:py-32 px-4 sm:px-8"
      >
        <div className="overflow-hidden mb-16 pointer-events-none select-none opacity-25">
          <motion.div
            style={{ x: reelRibbonX }}
            className="flex whitespace-nowrap gap-10 text-5xl sm:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white/50 via-cyan-300/60 to-purple-400/50"
          >
            <span>CAMPAÑAS NAVIDEÑAS •</span>
            <span>CLÍNICAS & ESTÉTICA •</span>
            <span>COMERCIALES B2B •</span>
            <span>INFLUENCERS & UGC IA •</span>
            <span>EMBUDOS WHATSAPP •</span>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <ZeroGravity amplitude={3.5} duration={5} rotateRange={0}>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-4 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
                  <Film className="w-3.5 h-3.5" />
                  Portafolio Oficial • {PORTFOLIO_VIDEOS.length} Producciones Curadas
                </span>
              </ZeroGravity>
              <h2
                style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
                className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]"
              >
                Anuncios reales,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500">
                  hechos para que te escriban.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-zinc-400 text-sm sm:text-base leading-relaxed">
              Activa el audio directamente desde el icono de altavoz en cada
              tarjeta o ábrela en pantalla completa para analizar su guion y
              estilo visual.
            </p>
          </div>

          {/* Pestañas de Filtro */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12">
            {filterTabs.map((tab, i) => {
              const isActive = activeCategory === tab.id;
              return (
                <ZeroGravity
                  key={tab.id}
                  amplitude={2}
                  duration={4.8 + i * 0.35}
                  delay={i * 0.12}
                  rotateRange={0}
                >
                  <button
                    onClick={() => {
                      setUnmutedCardId(null);
                      setActiveCategory(tab.id);
                    }}
                    className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 border ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/25 to-purple-600/35 border-cyan-300/65 text-white shadow-[0_0_28px_rgba(0,229,255,0.3)]"
                        : "bg-white/[0.04] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-cyan-400/25 text-cyan-200"
                          : "bg-white/5 text-zinc-400"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                </ZeroGravity>
              );
            })}
          </div>

          {/* Grilla 3D Tilt */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredVideos.map((item, idx) => {
              const isUnmuted = unmutedCardId === item.id;
              return (
                <div key={item.id}>
                  <ZeroGravity
                    amplitude={4}
                    duration={5.6 + (idx % 4) * 0.5}
                    delay={(idx % 4) * 0.25}
                    rotateRange={0.22}
                    className="h-full"
                  >
                    <Tilt3DCard maxTilt={7} className="rounded-3xl h-full">
                      <div
                        onClick={() => {
                          setUnmutedCardId(null);
                          trackVideoView(item.title, item.categoryLabel);
                          setSelectedVideo(item);
                        }}
                        className="relative h-full w-full rounded-3xl overflow-hidden glass-panel hover:border-cyan-400/40 transition-colors p-[1px] cursor-pointer group flex flex-col"
                      >
                        <div className="relative h-full w-full rounded-[23px] overflow-hidden bg-[#07070d] flex flex-col">
                          <div className="relative aspect-[9/13] w-full overflow-hidden bg-[#0a0a12]">
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${item.palette}`}
                            />

                            <LazyPortfolioVideo
                              src={item.videoSrc}
                              poster={item.posterSrc}
                              muted={!isUnmuted}
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-transparent to-black/50 pointer-events-none" />

                            <div
                              style={{ transform: "translateZ(30px)" }}
                              className="relative z-20 p-4 flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-1.5">
                                <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-black/70 border border-white/15 backdrop-blur-md text-cyan-200">
                                  {item.categoryLabel}
                                </span>
                                {item.featuredTag && (
                                  <span className="px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-wider bg-gradient-to-r from-cyan-500/30 to-purple-500/35 border border-cyan-300/45 text-white backdrop-blur-md">
                                    {item.featuredTag}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1.5">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono bg-black/70 border border-white/15 backdrop-blur-md text-zinc-200">
                                  <Clock className="w-3 h-3 text-cyan-300" />
                                  {item.duration}
                                </span>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setUnmutedCardId(isUnmuted ? null : item.id);
                                  }}
                                  title={
                                    isUnmuted ? "Silenciar audio" : "Escuchar audio"
                                  }
                                  className={`w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center transition-all ${
                                    isUnmuted
                                      ? "bg-cyan-400 text-[#050505] border-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.6)]"
                                      : "bg-black/65 border-white/20 text-white/85 hover:text-cyan-300 hover:border-cyan-300/60"
                                  }`}
                                >
                                  {isUnmuted ? (
                                    <Volume2 className="w-3.5 h-3.5" />
                                  ) : (
                                    <VolumeX className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                <span className="w-8 h-8 rounded-full bg-black/65 border border-white/20 backdrop-blur-md flex items-center justify-center text-white/85 group-hover:text-cyan-300 group-hover:border-cyan-300/60 transition-colors">
                                  <Maximize2 className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>

                            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                              <div className="w-14 h-14 rounded-full bg-black/45 border border-white/30 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-cyan-400/25 group-hover:border-cyan-300 transition-all duration-300 shadow-[0_0_35px_rgba(0,229,255,0.4)]">
                                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                              </div>
                            </div>

                            <div className="absolute inset-x-4 bottom-3 z-10 flex flex-wrap gap-1.5 pointer-events-none">
                              {item.styleHighlights.map((pill) => (
                                <span
                                  key={pill}
                                  className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-zinc-200"
                                >
                                  {pill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#07070d] to-[#050509]">
                            <div>
                              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300 mb-2">
                                <Wand2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                                <span>{item.styleName}</span>
                              </div>
                              <h3
                                style={{
                                  fontFamily:
                                    "'Clash Display', var(--font-inter), sans-serif",
                                }}
                                className="text-xl font-semibold text-white mb-2.5 group-hover:text-cyan-200 transition-colors"
                              >
                                {item.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                                {item.styleDescription}
                              </p>
                            </div>

                            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-cyan-300">
                              <span>Ampliar video y cotizar estilo</span>
                              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </ZeroGravity>
                </div>
              );
            })}
          </div>

          {/* Botón Progresivo para desplegar todas las producciones cuando está en "Todos" */}
          {activeCategory === "todos" && !showAllInTodos && (
            <div className="mt-14 text-center">
              <ZeroGravity amplitude={4} duration={4.8} rotateRange={0}>
                <button
                  type="button"
                  onClick={() => setShowAllInTodos(true)}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full glass-panel border-cyan-400/40 text-sm sm:text-base font-semibold text-white hover:border-cyan-300 hover:text-cyan-200 transition-all shadow-[0_0_35px_rgba(0,229,255,0.22)]"
                >
                  <Plus className="w-5 h-5 text-cyan-300" />
                  <span>
                    Cargar las {PORTFOLIO_VIDEOS.length - filteredVideos.length}{" "}
                    Producciones Restantes ({PORTFOLIO_VIDEOS.length} en total)
                  </span>
                </button>
              </ZeroGravity>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================
          SECCIÓN INTERMEDIA: ARQUITECTURA DE CONVERSIÓN WALY (3 PASOS)
         ======================================================================== */}
      <section id="metodo" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-4 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
              <Sparkles className="w-3.5 h-3.5" />
              Nuestro Sistema de Ventas
            </span>
            <h2
              style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
            >
              No hacemos videos bonitos.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">
                Hacemos que tus clientes te escriban.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {METHODOLOGY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step}>
                  <ZeroGravity
                    amplitude={5}
                    duration={5.4 + idx * 0.5}
                    delay={idx * 0.3}
                    rotateRange={0.3}
                    className="h-full"
                  >
                    <div className="h-full rounded-3xl glass-panel p-8 relative overflow-hidden group hover:border-cyan-400/35 transition-colors">
                      <span
                        style={{
                          fontFamily: "'Clash Display', var(--font-inter), sans-serif",
                        }}
                        className="absolute -right-2 -top-4 text-7xl font-bold text-white/[0.04] group-hover:text-cyan-400/[0.09] transition-colors select-none"
                      >
                        {item.step}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/25 border border-cyan-300/35 flex items-center justify-center text-cyan-300 mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3
                        style={{
                          fontFamily: "'Clash Display', var(--font-inter), sans-serif",
                        }}
                        className="text-xl sm:text-2xl font-bold text-white mb-3"
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </ZeroGravity>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASOS DE ÉXITO + COMPARATIVA TRADICIONAL VS IA (ANCLAJE DE PRECIO) */}
      <ResultsSocialProofSection />
      <ComparisonSection />

      {/* ========================================================================
          3. OFERTAS Y PAQUETES (PRICING CARDS EN 3D — GLASSMORPHISM)
         ======================================================================== */}
      <section
        id="paquetes"
        ref={pricingRef}
        className="relative z-10 py-24 sm:py-32 px-4 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <ZeroGravity amplitude={4} duration={4.6} rotateRange={0}>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-purple-300 mb-4 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30">
                <Zap className="w-3.5 h-3.5 text-cyan-300" />
                Planes y precios
              </span>
            </ZeroGravity>
            <h2
              style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5"
            >
              Más anuncios,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
                más clientes escribiéndote.
              </span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Elige tu plan y escríbenos por WhatsApp. Empezamos en cuanto nos
              envíes tu logo, tus precios y tus fotos o videos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-6 items-stretch">
            {PRICING_PLANS.map((plan, index) => {
              const isFeatured = Boolean(plan.featured);
              return (
                <motion.div
                  key={plan.name}
                  style={{
                    y: isFeatured ? centerCardParallax : sideCardsParallax,
                  }}
                  className={isFeatured ? "xl:-mt-6 xl:mb-6 z-20" : "z-10"}
                >
                  <ZeroGravity
                    amplitude={isFeatured ? 8 : 6}
                    duration={isFeatured ? 5.2 : 6.1 + index * 0.4}
                    delay={index * 0.4}
                    rotateRange={0.35}
                    className="h-full"
                  >
                    <Tilt3DCard maxTilt={8} className="rounded-3xl h-full">
                      <div
                        className={`relative h-full rounded-3xl overflow-hidden p-[1.5px] transition-all duration-500 ${
                          isFeatured
                            ? "shadow-[0_28px_95px_-15px_rgba(0,229,255,0.42)]"
                            : "bg-gradient-to-b from-white/25 via-white/8 to-purple-500/20 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)]"
                        }`}
                      >
                        {isFeatured && (
                          <div className="pointer-events-none absolute inset-[-180%] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,#00e5ff_22%,#a855f7_50%,transparent_75%,#00e5ff_100%)] animate-border-spin" />
                        )}

                        <div
                          className={`relative h-full rounded-[22.5px] p-7 sm:p-9 flex flex-col justify-between backdrop-blur-xl ${
                            isFeatured
                              ? "bg-gradient-to-b from-[#0e1226]/95 via-[#090915]/96 to-[#06060b]/98"
                              : "bg-gradient-to-b from-white/[0.07] via-[#08080f]/90 to-[#050508]/95"
                          }`}
                        >
                          {isFeatured && (
                            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-48 rounded-full bg-cyan-400/20 blur-3xl" />
                          )}

                          <div>
                            <div className="flex items-center justify-between gap-2 mb-6">
                              <span
                                className={`text-[11px] font-mono tracking-widest uppercase px-3.5 py-1.5 rounded-full border ${
                                  isFeatured
                                    ? "bg-cyan-400/15 border-cyan-300/50 text-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                                    : "bg-white/5 border-white/15 text-zinc-300"
                                }`}
                              >
                                {plan.badge}
                              </span>
                              {isFeatured ? (
                                <Crown className="w-5 h-5 text-cyan-300" />
                              ) : (
                                <Layers className="w-5 h-5 text-white/40" />
                              )}
                            </div>

                            <h3
                              style={{
                                fontFamily:
                                  "'Clash Display', var(--font-inter), sans-serif",
                              }}
                              className="text-2xl sm:text-3xl font-bold text-white mb-2"
                            >
                              {plan.name}
                            </h3>
                            <p className="text-sm text-zinc-400 leading-relaxed mb-7">
                              {plan.summary}
                            </p>

                            <div className="pb-7 mb-7 border-b border-white/10 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <span
                                style={{
                                  fontFamily:
                                    "'Clash Display', var(--font-inter), sans-serif",
                                }}
                                className={`text-4xl sm:text-5xl font-bold tracking-tight ${
                                  isFeatured
                                    ? "text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-purple-300"
                                    : "text-white"
                                }`}
                              >
                                {plan.price}
                              </span>
                              <span className="text-sm font-mono text-cyan-300/80">
                                {plan.currency}
                              </span>
                            </div>

                            <ul className="space-y-4 mb-9">
                              {plan.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-3 text-sm text-zinc-200/90"
                                >
                                  <span
                                    className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                                      isFeatured
                                        ? "bg-cyan-400/20 text-cyan-300 border border-cyan-300/40"
                                        : "bg-purple-500/20 text-purple-300 border border-purple-400/30"
                                    }`}
                                  >
                                    <Check className="w-3 h-3" />
                                  </span>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>

                            <p className="text-xs text-zinc-300 leading-relaxed mb-8 rounded-xl bg-black/55 border border-white/10 px-3.5 py-3">
                              <span className="font-semibold text-cyan-200">Ideal para: </span>
                              {plan.idealFor}
                            </p>
                          </div>

                          <ZeroGravity amplitude={2.5} duration={4.2} rotateRange={0}>
                            <a
                              href={getWhatsAppLink(plan.whatsappMsg)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackWhatsAppClick(
                                  `Paquete: ${plan.name}`,
                                  plan.valueNum
                                )
                              }
                              className={`w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                                isFeatured
                                  ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white shadow-[0_10px_35px_-5px_rgba(0,229,255,0.55)] hover:brightness-110"
                                  : "bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-cyan-300/50"
                              }`}
                            >
                              <span>{plan.ctaText}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </ZeroGravity>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </ZeroGravity>
                </motion.div>
              );
            })}
          </div>

          {/* Extras para ampliar cualquier paquete + aviso de pauta */}
          <div className="mt-14 rounded-3xl glass-panel border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-5">
              <Plus className="w-4 h-4 text-cyan-300" />
              <h3 className="text-sm font-mono uppercase tracking-[0.18em] text-cyan-200">
                Extras para cualquier paquete
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PLAN_EXTRAS.map((extra) => (
                <div
                  key={extra.label}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3.5 flex flex-col gap-1"
                >
                  <span className="text-sm text-zinc-200">{extra.label}</span>
                  <span className="text-base font-semibold text-white">{extra.price} COP</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs sm:text-sm text-zinc-400">
              <span className="font-semibold text-amber-200">Importante:</span> los precios
              son por la producción y la gestión. La pauta (lo que cobra Facebook/Instagram
              por mostrar tus anuncios) no está incluida: la pagas directamente a Meta.
              Sugerimos empezar con $10.000 a $15.000 diarios; por ejemplo, $15.000 durante
              7 días son $105.000.
            </p>
          </div>

          {/* Sello de Garantía, Cupos de Temporada y Medios de Pago */}
          <GuaranteeAndPaymentsBar />
        </div>
      </section>

      {/* RECOMENDADOR INTERACTIVO DE CAMPAÑA + PREGUNTAS FRECUENTES */}
      <SmartQuoteSection />
      <FaqSection />

      {/* ========================================================================
          4. FOOTER CTA (FADE UP + BOTÓN WHATSAPP CON PULSO LUMINOSO)
         ======================================================================== */}
      <footer
        id="contacto"
        className="relative z-10 pt-20 pb-20 px-4 sm:px-8 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 55 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[2.5rem] glass-panel px-6 sm:px-14 py-16 sm:py-24 overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-28 left-1/2 -translate-x-1/2 w-[520px] h-[300px] rounded-full bg-gradient-to-r from-purple-600/35 via-cyan-400/30 to-emerald-400/25 blur-[110px]" />

            <ZeroGravity amplitude={3.5} duration={5} rotateRange={0}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-xs font-mono text-emerald-200 uppercase tracking-widest mb-7">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Atención Inmediata • {WHATSAPP_DISPLAY}
              </div>
            </ZeroGravity>

            <h2
              style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
              className="relative z-10 text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.06] max-w-3xl mx-auto mb-6"
            >
              ¿Listo para{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-emerald-300 to-purple-400">
                que tus clientes te escriban
              </span>{" "}
              todos los días?
            </h2>

            <p className="relative z-10 text-zinc-300/90 text-base sm:text-lg max-w-xl mx-auto mb-12">
              Escríbenos ahora al{" "}
              <span className="text-white font-semibold">{WHATSAPP_DISPLAY}</span>{" "}
              y te decimos qué plan le sirve a tu negocio para empezar a recibir
              mensajes de clientes.
            </p>

            <div className="relative z-10 inline-flex items-center justify-center">
              <ZeroGravity amplitude={6} duration={4.5} rotateRange={0.3}>
                <div className="relative inline-flex items-center justify-center">
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 blur-xl opacity-45 animate-pulse" />
                  <a
                    href={getWhatsAppLink(
                      "¡Hola Waly Marketing! Quiero que más clientes me escriban por WhatsApp. ¿Qué plan me recomiendan para mi negocio?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick("Footer CTA Principal")}
                    className="relative inline-flex items-center gap-3.5 px-8 sm:px-11 py-4 sm:py-5 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-[#04110b] font-bold text-base sm:text-lg shadow-[0_0_50px_rgba(16,185,129,0.65)] hover:scale-105 transition-transform duration-300"
                  >
                    <MessageCircle className="w-6 h-6 fill-[#04110b]" />
                    <span>Escribir a WhatsApp ({WHATSAPP_DISPLAY})</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </ZeroGravity>
            </div>
          </motion.div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 px-2">
            <p>
              © {new Date().getFullYear()} Waly Marketing. Anuncios en video y flyers para que
              tus clientes te escriban por WhatsApp.
            </p>
            <div className="flex items-center gap-6 text-zinc-400">
              <a href="#reel" className="hover:text-cyan-300 transition-colors">
                Portafolio
              </a>
              <a href="#paquetes" className="hover:text-cyan-300 transition-colors">
                Paquetes
              </a>
              <a
                href={getWhatsAppLink("¡Hola Waly Marketing! Quiero más información.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-300 transition-colors font-medium"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-50">
        <ZeroGravity amplitude={4} duration={3.8} rotateRange={0}>
          <a
            href={getWhatsAppLink(
              "¡Hola Waly Marketing! Vi su página web y me gustaría cotizar un proyecto."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Boton Flotante WhatsApp")}
            aria-label="Contactar por WhatsApp"
            className="group relative flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 text-[#04110b] font-bold text-sm shadow-[0_10px_35px_rgba(16,185,129,0.55)] hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-5 h-5 fill-[#04110b]" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </ZeroGravity>
      </div>

      {/* ========================================================================
          MODAL REPRODUCTOR CINEMATOGRÁFICO
         ======================================================================== */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl glass-panel overflow-hidden border border-cyan-400/35 grid grid-cols-1 md:grid-cols-12"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:text-cyan-300 transition-colors"
                aria-label="Cerrar reproductor"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-5 bg-black flex items-center justify-center min-h-[340px]">
                <video
                  key={selectedVideo.videoSrc}
                  src={selectedVideo.videoSrc}
                  poster={selectedVideo.posterSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[76vh] object-contain bg-black"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between bg-gradient-to-br from-[#0b0d1a] via-[#080810] to-[#050508]">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-cyan-500/15 border border-cyan-400/30 text-cyan-200">
                      {selectedVideo.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-zinc-300">
                      <Clock className="w-3 h-3 text-cyan-300" />
                      {selectedVideo.duration}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'Clash Display', var(--font-inter), sans-serif",
                    }}
                    className="text-2xl sm:text-3xl font-bold text-white mb-3"
                  >
                    {selectedVideo.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm font-medium text-purple-300 mb-5">
                    <Palette className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>Estilo: {selectedVideo.styleName}</span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                    {selectedVideo.styleDescription}
                  </p>

                  <div className="mb-8">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                      Elementos clave de este estilo:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedVideo.styleHighlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 border border-white/15 text-cyan-100"
                        >
                          ✦ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={getWhatsAppLink(
                    `¡Hola Waly Marketing! Me encantó el video "${selectedVideo.title}" (Estilo: ${selectedVideo.styleName}) y quiero cotizar uno similar para mi negocio.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(`Modal Estilo: ${selectedVideo.title}`)
                  }
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white font-semibold text-sm sm:text-base shadow-[0_10px_35px_-5px_rgba(0,229,255,0.5)] hover:brightness-110 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Cotizar este estilo por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
