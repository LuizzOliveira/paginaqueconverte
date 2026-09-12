const WHATSAPP_NUMBER = "5567999344020";

export function getWhatsAppLink(service?: string) {
  const selectedService = service?.trim();
  const message = selectedService
    ? `Olá, gostaria de fazer um orçamento para o serviço: ${selectedService}`
    : `Olá, gostaria de fazer um orçamento!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openQuoteModal(service?: string) {
  window.open(getWhatsAppLink(service), '_blank');
}

export function QuoteModal() {
  return null;
}
