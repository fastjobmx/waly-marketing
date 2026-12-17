"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Calculator,
  Plus,
  Minus,
  Trash2,
  Film,
  Image as ImageIcon,
  Megaphone,
  Clock,
  Zap,
  MessageCircle,
  ArrowUpRight,
  Lightbulb,
  RotateCcw,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";
import {
  VIDEO_TYPES,
  VIDEO_ADDONS,
  GRAPHIC_ITEMS,
  META_SERVICES,
  META_MONTHLY,
  EXTRA_ROUND_PRICE,
  INCLUDED_ROUNDS,
  RUSH_SURCHARGE,
  RUSH_MAX_PIECES,
  RUSH_MAX_SECONDS,
  MIN_PRODUCTION,
  SPLIT_PAYMENT_FROM,
  AD_BUDGET_DAILY,
  AD_BUDGET_DAYS,
  PLAN_BUNDLES,
  type VideoTypeId,
  type VideoAddonId,
  type GraphicId,
  type MetaServiceId,
} from "@/lib/quote-pricing";

const WHATSAPP_NUMBER = "573244094836";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const cop = (n: number) => `$${Math.round(n).toLocaleString("es-CO")}`;
const planPieces = (p: { shortVideos: number; videos30: number; flyers: number }) => {
  const videos = `${p.shortVideos + p.videos30} videos`;
  return p.flyers > 0 ? `${videos} y ${p.flyers} flyers` : videos;
};

/* ============================================================================
   ESTADO DEL PEDIDO
   ============================================================================ */
interface VideoLine {
  key: number;
  typeId: VideoTypeId;
  durationId: string;
  qty: number;
  addons: Partial<Record<VideoAddonId, boolean>>;
}

interface QuoteState {
  lines: VideoLine[];
  graphics: Record<GraphicId, number>;
  meta: Record<MetaServiceId, boolean>;
  metaMonths: number;
  rush: boolean;
  extraRounds: number;
  dailyBudget: number;
  budgetDays: number;
}

let lineKey = 1;
const newLine = (typeId: VideoTypeId = "anuncio", durationId?: string, qty = 1): VideoLine => {
  const type = VIDEO_TYPES.find((t) => t.id === typeId)!;
  return {
    key: lineKey++,
    typeId,
    durationId: durationId ?? type.durations[0].id,
    qty,
    addons: {},
  };
};

const emptyGraphics = (): Record<GraphicId, number> => ({ flyer: 0, carrusel: 0, flyerAnimado: 0 });
const emptyMeta = (): Record<MetaServiceId, boolean> => ({
  cuenta: false,
  pixel: false,
  config: false,
  remarketing: false,
  optim7: false,
});

const baseState = (): QuoteState => ({
  lines: [],
  graphics: emptyGraphics(),
  meta: emptyMeta(),
  metaMonths: 0,
  rush: false,
  extraRounds: 0,
  dailyBudget: 0,
  budgetDays: 7,
});

const PRESETS: { id: string; label: string; build: () => QuoteState }[] = [
  {
    id: "uno",
    label: "Un solo video",
    build: () => ({ ...baseState(), lines: [newLine("anuncio", "40")] }),
  },
  {
    id: "largo",
    label: "Un video más largo",
    build: () => ({ ...baseState(), lines: [newLine("anuncio", "60")] }),
  },
  {
    id: "explicativo",
    label: "Video explicativo",
    build: () => ({ ...baseState(), lines: [newLine("explicativo", "60")] }),
  },
  {
    id: "youtube",
    label: "YouTube + clips",
    build: () => ({
      ...baseState(),
      lines: [newLine("largo", "10m"), newLine("clips", "clip", 3)],
    }),
  },
  {
    id: "promo",
    label: "Promo con anuncios",
    build: () => ({
      ...baseState(),
      lines: [newLine("anuncio", "40", 4)],
      graphics: { ...emptyGraphics(), flyer: 3 },
      meta: { ...emptyMeta(), config: true },
      dailyBudget: 15000,
      budgetDays: 7,
    }),
  },
  {
    id: "meta",
    label: "Solo Meta Ads",
    build: () => ({
      ...baseState(),
      meta: { ...emptyMeta(), config: true, optim7: true },
      dailyBudget: 15000,
      budgetDays: 7,
    }),
  },
];

