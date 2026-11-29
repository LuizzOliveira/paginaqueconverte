import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Palette, Rocket, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/components/QuoteModal";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Você me conta sobre seu negócio",
    description:
      "Começamos por uma conversa para entender seu trabalho, seu público e como você quer ser percebido. Sem pressa, sem script.",
    detail: "Respondo em até 24h após o primeiro contato.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Desenvolvemos a estrutura do seu site",
    description:
      "Cada decisão de estrutura, conteúdo e design é pensada para refletir o nível do seu trabalho. Você acompanha e aprova cada etapa.",
    detail: "Você aprova cada etapa antes de prosseguirmos.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Seu site profissional entra no ar",
    description:
      "Seu site entra no ar e passa a sustentar sua presença digital de forma consistente, com suporte contínuo para ajustes e melhorias.",
    detail: "Entrega padrão em até 7 dias úteis.",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="como-funciona" className="section-shell section-focus-e" ref={ref}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            Como trabalhamos
          </span>

          <h2 className="section-title">
            Três etapas diretas, sem burocracia. Você acompanha{" "}
            <span className="gradient-text">cada decisão antes da publicação.</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="mx-auto grid max-w-5xl gap-4 sm:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.25 }}
                className="premium-card premium-card-hover group relative overflow-hidden rounded-2xl p-5 sm:p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="flex items-center gap-3.5 sm:block">
                    <div className="text-3xl font-black leading-none text-primary/25 sm:text-5xl">
                      {step.number}
                    </div>

                    <div className="icon-tile h-10 w-10 sm:h-12 sm:w-12 mt-0 sm:mt-5">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 sm:mt-3 text-sm leading-relaxed text-muted-foreground sm:text-lg">
                      {step.description}
                    </p>

                    <p className="mt-3.5 sm:mt-4 inline-flex rounded-xl sm:rounded-full bg-primary/10 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-primary">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mx-auto mt-10 sm:mt-14 max-w-2xl text-center"
        >
          <p className="mb-2 text-lg font-bold text-foreground sm:text-2xl">
            Vamos conversar sobre o seu projeto
          </p>

          <p className="mb-5 sm:mb-6 text-sm text-muted-foreground sm:text-lg">
            Uma conversa inicial, sem compromisso, para entender se faz sentido trabalharmos juntos.
          </p>

          <Button
            variant="whatsapp"
            size="xl"
            className="w-full sm:w-auto button-shine"
            asChild
          >
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-5 h-5" />
              <span>Quero iniciar meu projeto</span>
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
