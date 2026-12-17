"use client";

import React from "react";
import {
  Globe,
  CalendarDays,
  Users,
  Check,
  X,
  MessageCircle,
  ArrowUpRight,
  Megaphone,
  Wrench,
  Crown,
} from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";

/* ============================================================================
   MÁS SERVICIOS: MANEJO DE REDES, WEB Y CATÁLOGOS, EVENTOS Y ARRANQUE
   Fuente: brochures de servicios y de redes de Waly Marketing (dic. 2026)
   ============================================================================ */

const WHATSAPP_NUMBER = "573244094836";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const SOCIAL_PLANS = [
  {
    name: "Presencia",
    price: "$350.000",
    valueNum: 350000,
    summary: "Para no dejar las redes abandonadas.",
    featured: false,
    includes: [
      "1 red social",
      "12 publicaciones al mes",
      "8 flyers y 4 videos cortos",
      "Plan de contenidos y textos",
      "Programación y publicación",
    ],
    excludes: ["Informe mensual", "Gestión de pauta"],
  },
  {
    name: "Crecimiento",
    price: "$550.000",
    valueNum: 550000,
    summary: "Para publicar casi todos los días.",
    featured: true,
    includes: [
      "2 redes sociales",
      "20 publicaciones al mes",
      "12 flyers y 8 videos cortos",
      "8 historias",
      "Plan de contenidos y textos",
      "Informe mensual",
    ],
    excludes: ["Gestión de pauta"],
  },
  {
    name: "Total",
    price: "$1.100.000",
    valueNum: 1100000,
    summary: "Contenido y publicidad en un solo plan.",
    featured: false,
    includes: [
      "2 redes sociales",
      "28 publicaciones al mes",
      "16 flyers y 12 videos cortos",
      "12 historias",
      "Plan de contenidos y textos",
      "Informe mensual",
      "Gestión de pauta en Meta Ads",
    ],
    excludes: [],
  },
];

const SOCIAL_ADDONS = [
  { label: "Respuesta a comentarios y mensajes (lunes a sábado)", price: "$200.000/mes" },
  { label: "Red social adicional (TikTok, Facebook o YouTube Shorts)", price: "$80.000/mes" },
  { label: "Paquete de 12 historias", price: "$60.000/mes" },
  { label: "Perfil de Google Maps: publicaciones y reseñas", price: "$90.000/mes" },
  { label: "Estados y difusiones de WhatsApp Business (8 al mes)", price: "$70.000/mes" },
  { label: "Administración de Meta Ads para Presencia o Crecimiento", price: "$450.000/mes" },
];

const WEB_SERVICES = [
  { label: "Catálogo digital Emprende", detail: "Productos, carrito y pedidos por WhatsApp", price: "$49.900/mes" },
  { label: "Catálogo Impulso IA", detail: "Administración desde el celular y carga de 10 productos", price: "$89.900/mes" },
  { label: "Catálogo Pro Negocios", detail: "Más capacidad y soporte prioritario", price: "$159.900/mes" },
  { label: "Página de aterrizaje", detail: "Una oferta, textos que venden y botón a WhatsApp", price: "Desde $250.000" },
  { label: "Sitio web para negocio", detail: "Inicio, servicios, galería y contacto", price: "Desde $450.000" },
];

const SPECIAL_CAMPAIGNS = [
  { label: "Campaña de temporada", detail: "Madres, Black Friday o Navidad: 3 videos, 4 flyers y campaña en Meta", price: "$350.000" },
  { label: "Concurso o sorteo", detail: "Piezas, bases y elección del ganador", price: "$90.000" },
];

const SETUP_SERVICES = [
  { label: "Optimización del perfil", detail: "Biografía, destacadas y enlace a WhatsApp", price: "$60.000" },
  { label: "Diagnóstico de redes y competencia", price: "$90.000" },
  { label: "Plan de contenidos de un mes", detail: "Calendario e ideas, sin producción de piezas", price: "$120.000" },
  { label: "Configurar WhatsApp Business", detail: "Catálogo, respuestas rápidas y bienvenida", price: "$70.000" },
  { label: "Crear o verificar perfil de Google Maps", price: "$80.000" },
  { label: "Kit de marca para redes", detail: "Colores, tipografías, 5 plantillas y portadas", price: "$150.000" },
  { label: "Logo sencillo", price: "$120.000" },
  { label: "Guiones para grabarte", detail: "5 guiones con indicaciones de cámara", price: "$60.000" },
];

