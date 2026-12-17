import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Waly Marketing — Producción Cinematográfica con IA & Embudos de Alta Conversión";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/waly-wordmark-og.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 18% 18%, rgba(124, 58, 237, 0.42) 0%, transparent 48%), radial-gradient(circle at 84% 28%, rgba(0, 229, 255, 0.34) 0%, transparent 50%), radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.22) 0%, transparent 45%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={194} height={90} alt="Waly Marketing" />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(34, 211, 238, 0.45)",
              backgroundColor: "rgba(8, 18, 30, 0.8)",
              fontSize: "18px",
              color: "#a5f3fc",
              letterSpacing: "0.06em",
            }}
          >
            VIDEOS • FLYERS • META ADS
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>Anuncios que hacen que&nbsp;</span>
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #67e8f9, #60a5fa, #c084fc)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              tus clientes te escriban.
            </span>
          </div>

          <div
            style={{
              fontSize: "26px",
              color: "#d4d4d8",
              maxWidth: "860px",
              lineHeight: 1.35,
            }}
          >
            Videos y flyers listos para Reels, TikTok y Estados, con textos que
            venden y botón directo a tu WhatsApp.
          </div>
        </div>

        {/* Footer badges */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", gap: "24px", fontSize: "20px", color: "#a1a1aa" }}>
            <span>• Entrega desde 48 h</span>
            <span>• +45 Casos Reales</span>
            <span>• Desde $100.000 COP</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 26px",
              borderRadius: "999px",
              backgroundColor: "#10b981",
              color: "#04110b",
              fontSize: "21px",
              fontWeight: 800,
            }}
          >
            WhatsApp +57 302 232 3472
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
