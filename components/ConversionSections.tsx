"use client";

import React, { useState } from "react";
import {
  Check,
  X,
  ShieldCheck,
  Clock,
  CreditCard,
  ChevronDown,
  Sparkles,
  MessageCircle,
  ArrowUpRight,
  Star,
  Flame,
  TrendingUp,
} from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";

const WHATSAPP_NUMBER = "573022323472";

function buildWaLink(msg: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ============================================================================
   1. TABLA COMPARATIVA: PRODUCTORA TRADICIONAL VS. WALY MARKETING IA
   ============================================================================ */
const COMPARISON_ROWS = [
  {
    criterion: "Tiempo de entrega",
    traditional: "2 a 4 semanas entre rodaje y edición",
    waly: "Desde 48 horas, listo para publicar",
  },
  {
    criterion: "Inversión promedio",
    traditional: "$2.500.000 a $6.000.000 COP por comercial",
    waly: "Desde $100.000 COP (fracción del costo)",
  },
  {
    criterion: "Logística y productos",
    traditional: "Enviar inventario físico, alquilar locación y actores",
    waly: "Tus fotos y videos de celular o imágenes de apoyo",
  },
  {
    criterion: "Estrategia comercial",
    traditional: "Video estético sin estructura de conversión",
    waly: "Textos de venta y botón directo para que te escriban por WhatsApp",
  },
  {
    criterion: "Pruebas en Meta Ads",
    traditional: "Cambiar una toma obliga a grabar todo de nuevo",
    waly: "Varios ganchos para probar cuál trae más mensajes",
  },
];

export function ComparisonSection() {
  return (
    <section id="comparativa" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-4 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
            <Sparkles className="w-3.5 h-3.5" />
            Productora tradicional vs. Waly
          </span>
          <h2
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            ¿Por qué los negocios prefieren{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400">
              anuncios rápidos y listos para vender?
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Anuncios que se ven profesionales y llevan a tus clientes a WhatsApp, sin
            pagar una productora ni esperar semanas.
          </p>
        </div>

        <div className="rounded-3xl glass-panel overflow-hidden border border-white/15">
          {/* Encabezado Desktop */}
          <div className="hidden md:grid md:grid-cols-12 bg-white/[0.04] border-b border-white/10 px-8 py-5 text-xs font-mono uppercase tracking-wider">
            <div className="col-span-3 text-zinc-400">Factor Clave</div>
            <div className="col-span-4 text-zinc-400 flex items-center gap-2">
              <X className="w-4 h-4 text-rose-400" />
              Agencia / Rodaje Tradicional
            </div>
            <div className="col-span-5 text-cyan-300 font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              Waly Marketing
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 sm:px-8 py-5 items-center hover:bg-white/[0.025] transition-colors"
              >
                <div className="md:col-span-3 font-semibold text-white text-sm sm:text-base">
                  {row.criterion}
                </div>

                <div className="md:col-span-4 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400">
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                    <X className="w-3 h-3" />
                  </span>
                  <span>{row.traditional}</span>
                </div>

                <div className="md:col-span-5 flex items-start gap-2.5 text-xs sm:text-sm text-cyan-50 font-medium bg-gradient-to-r from-cyan-500/10 to-purple-500/10 md:bg-none p-3 md:p-0 rounded-xl border border-cyan-400/20 md:border-0">
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{row.waly}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   2. CASOS DE ÉXITO Y PRUEBA SOCIAL POR INDUSTRIA
   ============================================================================ */
const SUCCESS_STORIES = [
  {
    sector: "Clínicas & Estética High-Ticket",
    location: "Miami · Houston · Colombia",
    metric: "+3x Valoraciones Calificadas",
    quote:
      "Pasamos de subir flyers estáticos que nadie miraba a tener anuncios con vocera y panel de resultados que nos agendan pacientes todas las semanas.",
    author: "Dirección Comercial · Sector Salud & Estética",
  },
  {
    sector: "Temporada Navideña & Regalos",
    location: "Bogotá · Medellín",
    metric: "Pedidos Mayoristas y al Detal",
    quote:
      "Solo enviamos las fotos de nuestras anchetas y en menos de 3 días teníamos un comercial navideño que parece de televisión cerrando lotes por WhatsApp.",
    author: "Gerencia · E-Commerce de Regalos Corporativos",
  },
  {
    sector: "Construcción, ARL & Servicios B2B",
    location: "Cobertura Nacional",
    metric: "-58% Costo por Conversación",
    quote:
      "Los titulares dinámicos detrás de la presentadora y el llamado directo a cotizar cuadrilla hicieron que nos escribieran ingenieros listos para afiliar.",
    author: "Líder de Captación · Asesoría Empresarial",
  },
];

export function ResultsSocialProofSection() {
  return (
    <section id="resultados" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-emerald-300 mb-4 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25">
              <TrendingUp className="w-3.5 h-3.5" />
              Impacto Comercial Comprobado
            </span>
            <h2
              style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
            >
              Resultados reales en{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-purple-400">
                múltiples industrias.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-400 text-sm sm:text-base">
            Desde comercios locales en Colombia hasta clínicas estéticas en
            Estados Unidos usan nuestros anuncios para que sus clientes les escriban.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {SUCCESS_STORIES.map((story, i) => (
            <div
              key={story.sector}
              style={
                {
                  "--zg-amp": "4.5px",
                  "--zg-dur": `${5.5 + i * 0.5}s`,
                  "--zg-del": `${i * 0.3}s`,
                  "--zg-rot": "0.2deg",
                } as React.CSSProperties
              }
              className="zero-g-anim h-full"
            >
              <div className="h-full rounded-3xl glass-panel p-7 sm:p-8 flex flex-col justify-between border border-white/15 hover:border-cyan-400/35 transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-1 text-amber-300">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-300 text-amber-300"
                        />
                      ))}
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-400/15 border border-emerald-400/35 text-emerald-200">
                      {story.metric}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-6 italic">
                    “{story.quote}”
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{story.sector}</p>
                  <p className="text-xs text-cyan-300/85 font-mono mt-0.5">
                    {story.location} · {story.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   3. BANNER DE GARANTÍA, URGENCIA DE TEMPORADA Y MÉTODOS DE PAGO
   ============================================================================ */
export function GuaranteeAndPaymentsBar() {
  const paymentMethods = [
    "Bancolombia",
    "Nequi",
    "Daviplata",
    "Bre-B / PSE",
    "Zelle / PayPal (Internacional)",
  ];

  return (
    <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Garantía + Escasez */}
      <div className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8 border border-cyan-400/25 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/25 border border-emerald-300/40 flex items-center justify-center text-emerald-300">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 mb-1.5">
            <Flame className="w-3.5 h-3.5" />
            Garantía Waly + Cupos Semanales Limitados
          </div>
          <h4
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-lg sm:text-xl font-bold text-white mb-1.5"
          >
            Apruebas la idea antes de producir + rondas de cambios incluidas
          </h4>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Trabajamos con cupos semanales para cumplir las entregas: desde{" "}
            <span className="text-zinc-200 font-medium">48 horas</span>, contadas
            desde que recibimos tu material completo.
          </p>
        </div>
      </div>

      {/* Métodos de Pago */}
      <div className="lg:col-span-5 rounded-3xl glass-panel p-6 sm:p-8 border border-white/15 flex flex-col justify-center">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
          <CreditCard className="w-4 h-4" />
          Medios de Pago en Colombia y Exterior
        </div>
        <div className="flex flex-wrap gap-2">
          {paymentMethods.map((method) => (
            <span
              key={method}
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/[0.06] border border-white/15 text-zinc-200"
            >
              {method}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-zinc-500 mt-3 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          Flash se paga por adelantado; los demás planes, 50 % al iniciar y 50 % antes de la entrega final.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   5. PREGUNTAS FRECUENTES (ACORDEÓN ANTI-OBJECIONES)
   ============================================================================ */
const FAQ_ITEMS = [
  {
    q: "¿Necesito enviar mis productos físicos o grabarme frente a cámara?",
    a: "No. Trabajamos con los videos y fotos que tomes con tu celular, capturas de tu catálogo o imágenes de apoyo generadas con IA. Las imágenes generadas son de apoyo visual y no representan fielmente tu producto real. No incluye grabación presencial.",
  },
  {
    q: "¿En cuánto tiempo entregan mis videos y campañas?",
    a: "Flash se entrega en 48 a 72 horas, Impulso en 72 horas y Vende Más en 5 días hábiles. En el plan mensual Negocio Activo tienes prioridad: 24 a 48 horas por pieza. Los tiempos cuentan desde que recibimos tu material completo: logo, precios, promociones y fotos o videos.",
  },
  {
    q: "¿El precio incluye lo que cobra Facebook/Instagram por mostrar los anuncios?",
    a: "No. Nuestros planes cubren la producción y, según el plan, la configuración o gestión de tus campañas. La pauta la pagas directamente a Meta desde tu cuenta. Sugerimos empezar con $10.000 a $15.000 diarios (por ejemplo, $15.000 durante 7 días son $105.000). La gestión no garantiza ventas: los resultados dependen de tu oferta, el presupuesto y la atención por WhatsApp.",
  },
  {
    q: "¿Qué pasa si quiero ajustar algún texto, escena o locución del video?",
    a: "Primero apruebas la idea antes de producir. Flash e Impulso incluyen 1 ronda de cambios y Vende Más 2 rondas, siempre que se respete la idea aprobada. Los cambios adicionales se cotizan aparte.",
  },
  {
    q: "¿Trabajan también con negocios fuera de mi ciudad o en otros países?",
    a: "¡Sí! Todo el proceso es 100 % digital y por WhatsApp. Hemos producido piezas para negocios en Bogotá, Medellín, Huila y toda Colombia, así como campañas en español e inglés para clínicas y empresas en Miami y Houston (EE. UU.).",
  },
  {
    q: "¿Puedo pedir un solo video, uno más largo o solo la campaña de Meta Ads?",
    a: "Sí. En el cotizador inteligente puedes armar tu pedido a la medida: un video de hasta 40 s, uno más largo de 60 o 90 s, un video explicativo, la edición de algo que grabaste, un video largo para YouTube o solo la configuración de tus anuncios. Te muestra el precio al instante y te avisa si te sale mejor un plan.",
  },
  {
    q: "¿Cómo es el pago?",
    a: "El plan Flash se paga por adelantado. Impulso, Vende Más y Negocio Activo se pagan 50 % al iniciar y 50 % antes de entregar los archivos finales. Aceptamos Bancolombia, Nequi, Daviplata, Bre-B/PSE y, desde el exterior, Zelle o PayPal.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-purple-300 mb-4 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30">
            Resolvemos tus Dudas
          </span>
          <h2
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            Preguntas{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">
              Frecuentes
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl glass-panel border transition-colors ${
                  isOpen ? "border-cyan-400/45" : "border-white/10 hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-cyan-300 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/10">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
