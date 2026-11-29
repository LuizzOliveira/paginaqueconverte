import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useCountUp } from "@/hooks/useCountUp";
import heroBgMobile from "@/assets/hero-bg-mobile.jpg";
import { getWhatsAppLink } from "@/components/QuoteModal";

function StatsCountUp({ className = "mt-6 sm:mt-8" }: { className?: string }) {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, margin: "-50px" });

  const profissionais = useCountUp({ end: 20, duration: 2000, enabled: isInView, prefix: "+" });
  const dias = useCountUp({ end: 7, duration: 1500, enabled: isInView });
  const satisfacao = useCountUp({ end: 100, duration: 2500, enabled: isInView });

  return (
    <motion.div
      ref={statsRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto ${className}`}
    >
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl bg-white/85 backdrop-blur-md border border-primary/20 shadow-[0_10px_30px_-15px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {profissionais}
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-foreground/80 mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Profissionais atendidos
        </p>
      </div>
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl bg-white/85 backdrop-blur-md border border-primary/20 shadow-[0_10px_30px_-15px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {dias}
          <span className="text-xs sm:text-base ml-0.5 align-top">dias</span>
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-foreground/80 mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Prazo de entrega
        </p>
      </div>
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl bg-white/85 backdrop-blur-md border border-primary/20 shadow-[0_10px_30px_-15px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {satisfacao}%
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-foreground/80 mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Clientes satisfeitos
        </p>
      </div>
    </motion.div>
  );
}

const heroBenefits = ["Projetos a partir de R$ 600", "Seu site no ar em até 7 dias úteis", "Atendimento direto, sem intermediários"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden hero-gradient">
      {/* ==================== LAYOUT MOBILE (com imagem de background ajustada) ==================== */}
      <div className="relative lg:hidden">
        {/* Background Image posicionada proporcionalmente ao topo para encaixar textos acima e botões abaixo do notebook */}
        <div className="relative w-full bg-[#e8ddf8]">
          <img
            src={heroBgMobile}
            alt="Notebook e smartphone exibindo site profissional"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none select-none w-full h-auto block object-cover object-top"
          />

          {/* Gradientes suaves no topo (leitura do título) e na base (transição da mesa para os cards) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-background/85 via-background/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#e8ddf8] via-[#e8ddf8]/75 to-transparent" />

          {/* Textos no espaço livre superior (acima da tela do notebook) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-x-0 top-0 z-10 px-4 pt-[4.5rem] text-center"
          >
            <h1 className="mx-auto max-w-[20rem] sm:max-w-md text-[1.65rem] sm:text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)]">
              Seu negócio precisa de um site{" "}
              <span className="gradient-text">profissional?</span>
            </h1>

            <p className="mx-auto mt-1.5 max-w-[18.5rem] sm:max-w-sm text-[13px] sm:text-base font-semibold leading-snug text-foreground/85 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
              Atrair mais Clientes, e aumentar seu faturamento.
            </p>
          </motion.div>

          {/* CTA posicionado na superfície da mesa (abaixo do teclado do notebook) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute inset-x-0 bottom-3 z-10 px-4"
          >
            <Button variant="whatsapp" size="xl" className="button-shine w-full shadow-xl" asChild>
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-5 h-5" />
                <span>Quero meu site profissional</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Complemento inferior na continuação da superfície da mesa */}
        <div className="bg-gradient-to-b from-[#e8ddf8] to-background px-4 pb-8 pt-2 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5">
            {heroBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-1.5 text-xs font-medium text-foreground/80">
                <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11px] font-medium text-foreground/70">
            <CheckCircle className="w-3 h-3 text-primary shrink-0" />
            <span>Hospedagem gratuita</span>
            <span className="text-foreground/40">•</span>
            <span>Ajudo com o domínio</span>
            <span className="text-foreground/40">•</span>
            <span>Configuração completa</span>
          </p>

          <StatsCountUp className="mt-4" />
        </div>
      </div>

      {/* ==================== LAYOUT DESKTOP ==================== */}
      <div className="hidden lg:block pb-20 pt-32 relative">
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="text-left">
                <h1 className="text-5xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight text-foreground">
                  Seu negócio precisa de um site{" "}
                  <span className="gradient-text">profissional?</span>
                </h1>

                <p className="mt-4 max-w-xl text-xl font-medium leading-relaxed text-foreground/80">
                  Atrair mais Clientes, e aumentar seu faturamento.
                </p>

                <div className="mt-6 flex justify-start">
                  <Button variant="whatsapp" size="xl" className="button-shine" asChild>
                    <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>Quero meu site profissional</span>
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </Button>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-start gap-x-4 gap-y-2">
                  {heroBenefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 flex flex-wrap items-center justify-start gap-x-1.5 gap-y-1 text-sm text-muted-foreground/75">
                  <CheckCircle className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                  <span>Hospedagem gratuita</span>
                  <span className="text-muted-foreground/40">•</span>
                  <span>Ajudo com o domínio</span>
                  <span className="text-muted-foreground/40">•</span>
                  <span>Configuração completa</span>
                </p>

                <StatsCountUp className="mt-8" />
              </div>

              <div className="relative">
                <img
                  src={heroBgMobile}
                  alt="Notebook e smartphone exibindo site profissional"
                  className="w-full max-h-[540px] object-cover object-center rounded-3xl border border-primary/20 shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
