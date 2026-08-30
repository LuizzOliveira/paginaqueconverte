import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Palette, Rocket, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { openQuoteModal } from "@/components/QuoteModal";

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
    <section id="como-funciona" className="section-shell section-focus-a" ref={ref}>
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
            Como funciona: <span className="gradient-text">simples e acompanhado</span>
          </h2>

          <p className="section-lead">
            Três etapas diretas, sem burocracia. Você acompanha cada decisão antes da publicação.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mx-auto grid max-w-5xl gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.35 }}
                className="premium-card premium-card-hover group relative overflow-hidden rounded-2xl p-6 sm:p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex flex-col sm:flex-row items-start gap-6">
                  <div className="flex items-center gap-4 sm:block">
                    <div className="text-4xl font-black leading-none text-primary/20 sm:text-5xl">
                      {step.number}
                    </div>

                    <div className="icon-tile mt-0 sm:mt-5">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {step.description}
                    </p>

                    <p className="mt-4 inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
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
          className="mx-auto mt-14 max-w-2xl text-center"
        >
          <p className="mb-2 text-xl font-bold text-foreground sm:text-2xl">
            Vamos conversar sobre o seu projeto
          </p>

          <p className="mb-6 text-base text-muted-foreground sm:text-lg">
            Uma conversa inicial, sem compromisso, para entender se faz sentido trabalharmos juntos.
          </p>

          <Button
            variant="whatsapp"
            size="xl"
            className="button-shine"
            onClick={() => openQuoteModal()}
          >
            <WhatsAppIcon className="w-5 h-5" />
            Iniciar conversa
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