/* ============================================================================
   CÁLCULO
   ============================================================================ */
interface LineItem {
  label: string;
  amount: number;
  group: "produccion" | "meta" | "mensual";
}

function computeQuote(s: QuoteState) {
  const items: LineItem[] = [];
  const notes: string[] = [];
  let production = 0;
  let maxDays = 0;
  let videoUnits = 0;
  let longestSeconds = 0;

  for (const line of s.lines) {
    const type = VIDEO_TYPES.find((t) => t.id === line.typeId)!;
    const dur = type.durations.find((d) => d.id === line.durationId) ?? type.durations[0];
    const base = dur.price * line.qty;
    production += base;
    videoUnits += line.qty;
    longestSeconds = Math.max(longestSeconds, dur.seconds);
    maxDays = Math.max(maxDays, dur.days);
    const unitWord = line.qty === 1 ? type.unit : `${type.unit}s`;
    items.push({
      label: `${line.qty} ${unitWord} · ${type.name} (${dur.label})`,
      amount: base,
      group: "produccion",
    });
    if (type.allowsAddons) {
      for (const addon of VIDEO_ADDONS) {
        if (line.addons[addon.id]) {
          const amount = addon.price * line.qty;
          production += amount;
          items.push({ label: `   + ${addon.label} ×${line.qty}`, amount, group: "produccion" });
          if (addon.id === "vozHumana" || addon.id === "ingles") maxDays = Math.max(maxDays, 3);
        }
      }
    }
  }

  let graphicUnits = 0;
  for (const g of GRAPHIC_ITEMS) {
    const qty = s.graphics[g.id];
    if (qty > 0) {
      const amount = g.price * qty;
      production += amount;
      graphicUnits += qty;
      maxDays = Math.max(maxDays, g.days);
      items.push({ label: `${qty} × ${g.label}`, amount, group: "produccion" });
    }
  }

  // Volumen: un día más por cada 4 videos por encima de 4
  if (videoUnits > 4) maxDays += Math.ceil((videoUnits - 4) / 4);

  if (s.extraRounds > 0) {
    const amount = s.extraRounds * EXTRA_ROUND_PRICE;
    production += amount;
    items.push({
      label: `${s.extraRounds} ronda${s.extraRounds > 1 ? "s" : ""} de cambios adicional${s.extraRounds > 1 ? "es" : ""}`,
      amount,
      group: "produccion",
    });
  }

  if (production > 0 && production < MIN_PRODUCTION) {
    items.push({
      label: "Ajuste a pedido mínimo de producción",
      amount: MIN_PRODUCTION - production,
      group: "produccion",
    });
    production = MIN_PRODUCTION;
  }

  const rushEligible =
    videoUnits + graphicUnits > 0 &&
    videoUnits <= RUSH_MAX_PIECES &&
    graphicUnits <= RUSH_MAX_PIECES &&
    longestSeconds <= RUSH_MAX_SECONDS &&
    !s.lines.some((l) => ["explicativo", "largo", "presentador"].includes(l.typeId));
  const rushOn = s.rush && rushEligible;
  if (rushOn) {
    const amount = Math.round((production * RUSH_SURCHARGE) / 1000) * 1000;
    production += amount;
    items.push({ label: "Entrega urgente en 24 h (+30 %)", amount, group: "produccion" });
  }

  let metaOneTime = 0;
  let metaSetupDays = 0;
  for (const m of META_SERVICES) {
    if (s.meta[m.id]) {
      metaOneTime += m.price;
      metaSetupDays = Math.max(metaSetupDays, m.days);
      items.push({ label: m.label, amount: m.price, group: "meta" });
    }
  }
  const metaMonthly = s.metaMonths * META_MONTHLY.price;
  if (s.metaMonths > 0) {
    items.push({
      label: `${META_MONTHLY.label} × ${s.metaMonths} mes${s.metaMonths > 1 ? "es" : ""}`,
      amount: metaMonthly,
      group: "mensual",
    });
  }

  const total = production + metaOneTime + metaMonthly;
  const adBudget = s.dailyBudget * s.budgetDays;

  // Entrega estimada
  let delivery = "";
  if (production > 0) {
    delivery = rushOn ? "24 horas" : `${maxDays} día${maxDays > 1 ? "s" : ""} hábil${maxDays > 1 ? "es" : ""}`;
    if (metaSetupDays > 0) delivery += ` + ${metaSetupDays} día${metaSetupDays > 1 ? "s" : ""} para lanzar la campaña`;
  } else if (metaSetupDays > 0) {
    delivery = `${metaSetupDays} día${metaSetupDays > 1 ? "s" : ""} hábil${metaSetupDays > 1 ? "es" : ""} para lanzar la campaña`;
  }

  // Pago
  const upfront = production + metaOneTime;
  let payment = "";
  if (upfront > 0) {
    payment =
      upfront < SPLIT_PAYMENT_FROM
        ? "Pago completo por adelantado."
        : `50 % al iniciar (${cop(upfront / 2)}) y 50 % antes de la entrega final.`;
  }
  if (s.metaMonths > 0) payment += `${payment ? " " : ""}La administración mensual se paga al inicio de cada mes.`;

  // Avisos inteligentes
  if (s.meta.optim7 && !s.meta.config && s.metaMonths === 0)
    notes.push("La optimización necesita una campaña activa: agrega la configuración o confírmanos que ya tienes una.");
  if (s.meta.remarketing && !s.meta.config && s.metaMonths === 0)
    notes.push("El remarketing se monta sobre una campaña principal: agrega la configuración de campaña.");
  if ((s.meta.config || s.metaMonths > 0) && s.dailyBudget === 0)
    notes.push("Recuerda la pauta: sin presupuesto en Meta los anuncios no se muestran. Elige un valor diario abajo.");
  if ((s.meta.config || s.metaMonths > 0) && videoUnits + graphicUnits === 0)
    notes.push("¿Ya tienes los anuncios listos? Si no, agrega videos o flyers para la campaña.");
  if (s.rush && !rushEligible)
    notes.push(
      `La entrega en 24 h aplica solo para hasta ${RUSH_MAX_PIECES} videos de máximo ${RUSH_MAX_SECONDS} s (sin explicativos, presentador ni videos largos).`
    );

  // Recomendación de plan
  let shortVideos = 0;
  let videos30 = 0;
  let hooks = 0;
  let coveredCost = 0;
  let uncoveredVideo = false;
  for (const line of s.lines) {
    const type = VIDEO_TYPES.find((t) => t.id === line.typeId)!;
    const dur = type.durations.find((d) => d.id === line.durationId) ?? type.durations[0];
    const isAdLike = line.typeId === "anuncio" || line.typeId === "testimonio" || line.typeId === "edicion";
    if (isAdLike && dur.seconds <= 40) shortVideos += line.qty;
    else if (isAdLike && dur.seconds <= 60) videos30 += line.qty;
    else {
      uncoveredVideo = true;
      continue;
    }
    coveredCost += dur.price * line.qty;
    if (line.addons.gancho) {
      hooks += line.qty;
      coveredCost += VIDEO_ADDONS.find((a) => a.id === "gancho")!.price * line.qty;
    }
  }
  const flyers = s.graphics.flyer;
  coveredCost += flyers * GRAPHIC_ITEMS.find((g) => g.id === "flyer")!.price;

  let recommendation: { title: string; body: string } | null = null;
  if (shortVideos + videos30 + flyers > 0) {
    const shortPrice = VIDEO_TYPES[0].durations[0].price;
    const price30 = VIDEO_TYPES[0].durations[1].price;
    const hookPrice = VIDEO_ADDONS.find((a) => a.id === "gancho")!.price;
    const flyerPrice = GRAPHIC_ITEMS.find((g) => g.id === "flyer")!.price;

    // Costo real de cada plan: precio + lo que no cabe en él, cobrado como extra
    const options = PLAN_BUNDLES.filter((p) => !p.includesMonthlyMeta || s.metaMonths >= 1).map((plan) => {
      const extra30 = Math.max(0, videos30 - plan.videos30);
      const extraShort = Math.max(0, shortVideos - plan.shortVideos);
      const extraFlyers = Math.max(0, flyers - plan.flyers);
      const extraHooks = Math.max(0, hooks - plan.hooks);
      const overflow =
        extra30 * price30 + extraShort * shortPrice + extraFlyers * flyerPrice + extraHooks * hookPrice;
      const compare =
        Math.max(coveredCost, MIN_PRODUCTION) + (plan.includesMonthlyMeta ? META_MONTHLY.price : 0);
      return { plan, overflow, effective: plan.price + overflow, compare };
    });

    const best = options
      .filter((o) => o.effective < o.compare)
      .sort((a, b) => a.effective - b.effective)[0];

    if (best) {
      const { plan, overflow, effective, compare } = best;
      const piezas = planPieces(plan);
      recommendation = {
        title: `Te conviene el plan ${plan.name}`,
        body: `Esas piezas sueltas suman ${cop(compare)}. Con el plan ${plan.name} (${cop(plan.price)})${
          overflow > 0 ? ` más ${cop(overflow)} en extras` : ""
        } pagas ${cop(effective)} y ahorras ${cop(compare - effective)}. Incluye ${piezas}${
          plan.includesMonthlyMeta ? " cada mes con la gestión de anuncios" : " con textos de venta"
        }.`,
      };
    } else {
      // Pedido pequeño: ¿por poco más le alcanza un plan completo?
      const upsell = options.find(
        (o) =>
          o.overflow === 0 &&
          !o.plan.includesMonthlyMeta &&
          (o.plan.price <= o.compare * 1.3 || o.plan.price - o.compare <= 60000)
      );
      if (upsell) {
        const { plan, compare } = upsell;
        recommendation = {
          title: `Por ${cop(plan.price - compare)} más: plan ${plan.name}`,
          body: `En lugar de ${cop(compare)} por esas piezas, el plan ${plan.name} (${cop(plan.price)}) te da ${planPieces(
            plan
          )} con textos de venta: más anuncios para que te escriban.`,
        };
      }
    }
  }
  if (!recommendation && uncoveredVideo && !s.meta.config && s.metaMonths === 0) {
    recommendation = {
      title: "Ponlo a trabajar en Facebook e Instagram",
      body: "Agrega la configuración de campaña y tu video llegará a personas de tu zona con un botón para escribirte por WhatsApp.",
    };
  }

  return {
    items,
    production,
    metaOneTime,
    metaMonthly,
    total,
    adBudget,
    delivery,
    payment,
    notes,
    rushEligible,
    recommendation,
    includedRounds: INCLUDED_ROUNDS,
  };
}

