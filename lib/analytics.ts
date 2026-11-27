"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackVideoView(title: string, category: string) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "ViewContent", {
      content_name: title,
      content_category: category,
      content_type: "video",
    });
  }
}

export function trackWhatsAppClick(source: string, valueCOP?: number) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Contact", {
      content_name: source,
    });
    if (valueCOP) {
      window.fbq("track", "Lead", {
        content_name: source,
        value: valueCOP,
        currency: "COP",
      });
    }
  }
}
