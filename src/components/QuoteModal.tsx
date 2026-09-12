const WHATSAPP_NUMBER = "5567999344020";

export function getWhatsAppLink(service?: string) {
  const selectedService = service?.trim();
  const message = selectedService
    ? `Olá, gostaria de fazer um orçamento para o serviço: ${selectedService}`
    : `Olá, gostaria de fazer um orçamento!`;
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
}

export function openQuoteModal(service?: string) {
  window.open(getWhatsAppLink(service), '_blank');
}

export function QuoteModal() {
  return null;
}
