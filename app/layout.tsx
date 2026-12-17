import type { Metadata, Viewport } from "next";
import MetaPixel from "@/components/MetaPixel";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://waly-marketing.pages.dev"),
  title: "Waly Marketing | Anuncios para que tus clientes te escriban por WhatsApp",
  description:
    "Anuncios en video y flyers para que tus clientes te escriban por WhatsApp. Tú grabas, nosotros editamos: 4 videos por $100.000 COP, listos para Reels, TikTok y Estados.",
  keywords: [
    "videos con inteligencia artificial",
    "agencia meta ads colombia",
    "videos publicitarios ia",
    "embudos de venta whatsapp",
    "ugc con ia",
    "waly marketing",
  ],
  openGraph: {
    title: "Waly Marketing — Anuncios que hacen que tus clientes te escriban por WhatsApp",
    description:
      "Videos y flyers listos para publicar desde $100.000 COP, con textos que venden y botón directo a tu WhatsApp (+57 324 409 4836).",
    locale: "es_CO",
    type: "website",
    siteName: "Waly Marketing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Waly Marketing | Anuncios para que te escriban por WhatsApp",
    description:
      "Videos y flyers listos en 48 horas. Conoce nuestro portafolio real y planes desde $100.000 COP.",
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
