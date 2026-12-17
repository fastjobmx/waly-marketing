/* ============================================================================
   TABLA DE PRECIOS DEL COTIZADOR INTELIGENTE (COP)
   Edita aquí cualquier valor: el cotizador de la página se actualiza solo.
   ============================================================================ */

export type VideoTypeId =
  | "anuncio"
  | "testimonio"
  | "presentador"
  | "explicativo"
  | "edicion"
  | "largo"
  | "clips"
  | "subtitulos";

export interface DurationOption {
  id: string;
  label: string;
  /** segundos (para saber si es pieza corta) */
  seconds: number;
  price: number;
  /** días hábiles de producción para 1 unidad */
  days: number;
}

export interface VideoType {
  id: VideoTypeId;
  name: string;
  description: string;
  /** "unidad" que se cuenta en la cantidad */
  unit: string;
  durations: DurationOption[];
  /** si admite extras por video (voz humana, gancho alterno, etc.) */
  allowsAddons: boolean;
}

export const VIDEO_TYPES: VideoType[] = [
  {
    id: "anuncio",
    name: "Anuncio promocional",
    description: "Promo o producto con voz en off, subtítulos grandes, música y botón a WhatsApp.",
    unit: "video",
    allowsAddons: true,
    durations: [
      { id: "40", label: "Hasta 40 s", seconds: 40, price: 39000, days: 2 },
      { id: "60", label: "Hasta 60 s", seconds: 60, price: 65000, days: 2 },
      { id: "90", label: "Hasta 90 s", seconds: 90, price: 110000, days: 3 },
    ],
  },
  {
    id: "testimonio",
    name: "Antes / después o testimonio",
    description: "Muestra el resultado o la experiencia de un cliente con tu material.",
    unit: "video",
    allowsAddons: true,
    durations: [
      { id: "40", label: "Hasta 40 s", seconds: 40, price: 50000, days: 2 },
      { id: "60", label: "Hasta 60 s", seconds: 60, price: 75000, days: 3 },
      { id: "90", label: "Hasta 90 s", seconds: 90, price: 120000, days: 3 },
    ],
  },
  {
    id: "presentador",
    name: "Presentador/a digital",
    description: "Un vocero generado con IA que habla de tu negocio frente a cámara.",
    unit: "video",
    allowsAddons: true,
    durations: [
      { id: "40", label: "Hasta 40 s", seconds: 40, price: 90000, days: 3 },
      { id: "60", label: "Hasta 60 s", seconds: 60, price: 130000, days: 3 },
      { id: "90", label: "Hasta 90 s", seconds: 90, price: 180000, days: 4 },
    ],
  },
  {
    id: "explicativo",
    name: "Video explicativo",
    description: "Explica cómo funciona tu servicio, app o proceso con gráficos animados y guion.",
    unit: "video",
    allowsAddons: true,
    durations: [
      { id: "30", label: "30 s", seconds: 30, price: 120000, days: 4 },
      { id: "60", label: "60 s", seconds: 60, price: 190000, days: 5 },
      { id: "90", label: "90 s", seconds: 90, price: 260000, days: 6 },
      { id: "180", label: "2 a 3 min", seconds: 180, price: 350000, days: 7 },
    ],
  },
  {
    id: "edicion",
    name: "Edición de tu video grabado",
    description: "Editamos lo que grabaste: cortes, subtítulos, música, textos y llamado a WhatsApp.",
    unit: "video",
    allowsAddons: true,
    durations: [
      { id: "40", label: "Hasta 40 s", seconds: 40, price: 39000, days: 2 },
      { id: "60", label: "Hasta 60 s", seconds: 60, price: 60000, days: 2 },
      { id: "90", label: "Hasta 90 s", seconds: 90, price: 90000, days: 3 },
    ],
  },
  {
    id: "largo",
    name: "Video largo para YouTube, clase o conferencia",
    description: "Edición horizontal de contenido largo con cortes, subtítulos, gráficos e intro.",
    unit: "video",
    allowsAddons: false,
    durations: [
      { id: "5m", label: "Hasta 5 min", seconds: 300, price: 150000, days: 4 },
      { id: "10m", label: "Hasta 10 min", seconds: 600, price: 250000, days: 5 },
      { id: "20m", label: "Hasta 20 min", seconds: 1200, price: 380000, days: 7 },
      { id: "40m", label: "Hasta 40 min", seconds: 2400, price: 550000, days: 10 },
    ],
  },
  {
    id: "clips",
    name: "Clips cortos desde un video largo",
    description: "Sacamos los mejores momentos de tu video largo en reels verticales con subtítulos.",
    unit: "clip",
    allowsAddons: false,
    durations: [
      { id: "clip", label: "Clip de hasta 60 s", seconds: 60, price: 25000, days: 3 },
    ],
  },
  {
    id: "subtitulos",
    name: "Solo subtítulos",
    description: "Agregamos subtítulos animados a un video que ya está editado.",
    unit: "video",
    allowsAddons: false,
    durations: [
      { id: "1m", label: "Hasta 1 min", seconds: 60, price: 15000, days: 1 },
      { id: "3m", label: "Hasta 3 min", seconds: 180, price: 35000, days: 2 },
      { id: "10m", label: "Hasta 10 min", seconds: 600, price: 90000, days: 3 },
    ],
  },
];

