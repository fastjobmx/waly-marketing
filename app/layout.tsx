import type { Metadata, Viewport } from "next";
import MetaPixel from "@/components/MetaPixel";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://walymarketing.com"),
  title: "Waly Marketing | Videos Cinematográficos con IA & Embudos Meta Ads",
  description:
    "Hacemos que tu negocio sea imposible de ignorar. Producción de video comercial con IA en 48–72h, UGC de alta retención, campañas navideñas y embudos de venta a WhatsApp.",
  keywords: [
    "videos con inteligencia artificial",
    "agencia meta ads colombia",
    "videos publicitarios ia",
    "embudos de venta whatsapp",
    "ugc con ia",
    "waly marketing",
  ],
  openGraph: {
    title: "Waly Marketing — Hacemos que tu negocio sea imposible de ignorar",
    description:
      "Videos comerciales nivel cine con IA en 48–72h y embudos de alta conversión directo a tu WhatsApp (+57 302 232 3472).",
    locale: "es_CO",
    type: "website",
    siteName: "Waly Marketing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Waly Marketing | Producción Cinematográfica con IA & Embudos",
    description:
      "Calidad de Hollywood, velocidad de IA. Conoce nuestro portafolio real y paquetes desde $100.000 COP.",
  },
  applicationName: "Waly Marketing",
  appleWebApp: {
    capable: true,
    title: "Waly Marketing",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/posters/navidad-anchetas-bogota.webp" />
        <link rel="preload" as="image" href="/posters/comercial-cerebro-ejecuta.webp" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans bg-[#050505] text-white selection:bg-cyan-400/30 selection:text-cyan-200"
      >
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
