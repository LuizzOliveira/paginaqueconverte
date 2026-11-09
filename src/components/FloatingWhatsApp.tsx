import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        delay: 1,
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-50 flex h-13 w-13 sm:h-14 sm:w-14 p-3.5 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_18px_40px_-18px_hsl(var(--whatsapp)/0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-glow"
      aria-label="Fale conosco no WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </motion.a>
  );
}
