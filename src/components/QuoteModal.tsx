const WHATSAPP_NUMBER = "5567999344020";

export function openQuoteModal(service?: string) {
  const selectedService = service?.trim();
  
  const message = selectedService
    ? `Olá, gostaria de fazer um orçamento para o serviço: ${selectedService}`
    : `Olá, gostaria de fazer um orçamento!`;
    
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappLink, '_blank');
}

export function QuoteModal() {
  return null;
}
