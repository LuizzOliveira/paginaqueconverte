import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const benefits = [
    "Até 10x sem juros e sem entrada",
    "Pagamento combinado, sem cartão de crédito",
    "Zero mensalidade após o fim das parcelas",
    "Hospedagem gratuita inclusa",
    "Só há custo futuro se pedir alterações no site",
  ];

  return (
    <section id="contato" className="section-shell section-focus-c" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-3xl" />

          <div className="premium-card relative overflow-hidden rounded-2xl border-primary/15 p-5 text-left sm:text-center sm:p-12 lg:p-16">
            <div className="relative z-10">
              <span className="section-eyebrow mb-4 sm:mb-6">
                Condição facilitada
              </span>
              <h2 className="mx-auto mb-4 sm:mb-6 max-w-4xl text-2xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                Coloque seu site profissional no ar em até{" "}
                <span className="gradient-text">10x sem juros e sem entrada</span>
              </h2>

              <p className="mx-auto mb-6 sm:mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
                Pagamento combinado direto comigo, sem precisar de cartão de crédito. Após quitar as parcelas, seu site segue no ar sem mensalidade e sem custos adicionais.
              </p>

              <div className="mb-7 sm:mb-10 flex flex-col sm:flex-row sm:flex-wrap justify-start gap-x-8 gap-y-2.5 sm:justify-center">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-start sm:items-center gap-2 text-xs sm:text-base text-foreground/80 font-medium"
                  >
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0 mt-0.5 sm:mt-0" />
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <Button
                variant="whatsapp"
                size="xl"
                className="button-shine w-full sm:w-auto"
                asChild
              >
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Quero solicitar meu orçamento</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-4 sm:mt-6 text-xs sm:text-sm text-center text-muted-foreground"
              >
                Atendimento direto, sem intermediários e sem automações.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
