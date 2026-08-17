const GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbz7rGVmae-QWLrggwWXGMKCqhyvhlqvyN6npshFVtmiSzDQdUQPnRa4pOXwRhQR2Y7UJQ/exec";

const GOOGLE_ADS_CONVERSION_ID =
  "AW-18082555293/F-46CLHJqOMcEJ3Lt65D";

export type GoogleSheetsLead = {
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  mensagem: string;
  servico: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  gclid?: string;
};

declare global {
  interface Window {
    gtag?: (
      command: string,
      action: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

function trackLeadConversion() {
  if (typeof window === "undefined") {
    return;
  }

  if (typeof window.gtag !== "function") {
    console.warn("Google Ads: gtag não encontrado.");
    return;
  }

  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_CONVERSION_ID,
  });

  console.log("Google Ads: conversão de lead enviada.");
}

export async function sendLeadToGoogleSheets(
  dados: GoogleSheetsLead
) {
  try {
    const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (response.type !== "opaque" && !response.ok) {
      throw new Error(
        `Google Sheets request failed with status ${response.status}`
      );
    }

    // Lead enviado para o Google Sheets.
    // Agora registra a conversão no Google Ads.
    trackLeadConversion();

    return response;
  } catch (error) {
    console.error(
      "Erro ao enviar dados para o Google Sheets:",
      error
    );

    // Não registra conversão se o envio falhar.
    throw error;
  }
}