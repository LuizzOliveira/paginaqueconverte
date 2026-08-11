// Utilitário para rastreamento de eventos de conversão (Google Ads, GTM e dataLayer)

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Captura os parâmetros UTM e gclid da URL atual.
 */
export function getUtmParams() {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    utm_term: params.get("utm_term") || "",
    gclid: params.get("gclid") || "",
  };
}

/**
 * Dispara evento de conversão no Google Ads e Google Tag Manager
 */
export function trackLeadConversion(conversionLabel?: string, details?: Record<string, unknown>) {
  const utm = getUtmParams();
  const eventPayload = {
    event: "generate_lead",
    event_category: "Lead",
    event_label: details?.servico || "Orçamento",
    value: 1.0,
    currency: "BRL",
    ...utm,
    ...details,
  };

  // Push para dataLayer (Google Tag Manager)
  if (window.dataLayer) {
    window.dataLayer.push(eventPayload);
  }

  // Disparo gtag do Google Ads
  if (typeof window.gtag === "function") {
    // Evento genérico de lead para o Google Ads
    window.gtag("event", "generate_lead", {
      event_category: "engagement",
      event_label: details?.servico || "Orçamento WhatsApp",
    });

    // Se houver Rótulo de Conversão específico do Google Ads (ex: AW-18082555293/AbCdEfGhIjK)
    if (conversionLabel) {
      window.gtag("event", "conversion", {
        send_to: `AW-18082555293/${conversionLabel}`,
        value: 1.0,
        currency: "BRL",
      });
    }
  }
}

/**
 * Dispara evento quando o usuário clica no botão do WhatsApp
 */
export function trackWhatsAppClick(source: string) {
  const utm = getUtmParams();
  const eventPayload = {
    event: "whatsapp_click",
    event_category: "Contact",
    event_label: source,
    ...utm,
  };

  if (window.dataLayer) {
    window.dataLayer.push(eventPayload);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "contact", {
      event_category: "WhatsApp",
      event_label: source,
    });
  }
}
