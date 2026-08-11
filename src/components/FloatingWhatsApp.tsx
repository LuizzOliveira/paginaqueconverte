import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openQuoteModal } from "@/components/QuoteModal";
import { trackWhatsAppClick } from "@/lib/tracking";

export function FloatingWhatsApp() {
  return (
    <motion.button
      type="button"
      onClick={() => {
        trackWhatsAppClick("floating_button");
        openQuoteModal();
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        delay: 1,
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_18px_40px_-18px_hsl(var(--whatsapp)/0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-glow"
      aria-label="Fale conosco no WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </motion.button>
  );
}

