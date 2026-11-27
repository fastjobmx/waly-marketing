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
  Sliders,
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
    waly: "48 a 72 horas hábiles listo para publicar",
  },
  {
    criterion: "Inversión promedio",
    traditional: "$2.500.000 a $6.000.000 COP por comercial",
    waly: "Desde $100.000 COP (fracción del costo)",
  },
  {
    criterion: "Logística y productos",
    traditional: "Enviar inventario físico, alquilar locación y actores",
    waly: "Solo fotos desde tu celular o recreación 100 % con IA",
  },
  {
    criterion: "Estrategia comercial",
    traditional: "Video estético sin estructura de conversión",
    waly: "Guion neuro-persuasivo + llamado directo a WhatsApp",
  },
  {
    criterion: "Pruebas en Meta Ads",
    traditional: "Cambiar una toma obliga a grabar todo de nuevo",
    waly: "Múltiples ganchos y ángulos A/B para escalar ROAS",
  },
];

export function ComparisonSection() {
  return (
    <section id="comparativa" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-4 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
            <Sparkles className="w-3.5 h-3.5" />
            Ventaja Injusta para tu Negocio
          </span>
          <h2
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            ¿Por qué las marcas migran al{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400">
              Cine Comercial con IA?
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Obtienes el impacto visual de una gran productora sin pagar costos
            inflados ni perder semanas esperando entregas.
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
              Waly Marketing (IA + Embudos)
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
            Estados Unidos utilizan nuestros creativos para dominar su pauta.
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
            Apruebas el guion antes de producir + ronda de ajustes incluida
          </h4>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Trabajamos con cupos semanales controlados en temporada alta para
            cumplir nuestra promesa de entrega ágil en{" "}
            <span className="text-zinc-200 font-medium">48 a 72 horas hábiles</span>.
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
          Inicio inmediato una vez confirmado tu cupo por WhatsApp.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   4. MINI-RECOMENDADOR INTERACTIVO EN 2 CLICS ("ARMA TU CAMPAÑA")
   ============================================================================ */
const BUSINESS_NICHES = [
  {
    id: "ecommerce",
    label: "Productos / Regalos / E-Commerce",
    styleRec: "Storytelling Sensorial + Catálogo a WhatsApp",
  },
  {
    id: "clinica",
    label: "Clínica / Estética / Salón de Belleza",
    styleRec: "Autoridad Visual + Transformación & Agenda",
  },
  {
    id: "b2b",
    label: "Construcción / Inmobiliaria / B2B",
    styleRec: "Vocero Corporativo + Motion Graphics con Tracking",
  },
  {
    id: "digital",
    label: "Infoproducto / Software / Marca Personal",
    styleRec: "Fórmula Viral PAS + Simulación UI en Vivo",
  },
];

const GOALS = [
  {
    id: "validar",
    label: "Probar rápido con 1 Video Ganador",
    planName: "Impulso Navideño",
    price: "$100.000 COP",
    valueNum: 100000,
    reason:
      "Perfecto para lanzar tu oferta esta misma semana en Reels, estados y anuncios con mínima inversión.",
  },
  {
    id: "escalar",
    label: "Multiplicar mensajes con Meta Ads",
    planName: "Campaña Waly",
    price: "$450.000 COP",
    valueNum: 450000,
    reason:
      "La combinación más rentable: 3 ángulos de video distintos + copy + configuración experta de tu pauta hacia WhatsApp.",
  },
  {
    id: "ecosistema",
    label: "Sistema Completo (5 Videos + Web + Pauta)",
    planName: "Ecosistema Digital",
    price: "$1.200.000 COP",
    valueNum: 1200000,
    reason:
      "Ideal para marcas decididas a dominar su nicho con página de alta conversión, 5 creativos y gestión continua.",
  },
];

export function CampaignRecommenderSection() {
  const [selectedNiche, setSelectedNiche] = useState(BUSINESS_NICHES[0]);
  const [selectedGoal, setSelectedGoal] = useState(GOALS[1]);

  const customWaMessage = `¡Hola Waly Marketing! Usé el recomendador web:\n• Mi negocio: *${selectedNiche.label}*\n• Mi meta: *${selectedGoal.label}*\n• Paquete recomendado: *${selectedGoal.planName} (${selectedGoal.price})*\n• Estilo sugerido: *${selectedNiche.styleRec}*\nQuiero recibir asesoría para empezar.`;

  return (
    <section id="cotizador" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-[2rem] glass-panel p-6 sm:p-12 border border-cyan-400/30 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
              <Sliders className="w-3.5 h-3.5" />
              Diagnóstico Interactivo en 10 Segundos
            </span>
            <h2
              style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
              className="text-2xl sm:text-4xl font-bold text-white mb-2"
            >
              Descubre qué paquete y estilo necesita tu negocio
            </h2>
            <p className="text-zinc-400 text-sm">
              Selecciona tu rubro y tu objetivo para armar tu recomendación a
              medida.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Selectores */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  1. ¿Cuál es el giro de tu negocio?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BUSINESS_NICHES.map((niche) => {
                    const active = selectedNiche.id === niche.id;
                    return (
                      <button
                        key={niche.id}
                        type="button"
                        onClick={() => setSelectedNiche(niche)}
                        className={`text-left px-4 py-3 rounded-2xl text-xs sm:text-sm font-medium border transition-all ${
                          active
                            ? "bg-cyan-400/15 border-cyan-300/60 text-white shadow-[0_0_20px_rgba(0,229,255,0.2)]"
                            : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                        }`}
                      >
                        {niche.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  2. ¿Qué resultado buscas lograr ahora mismo?
                </p>
                <div className="space-y-2.5">
                  {GOALS.map((goal) => {
                    const active = selectedGoal.id === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => setSelectedGoal(goal)}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-medium border transition-all ${
                          active
                            ? "bg-purple-500/20 border-purple-400/60 text-white shadow-[0_0_20px_rgba(168,85,247,0.22)]"
                            : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                        }`}
                      >
                        <span>{goal.label}</span>
                        <span className="font-mono text-xs text-cyan-300">
                          {goal.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Tarjeta de Resultado Recomendado */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-[#0e1328] to-[#070811] border border-cyan-400/40 p-6 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,229,255,0.3)]">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-emerald-400/15 border border-emerald-400/35 text-emerald-200 mb-4">
                ✦ Recomendación Ideal para Ti
              </span>

              <h3
                style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
                className="text-2xl sm:text-3xl font-bold text-white mb-1"
              >
                {selectedGoal.planName}
              </h3>
              <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 mb-4">
                {selectedGoal.price}
              </p>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                {selectedGoal.reason}
              </p>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 mb-6">
                <p className="text-[10px] font-mono uppercase text-zinc-400 mb-1">
                  Estilo audiovisual sugerido:
                </p>
                <p className="text-xs font-semibold text-cyan-200">
                  {selectedNiche.styleRec}
                </p>
              </div>

              <a
                href={buildWaLink(customWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(
                    `Recomendador: ${selectedGoal.planName}`,
                    selectedGoal.valueNum
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-[#04110b] font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.45)] hover:brightness-110 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-[#04110b]" />
                <span>Enviar mi Diagnóstico a WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   5. PREGUNTAS FRECUENTES (ACORDEÓN ANTI-OBJECIONES)
   ============================================================================ */
const FAQ_ITEMS = [
  {
    q: "¿Necesito enviar mis productos físicos o grabarme frente a cámara?",
    a: "No es necesario. Podemos trabajar únicamente con fotografías tomadas desde tu celular, capturas de tu página/catálogo o generar voceros, escenarios e iluminación 100 % con Inteligencia Artificial hiperrealista.",
  },
  {
    q: "¿En cuánto tiempo entregan mis videos y campañas?",
    a: "El paquete Impulso Navideño se entrega entre 48 y 72 horas hábiles tras definir el ángulo del guion. Campaña Waly (3 videos + configuración Meta Ads) toma de 3 a 5 días hábiles, y el Ecosistema Digital completo entre 5 y 7 días hábiles.",
  },
  {
    q: "¿El precio de Campaña Waly o Ecosistema incluye el dinero que cobra Facebook/Meta?",
    a: "Nuestros paquetes cubren toda la producción creativa, guiones, configuración técnica, segmentación y estructura estratégica. El presupuesto publicitario (lo que inviertes en circulación dentro de Meta Ads) se paga directamente desde tu cuenta publicitaria para total transparencia; puedes iniciar desde $20.000–$30.000 COP diarios.",
  },
  {
    q: "¿Qué pasa si quiero ajustar algún texto, escena o locución del video?",
    a: "Primero validamos contigo la idea y estructura del guion antes de renderizar. Además, todos nuestros paquetes incluyen ronda de ajustes sobre textos, ritmo o detalles visuales para que quedes 100 % satisfecho.",
  },
  {
    q: "¿Trabajan también con negocios fuera de mi ciudad o en otros países?",
    a: "¡Sí! Todo el proceso es 100 % digital y ágil por WhatsApp. Hemos producido piezas para negocios en Bogotá, Medellín, Huila y toda Colombia, así como campañas en español e inglés para clínicas y empresas en Miami y Houston (EE. UU.).",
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