/* ============================================================================
   UI AUXILIAR
   ============================================================================ */
function Stepper({
  value,
  onChange,
  min = 0,
  max = 50,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  return (
    <div className="inline-flex items-center rounded-xl border border-white/15 bg-black/30" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-9 h-9 flex items-center justify-center text-zinc-300 hover:text-white disabled:opacity-30"
        disabled={value <= min}
        aria-label={`Menos ${label}`}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold text-white tabular-nums">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-9 h-9 flex items-center justify-center text-zinc-300 hover:text-white disabled:opacity-30"
        disabled={value >= max}
        aria-label={`Más ${label}`}
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
        active
          ? "bg-cyan-400/15 border-cyan-300/60 text-white"
          : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
      }`}
    >
      {children}
    </button>
  );
}

function StepTitle({ n, icon: Icon, children }: { n: number; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="w-7 h-7 rounded-full bg-cyan-400/15 border border-cyan-300/40 text-cyan-200 text-xs font-bold flex items-center justify-center">
        {n}
      </span>
      <Icon className="w-4 h-4 text-cyan-300" />
      <h3 className="text-sm sm:text-base font-semibold text-white">{children}</h3>
    </div>
  );
}

/* ============================================================================
   COMPONENTE PRINCIPAL
   ============================================================================ */
export default function SmartQuoteSection() {
  const [state, setState] = useState<QuoteState>(() => ({
    ...baseState(),
    lines: [newLine("anuncio", "40")],
  }));
  const [activePreset, setActivePreset] = useState<string | null>("uno");
  const sectionRef = useRef<HTMLElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [inSection, setInSection] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);

  const quote = useMemo(() => computeQuote(state), [state]);

  // Barra móvil con el total mientras se arma el pedido
  useEffect(() => {
    const sec = sectionRef.current;
    const sum = summaryRef.current;
    if (!sec || !sum) return;
    const o1 = new IntersectionObserver(([e]) => setInSection(e.isIntersecting), { threshold: 0.05 });
    const o2 = new IntersectionObserver(([e]) => setSummaryVisible(e.isIntersecting), { threshold: 0.2 });
    o1.observe(sec);
    o2.observe(sum);
    return () => {
      o1.disconnect();
      o2.disconnect();
    };
  }, []);

  const update = (patch: Partial<QuoteState>) => {
    setActivePreset(null);
    setState((s) => ({ ...s, ...patch }));
  };
  const updateLine = (key: number, patch: Partial<VideoLine>) =>
    update({ lines: state.lines.map((l) => (l.key === key ? { ...l, ...patch } : l)) });

  const isEmpty = quote.total === 0;

  const waMessage = useMemo(() => {
    const lines = quote.items.map((i) => `• ${i.label.trim()}: ${cop(i.amount)}`).join("\n");
    let msg = `¡Hola Waly Marketing! Hice mi cotización en la página:\n${lines}\n\n*Total: ${cop(quote.total)} COP*`;
    if (quote.metaMonthly > 0) msg += ` (incluye ${cop(quote.metaMonthly)} de administración mensual)`;
    if (quote.adBudget > 0)
      msg += `\nPauta que pagaría a Meta: ${cop(state.dailyBudget)} diarios × ${state.budgetDays} días = ${cop(quote.adBudget)}`;
    if (quote.delivery) msg += `\nEntrega estimada: ${quote.delivery}`;
    msg += "\n¿Me confirman para empezar?";
    return msg;
  }, [quote, state.dailyBudget, state.budgetDays]);

  return (
    <section ref={sectionRef} id="cotizador" className="relative z-10 py-20 sm:py-28 px-4 sm:px-8">
      {inSection && !summaryVisible && !isEmpty && (
        <button
          type="button"
          onClick={() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="lg:hidden fixed bottom-5 left-4 right-24 z-[60] flex items-center justify-between gap-3 rounded-2xl bg-[#0b1022]/95 backdrop-blur-xl border border-cyan-400/50 px-4 py-3 shadow-[0_10px_35px_rgba(0,229,255,0.3)]"
        >
          <span className="text-left">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-cyan-300">Tu total</span>
            <span className="text-lg font-bold text-white tabular-nums">{cop(quote.total)}</span>
          </span>
          <span className="text-xs font-semibold text-cyan-200">Ver resumen ↓</span>
        </button>
      )}
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-300 mb-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25">
            <Calculator className="w-3.5 h-3.5" />
            Cotizador inteligente
          </span>
          <h2
            style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
            className="text-2xl sm:text-4xl font-bold text-white mb-2"
          >
            Arma tu pedido y conoce el precio al instante
          </h2>
          <p className="text-zinc-400 text-sm">
            Un solo video, uno más largo, uno explicativo, edición de lo que grabaste o tus
            campañas en Meta Ads: elige lo que necesitas y te decimos si te sale mejor un plan.
          </p>
        </div>

        {/* Atajos */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {PRESETS.map((p) => (
            <Chip
              key={p.id}
              active={activePreset === p.id}
              onClick={() => {
                setActivePreset(p.id);
                setState(p.build());
              }}
            >
              {p.label}
            </Chip>
          ))}
          <button
            type="button"
            onClick={() => {
              setActivePreset(null);
              setState(baseState());
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-zinc-400 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Empezar de cero
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ======================= CONFIGURACIÓN ======================= */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Videos */}
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-6">
              <StepTitle n={1} icon={Film}>
                Videos
              </StepTitle>

              <div className="space-y-4">
                {state.lines.map((line) => {
                  const type = VIDEO_TYPES.find((t) => t.id === line.typeId)!;
                  return (
                    <div key={line.key} className="rounded-2xl bg-black/30 border border-white/10 p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <select
                          value={line.typeId}
                          onChange={(e) => {
                            const t = VIDEO_TYPES.find((v) => v.id === e.target.value)!;
                            updateLine(line.key, {
                              typeId: t.id,
                              durationId: t.durations[0].id,
                              addons: t.allowsAddons ? line.addons : {},
                            });
                          }}
                          className="flex-1 min-w-0 bg-[#0b0d18] border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-300/60"
                          aria-label="Tipo de video"
                        >
                          {VIDEO_TYPES.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => update({ lines: state.lines.filter((l) => l.key !== line.key) })}
                          className="shrink-0 w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-zinc-400 hover:text-rose-300 hover:border-rose-300/40"
                          aria-label="Quitar este video"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-400 mb-3">{type.description}</p>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {type.durations.map((d) => (
                            <Chip
                              key={d.id}
                              active={line.durationId === d.id}
                              onClick={() => updateLine(line.key, { durationId: d.id })}
                            >
                              {d.label} · {cop(d.price)}
                            </Chip>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-zinc-400">Cantidad</span>
                          <Stepper
                            label="cantidad"
                            value={line.qty}
                            min={1}
                            max={30}
                            onChange={(v) => updateLine(line.key, { qty: v })}
                          />
                        </div>
                      </div>

                      {type.allowsAddons && (
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {VIDEO_ADDONS.map((a) => (
                            <label
                              key={a.id}
                              className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer rounded-lg px-2 py-1.5 hover:bg-white/[0.04]"
                            >
                              <input
                                type="checkbox"
                                checked={Boolean(line.addons[a.id])}
                                onChange={(e) =>
                                  updateLine(line.key, {
                                    addons: { ...line.addons, [a.id]: e.target.checked },
                                  })
                                }
                                className="accent-cyan-400 w-4 h-4"
                              />
                              <span>
                                {a.label} <span className="text-cyan-300">+{cop(a.price)}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => update({ lines: [...state.lines, newLine()] })}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl border border-dashed border-cyan-300/40 text-sm text-cyan-200 hover:bg-cyan-400/10"
                >
                  <Plus className="w-4 h-4" />
                  {state.lines.length === 0 ? "Agregar un video" : "Agregar otro tipo de video"}
                </button>
              </div>
            </div>

            {/* 2. Flyers */}
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-6">
              <StepTitle n={2} icon={ImageIcon}>
                Flyers y gráficas
              </StepTitle>
              <div className="space-y-2.5">
                {GRAPHIC_ITEMS.map((g) => (
                  <div key={g.id} className="flex items-center justify-between gap-3">
                    <span className="text-sm text-zinc-300">
                      {g.label} <span className="text-cyan-300">{cop(g.price)}</span>
                    </span>
                    <Stepper
                      label={g.label}
                      value={state.graphics[g.id]}
                      onChange={(v) => update({ graphics: { ...state.graphics, [g.id]: v } })}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Meta Ads */}
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-6">
              <StepTitle n={3} icon={Megaphone}>
                Anuncios en Facebook e Instagram (Meta Ads)
              </StepTitle>
              <div className="space-y-1.5">
                {META_SERVICES.map((m) => (
                  <label
                    key={m.id}
                    className="flex items-start gap-2.5 text-sm text-zinc-300 cursor-pointer rounded-xl px-2.5 py-2 hover:bg-white/[0.04]"
                  >
                    <input
                      type="checkbox"
                      checked={state.meta[m.id]}
                      onChange={(e) => update({ meta: { ...state.meta, [m.id]: e.target.checked } })}
                      className="accent-cyan-400 w-4 h-4 mt-0.5"
                    />
                    <span className="flex-1">{m.label}</span>
                    <span className="text-cyan-300 whitespace-nowrap">{cop(m.price)}</span>
                  </label>
                ))}
                <div className="flex items-center justify-between gap-3 px-2.5 pt-2">
                  <span className="text-sm text-zinc-300">
                    {META_MONTHLY.label} <span className="text-cyan-300">{cop(META_MONTHLY.price)}/mes</span>
                    <span className="block text-xs text-zinc-500">{META_MONTHLY.detail}</span>
                  </span>
                  <Stepper
                    label="meses de administración"
                    value={state.metaMonths}
                    max={12}
                    onChange={(v) => update({ metaMonths: v })}
                  />
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/10">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Pauta que pagas directamente a Meta (no es parte de nuestro precio)
                </p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {AD_BUDGET_DAILY.map((b) => (
                    <Chip key={b} active={state.dailyBudget === b} onClick={() => update({ dailyBudget: b })}>
                      {b === 0 ? "Sin pauta" : `${cop(b)}/día`}
                    </Chip>
                  ))}
                </div>
                {state.dailyBudget > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {AD_BUDGET_DAYS.map((d) => (
                      <Chip key={d} active={state.budgetDays === d} onClick={() => update({ budgetDays: d })}>
                        {d} días
                      </Chip>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 4. Opciones */}
            <div className="rounded-3xl glass-panel border border-white/10 p-5 sm:p-6">
              <StepTitle n={4} icon={Clock}>
                Entrega y cambios
              </StepTitle>
              <label
                className={`flex items-start gap-2.5 text-sm rounded-xl px-2.5 py-2 ${
                  quote.rushEligible ? "text-zinc-300 cursor-pointer hover:bg-white/[0.04]" : "text-zinc-500"
                }`}
              >
                <input
                  type="checkbox"
                  checked={state.rush}
                  disabled={!quote.rushEligible && !state.rush}
                  onChange={(e) => update({ rush: e.target.checked })}
                  className="accent-cyan-400 w-4 h-4 mt-0.5"
                />
                <span className="flex-1">
                  <Zap className="inline w-3.5 h-3.5 text-amber-300 mr-1" />
                  Entrega urgente en 24 h (+30 %)
                  <span className="block text-xs text-zinc-500">
                    Para pedidos de hasta {RUSH_MAX_PIECES} videos de máximo {RUSH_MAX_SECONDS} s.
                  </span>
                </span>
              </label>
              <div className="flex items-center justify-between gap-3 px-2.5 pt-2">
                <span className="text-sm text-zinc-300">
                  Rondas de cambios adicionales <span className="text-cyan-300">{cop(EXTRA_ROUND_PRICE)} c/u</span>
                  <span className="block text-xs text-zinc-500">
                    Ya incluye {INCLUDED_ROUNDS} ronda de cambios sobre la idea aprobada.
                  </span>
                </span>
                <Stepper
                  label="rondas adicionales"
                  value={state.extraRounds}
                  max={5}
                  onChange={(v) => update({ extraRounds: v })}
                />
              </div>
            </div>
          </div>

          {/* ======================= RESUMEN ======================= */}
          <div ref={summaryRef} className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-28">
            <div className="rounded-3xl bg-gradient-to-b from-[#0e1328] to-[#070811] border border-cyan-400/40 p-5 sm:p-7 shadow-[0_20px_60px_-15px_rgba(0,229,255,0.3)]">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-emerald-400/15 border border-emerald-400/35 text-emerald-200 mb-4">
                ✦ Tu cotización
              </span>

              {isEmpty ? (
                <p className="text-sm text-zinc-400 py-6">
                  Elige un atajo de arriba o agrega videos, flyers o servicios de Meta Ads para ver tu
                  precio.
                </p>
              ) : (
                <>
                  <ul className="space-y-2 mb-5 max-h-72 overflow-y-auto pr-1">
                    {quote.items.map((item, i) => (
                      <li key={i} className="flex items-start justify-between gap-3 text-xs sm:text-sm">
                        <span className={item.label.startsWith("   +") ? "text-zinc-400 pl-3" : "text-zinc-200"}>
                          {item.label.trim()}
                        </span>
                        <span className="text-white font-medium whitespace-nowrap tabular-nums">
                          {cop(item.amount)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-white/10 pt-4 space-y-1.5 text-sm">
                    {quote.production > 0 && (
                      <div className="flex justify-between text-zinc-300">
                        <span>Producción</span>
                        <span className="tabular-nums">{cop(quote.production)}</span>
                      </div>
                    )}
                    {quote.metaOneTime > 0 && (
                      <div className="flex justify-between text-zinc-300">
                        <span>Meta Ads (configuración y seguimiento)</span>
                        <span className="tabular-nums">{cop(quote.metaOneTime)}</span>
                      </div>
                    )}
                    {quote.metaMonthly > 0 && (
                      <div className="flex justify-between text-zinc-300">
                        <span>Administración mensual</span>
                        <span className="tabular-nums">{cop(quote.metaMonthly)}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between mt-4 mb-1">
                    <span className="text-sm text-zinc-300">Total</span>
                    <span
                      style={{ fontFamily: "'Clash Display', var(--font-inter), sans-serif" }}
                      className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 tabular-nums"
                    >
                      {cop(quote.total)}
                    </span>
                  </div>
                  <p className="text-right text-[11px] text-zinc-500 mb-4">COP · precios de referencia</p>

                  {quote.adBudget > 0 && (
                    <div className="rounded-2xl bg-amber-400/10 border border-amber-300/30 px-3.5 py-3 text-xs text-amber-100 mb-3">
                      Pauta aparte, pagada a Meta: {cop(state.dailyBudget)} × {state.budgetDays} días ={" "}
                      <strong>{cop(quote.adBudget)}</strong>
                    </div>
                  )}

                  <div className="space-y-2 text-xs text-zinc-300 mb-4">
                    {quote.delivery && (
                      <p className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 mt-0.5 text-cyan-300 shrink-0" />
                        <span>
                          Entrega estimada: <strong className="text-white">{quote.delivery}</strong>, desde que
                          recibimos tu material completo.
                        </span>
                      </p>
                    )}
                    {quote.payment && (
                      <p className="flex items-start gap-2">
                        <CreditCard className="w-3.5 h-3.5 mt-0.5 text-cyan-300 shrink-0" />
                        <span>{quote.payment}</span>
                      </p>
                    )}
                  </div>

                  {quote.recommendation && (
                    <div className="rounded-2xl bg-emerald-400/10 border border-emerald-300/35 px-4 py-3.5 mb-3">
                      <p className="flex items-center gap-2 text-sm font-semibold text-emerald-200 mb-1">
                        <Lightbulb className="w-4 h-4" />
                        {quote.recommendation.title}
                      </p>
                      <p className="text-xs text-emerald-50/90 leading-relaxed">{quote.recommendation.body}</p>
                    </div>
                  )}

                  {quote.notes.map((n) => (
                    <p
                      key={n}
                      className="flex items-start gap-2 text-xs text-amber-100/90 rounded-xl bg-amber-400/5 border border-amber-300/20 px-3 py-2 mb-2"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 mt-0.5 text-amber-300 shrink-0" />
                      <span>{n}</span>
                    </p>
                  ))}

                  <a
                    href={waLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick("Cotizador inteligente", quote.total)}
                    className="mt-3 w-full inline-flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-[#04110b] font-bold text-sm shadow-[0_10px_30px_rgba(16,185,129,0.45)] hover:brightness-110 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-[#04110b]" />
                    <span>Enviar mi cotización por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">
                    Valores de referencia; te confirmamos el precio final por WhatsApp según tu material.
                    La gestión de anuncios no garantiza ventas.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
