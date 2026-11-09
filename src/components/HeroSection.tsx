import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useCountUp } from "@/hooks/useCountUp";
import heroMockup from "@/assets/hero-mockup-empresa.jpg";
import { getWhatsAppLink } from "@/components/QuoteModal";

function StatsCountUp() {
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
      className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto mt-3 sm:mt-4"
    >
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl glass-card border border-border/60 shadow-[0_10px_40px_-20px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {profissionais}
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Profissionais atendidos
        </p>
      </div>
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl glass-card border border-border/60 shadow-[0_10px_40px_-20px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {dias}
          <span className="text-xs sm:text-base ml-0.5 align-top">dias</span>
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Prazo de entrega
        </p>
      </div>
      <div className="text-center px-1.5 py-2.5 sm:px-4 sm:py-4 rounded-xl glass-card border border-border/60 shadow-[0_10px_40px_-20px_hsl(var(--primary)/0.25)]">
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold gradient-text tracking-tight leading-none">
          {satisfacao}%
        </p>
        <div className="mx-auto mt-1.5 sm:mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-1.5 sm:mt-2 font-semibold uppercase leading-tight">
          Clientes satisfeitos
        </p>
      </div>
    </motion.div>
  );
}

const heroBenefits = ["Projetos a partir de R$ 1.500", "Seu site no ar em até 7 dias úteis", "Atendimento direto, sem intermediários"];

export function HeroSection() {
  return (
    <section className="relative flex items-center hero-gradient overflow-hidden pb-10 pt-20 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
            <div className="text-center lg:text-left">
              {/* Headline */}
              <h1 className="font-display text-[2.15rem] leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Seu negócio precisa de um{" "}
                <em className="italic">site{" "}</em>
                <span className="gradient-text">profissional?</span>
              </h1>


              {/* Hero Mockup Image - Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mx-auto mb-5 mt-5 w-full max-w-[min(100%,1180px)] lg:hidden"
              >
                <div className="relative">
                  <div className="absolute -top-2 left-3 h-8 w-8 rotate-12 rounded-md border border-primary/45" />
                  <div className="absolute right-1 top-8 h-10 w-10 rounded-full border border-primary-glow/45" />
                  <div className="absolute -bottom-2 left-1/4 h-7 w-7 rotate-45 bg-primary/15" />
                  <img
                    src={heroMockup}
                    alt="Notebook e smartphone exibindo site profissional para empresa"
                    width={1280}
                    height={1280}
                    fetchPriority="high"
                    decoding="async"
                    className="relative z-10 w-full max-h-[250px] sm:max-h-[360px] object-cover object-top rounded-2xl border border-white/10 shadow-2xl"
                  />
                </div>
                <StatsCountUp />
              </motion.div>

              <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-relaxed text-foreground/80 sm:text-lg lg:mx-0 lg:text-xl">
                Crie um site profissional para apresentar sua empresa com credibilidade e facilitar o contato com novos clientes.
              </p>

              {/* CTA principal */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-5 sm:mt-6 flex justify-center lg:justify-start"
              >
                <Button variant="whatsapp" size="xl" className="button-shine w-full sm:w-auto" asChild>
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Quero meu site profissional</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Button>
              </motion.div>

              {/* Benefits checklist */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start"
              >
                {heroBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </motion.div>

              {/* Microprova: hospedagem e domínio */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="mb-2 sm:mb-6 mt-3 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs sm:text-sm text-muted-foreground/75 lg:justify-start"
              >
                <CheckCircle className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                <span>Hospedagem gratuita</span>
                <span className="text-muted-foreground/40">•</span>
                <span>Ajudo com o domínio</span>
                <span className="text-muted-foreground/40">•</span>
                <span>Configuração completa</span>
              </motion.p>
            </div>

            {/* Hero Mockup Image - Desktop */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -left-5 top-8 h-16 w-16 rotate-12 rounded-lg border border-primary/45" />
                <div className="absolute -right-4 top-1/4 h-20 w-20 rounded-full border border-primary-glow/45" />
                <div className="absolute bottom-8 left-8 h-10 w-10 rotate-45 bg-primary/15" />
                <div className="absolute right-16 -bottom-3 h-8 w-24 rounded-full border border-white/15" />
                <img
                  src={heroMockup}
                  alt="Notebook e smartphone exibindo site profissional para empresa"
                  width={1280}
                  height={1280}
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 w-full max-h-[300px] xl:max-h-[340px] object-cover object-top rounded-lg border border-white/10"
                />
              </div>
              <StatsCountUp />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