function PriceTable({
  icon: Icon,
  title,
  rows,
  note,
}: {
  icon: React.ElementType;
  title: string;
  rows: { label: string; detail?: string; price: string }[];
  note?: string;
}) {
  return (
    <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-7 h-full">
      <div className="flex items-center gap-2.5 mb-4">
        <Icon className="w-5 h-5 text-cyan-300" />
        <h3 className="text-base sm:text-lg font-semibold text-white">{title}</h3>
      </div>
      <ul className="divide-y divide-white/10">
        {rows.map((r) => (
          <li key={r.label} className="flex items-start justify-between gap-4 py-3">
            <span className="text-sm text-zinc-200">
              {r.label}
              {r.detail && <span className="block text-xs text-zinc-400 mt-0.5">{r.detail}</span>}
            </span>
            <span className="text-sm font-semibold text-white whitespace-nowrap">{r.price}</span>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs text-zinc-500 mt-3">{note}</p>}
    </div>
  );
}

export default function MoreServicesSection() {
  return (
    <section id="servicios" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-purple-300 mb-4 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30">
            <Users className="w-3.5 h-3.5 text-cyan-300" />
            Más servicios
          </span>
          <h2
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Redes activas, página web y{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400">
              todo listo para venderte.
            </span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Manejo de redes mes a mes, catálogos y páginas con pedidos por WhatsApp, video de
            eventos y servicios para dejar tus canales listos. Precios en pesos colombianos.
          </p>
        </div>

        {/* Manejo de redes */}
        <div className="mb-6 flex items-center gap-2.5">
          <Users className="w-5 h-5 text-cyan-300" />
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            Manejo de redes (community manager)
          </h3>
          <span className="text-xs text-zinc-400">· sin permanencia, se renueva mes a mes</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {SOCIAL_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between border ${
                plan.featured
                  ? "bg-gradient-to-b from-[#0e1226] to-[#06060b] border-cyan-300/50 shadow-[0_20px_60px_-15px_rgba(0,229,255,0.35)]"
                  : "glass-panel border-white/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4
                    style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
                    className="text-2xl font-bold text-white"
                  >
                    {plan.name}
                  </h4>
                  {plan.featured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-300/50 text-cyan-200">
                      <Crown className="w-3 h-3" /> Más pedido
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-400 mb-4">{plan.summary}</p>
                <p className="mb-5">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm font-mono text-cyan-300/80"> COP / mes</span>
                </p>
                <ul className="space-y-2.5 mb-6">
                  {plan.includes.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="w-4 h-4 mt-0.5 text-cyan-300 shrink-0" />
                      {f}
                    </li>
                  ))}
                  {plan.excludes.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-500 line-through">
                      <X className="w-4 h-4 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={waLink(
                  `¡Hola Waly Marketing! Quiero el plan de manejo de redes *${plan.name} (${plan.price} COP/mes)*.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(`Redes: ${plan.name}`, plan.valueNum)}
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold transition-all ${
                  plan.featured
                    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white hover:brightness-110"
                    : "bg-white/10 hover:bg-white/15 text-white border border-white/20"
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                Quiero el plan {plan.name}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 mb-14">
          Incluye plan de contenidos que apruebas, diseño, textos y publicación con tu material.
          No incluye grabación, responder mensajes (es un adicional) ni la inversión en anuncios,
          que pagas directamente a Meta. Las cuentas, el contenido y los seguidores siempre son tuyos.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PriceTable icon={Users} title="Adicionales para tu plan de redes" rows={SOCIAL_ADDONS} />
          <PriceTable
            icon={Globe}
            title="Páginas web y catálogos"
            rows={WEB_SERVICES}
            note="Dominio propio, alojamiento y funciones especiales se detallan por separado en la cotización."
          />
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-gradient-to-br from-purple-500/15 via-[#0b0d18] to-cyan-500/10 border border-purple-400/30 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <CalendarDays className="w-5 h-5 text-cyan-300" />
                <h3 className="text-base sm:text-lg font-semibold text-white">Paquete evento</h3>
                <span className="ml-auto text-xl font-bold text-white">$250.000</span>
              </div>
              <p className="text-sm text-zinc-300 mb-4">
                Tu evento convertido en un video resumen de 2 a 3 minutos y 3 clips verticales para
                redes, con subtítulos, música y corrección de color. 4 piezas.
              </p>
              <a
                href={waLink("¡Hola Waly Marketing! Quiero el *Paquete evento ($250.000 COP)*: video resumen + 3 clips.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("Paquete evento", 250000)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white"
              >
                Cotizar mi evento <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <PriceTable icon={Megaphone} title="Campañas especiales" rows={SPECIAL_CAMPAIGNS} />
          </div>
          <PriceTable icon={Wrench} title="Puesta a punto e imagen de marca" rows={SETUP_SERVICES} />
        </div>
      </div>
    </section>
  );
}