/** Extras que se cobran por cada video de la línea */
export const VIDEO_ADDONS = [
  { id: "vozHumana", label: "Voz humana real", price: 49000 },
  { id: "gancho", label: "Gancho alterno para probar (versión A/B)", price: 15000 },
  { id: "formato", label: "Versión extra en horizontal o cuadrado", price: 12000 },
  { id: "ingles", label: "Versión en inglés", price: 40000 },
] as const;
export type VideoAddonId = (typeof VIDEO_ADDONS)[number]["id"];

export const GRAPHIC_ITEMS = [
  { id: "flyer", label: "Flyer (cuadrado o vertical)", price: 15000, days: 1 },
  { id: "carrusel", label: "Carrusel de 5 láminas", price: 45000, days: 2 },
  { id: "flyerAnimado", label: "Flyer animado (6 a 10 s)", price: 30000, days: 2 },
] as const;
export type GraphicId = (typeof GRAPHIC_ITEMS)[number]["id"];

export const META_SERVICES = [
  {
    id: "cuenta",
    label: "Crear o revisar Business Manager y cuenta publicitaria",
    price: 80000,
    days: 1,
  },
  {
    id: "pixel",
    label: "Instalar Pixel de Meta en tu página",
    price: 120000,
    days: 2,
  },
  {
    id: "config",
    label: "Configurar y lanzar campaña hacia WhatsApp (2 conjuntos, 4 anuncios)",
    price: 150000,
    days: 2,
  },
  {
    id: "remarketing",
    label: "Campaña adicional de remarketing",
    price: 90000,
    days: 1,
  },
  {
    id: "optim7",
    label: "Optimización y seguimiento por 7 días",
    price: 180000,
    days: 0,
  },
] as const;
export type MetaServiceId = (typeof META_SERVICES)[number]["id"];

/** Administración mensual de Meta Ads (se cobra por mes) */
export const META_MONTHLY = {
  label: "Administración mensual de Meta Ads",
  price: 450000,
  detail: "Hasta 2 campañas, optimización 2 veces por semana e informe mensual.",
};

export const EXTRA_ROUND_PRICE = 20000;
export const INCLUDED_ROUNDS = 1;
/** Recargo por entrega urgente en 24 h, sobre la producción */
export const RUSH_SURCHARGE = 0.3;
/** Urgente solo si el pedido tiene pocas piezas cortas */
export const RUSH_MAX_PIECES = 3;
export const RUSH_MAX_SECONDS = 40;
/** Pedido mínimo de producción (videos + gráficas) */
export const MIN_PRODUCTION = 50000;
/** Desde este valor (precio del plan Flash) se paga 50 % al iniciar y 50 % antes de la entrega */
export const SPLIT_PAYMENT_FROM = 100000;

/** Presupuesto de pauta sugerido (se paga directamente a Meta) */
export const AD_BUDGET_DAILY = [0, 10000, 15000, 20000, 30000, 50000];
export const AD_BUDGET_DAYS = [7, 15, 30];

/** Planes de la página, para recomendar el que sale más barato */
export const PLAN_BUNDLES = [
  {
    name: "Flash",
    price: 100000,
    shortVideos: 4,
    videos30: 0,
    flyers: 0,
    includesMonthlyMeta: false,
    hooks: 0,
  },
  {
    name: "Impulso",
    price: 220000,
    shortVideos: 6,
    videos30: 0,
    flyers: 6,
    includesMonthlyMeta: false,
    hooks: 2,
  },
  {
    name: "Vende Más",
    price: 350000,
    shortVideos: 8,
    videos30: 1,
    flyers: 9,
    includesMonthlyMeta: false,
    hooks: 2,
  },
  {
    name: "Negocio Activo (mensual)",
    price: 900000,
    shortVideos: 14,
    videos30: 0,
    flyers: 12,
    includesMonthlyMeta: true,
    hooks: 0,
  },
] as const;
