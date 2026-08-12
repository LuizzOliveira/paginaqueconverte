const GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbz7rGVmae-QWLrggwWXGMKCqhyvhlqvyN6npshFVtmiSzDQdUQPnRa4pOXwRhQR2Y7UJQ/exec";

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

export async function sendLeadToGoogleSheets(dados: GoogleSheetsLead) {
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
      throw new Error(`Google Sheets request failed with status ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error("Erro ao enviar dados para o Google Sheets:", error);
    throw error;
  }
}

