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
    "Atendimento consultivo",
    "Projeto sob medida",
    "Hospedagem gratuita",
    "Auxílio na escolha e compra do domínio",
    "Configuração completa para colocar seu site no ar",
  ];

  return (
    <section id="contato" className="section-shell section-focus-b" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-3xl" />

          <div className="premium-card relative overflow-hidden rounded-2xl border-primary/15 p-8 text-left sm:text-center sm:p-12 lg:p-16">
            <div className="relative z-10">
              <span className="section-eyebrow mb-6">
                Próximo passo
              </span>
              <h2 className="mx-auto mb-6 max-w-4xl text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Pronto para ter um site profissional{" "}
                <span className="gradient-text">para sua empresa</span>?
              </h2>

              <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Apresente seu negócio com mais credibilidade e facilite o contato com seus clientes.
              </p>

              <div className="mb-10 flex flex-wrap justify-start gap-x-8 gap-y-3 sm:justify-center">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-2 text-sm sm:text-base text-foreground/80 font-medium"
                  >
                    <CheckCircle className="w-5 h-5 text-primary" />
                    {benefit}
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
                  Quero solicitar meu orçamento
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-6 text-sm text-muted-foreground"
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
