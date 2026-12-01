import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useCountUp } from "@/hooks/useCountUp";
import heroBgMobile from "@/assets/hero-bg-mobile.jpg";
import heroBgDesktop from "@/assets/hero-bg-desktop.jpg";
import { getWhatsAppLink } from "@/components/QuoteModal";

function StatsCountUp({ className = "mt-6 sm:mt-8" }: { className?: string }) {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true, margin: "-50px" });

  const profissionais = useCountUp({ end: 20, duration: 2000, enabled: isInView, prefix: "+" });
  const dias = useCountUp({ end: 3, duration: 1500, enabled: isInView });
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

const heroBenefits = [
  "Até 10x sem juros e sem entrada",
  "Pagamento combinado, sem cartão",
  "Sem mensalidade após quitar",
];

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
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-background/90 via-background/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#e8ddf8] via-[#e8ddf8]/75 to-transparent" />

          {/* Textos no espaço livre superior (acima da tela do notebook) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-x-0 top-0 z-10 px-3.5 pt-[4.15rem] text-center"
          >
            <h1 className="mx-auto max-w-[21.5rem] sm:max-w-lg text-[1.35rem] sm:text-3xl font-extrabold leading-[1.12] tracking-tight text-foreground drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]">
              Seu site profissional em até{" "}
              <span className="gradient-text">10x sem juros e sem entrada</span>
            </h1>

            <p className="mx-auto mt-1.5 max-w-[20.5rem] sm:max-w-md text-[12px] sm:text-sm font-semibold leading-snug text-foreground/90 drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
              Pagamento combinado e sem cartão de crédito. Sem mensalidade!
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
                <span>Quero meu site sem entrada</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Complemento inferior na continuação da superfície da mesa */}
        <div className="bg-gradient-to-b from-[#e8ddf8] to-background px-4 pb-8 pt-2 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5">
            {heroBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-1.5 text-xs font-semibold text-foreground/85">
                <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11px] font-medium text-foreground/75">
            <CheckCircle className="w-3 h-3 text-primary shrink-0" />
            <span>Hospedagem gratuita</span>
            <span className="text-foreground/40">•</span>
            <span>No ar em até 3 dias úteis</span>
            <span className="text-foreground/40">•</span>
            <span>Só paga alterações se pedir</span>
          </p>

          <StatsCountUp className="mt-4" />
        </div>
      </div>

      {/* ==================== LAYOUT DESKTOP (com imagem horizontal de background) ==================== */}
      <div className="hidden lg:block relative min-h-[620px] xl:min-h-[680px]">
        {/* Imagem de background ocupando toda a Hero no desktop, ancorada à direita para preservar notebook e celular */}
        <img
          src={heroBgDesktop}
          alt="Notebook e smartphone exibindo site profissional"
          fetchPriority="high"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Gradientes sutis para leitura impecável na esquerda e transição suave no topo/base */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 via-45% to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background/70 to-transparent" />

        <div className="section-container relative z-10 flex min-h-[620px] xl:min-h-[680px] items-center pb-16 pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-[34rem] xl:max-w-[37rem] text-left"
          >
            <h1 className="text-4xl xl:text-[3.2rem] font-extrabold leading-[1.08] tracking-tight text-foreground">
              Seu site profissional em até{" "}
              <span className="gradient-text">10x sem juros e sem entrada</span>
            </h1>

            <p className="mt-4 max-w-lg text-base xl:text-lg font-medium leading-relaxed text-foreground/85">
              Pagamento combinado direto comigo, sem precisar de cartão de crédito. O site não tem mensalidade: terminou as parcelas, continua no ar sem custo adicional.
            </p>

            <div className="mt-6 flex justify-start">
              <Button variant="whatsapp" size="xl" className="shadow-lg" asChild>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Quero meu site sem entrada</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-start gap-x-4 gap-y-2">
              {heroBenefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-1.5 text-sm font-semibold text-foreground/85">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <p className="mt-2.5 flex flex-wrap items-center justify-start gap-x-1.5 gap-y-1 text-xs xl:text-sm font-medium text-foreground/75">
              <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Hospedagem gratuita</span>
              <span className="text-foreground/40">•</span>
              <span>No ar em até 3 dias úteis</span>
              <span className="text-foreground/40">•</span>
              <span>Só terá custo futuro se desejar alterações</span>
            </p>

            <StatsCountUp className="mt-7 mx-0 max-w-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
