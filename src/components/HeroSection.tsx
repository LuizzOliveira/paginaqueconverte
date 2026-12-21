import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useCountUp } from "@/hooks/useCountUp";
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

export function HeroSection() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setError("Escreva seu nome e o que você precisa para enviar no WhatsApp.");
      textareaRef.current?.focus();
      return;
    }

    setError("");
    const w = window as Window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer?.push({ event: "whatsapp_form_submit" });
    window.open(getWhatsAppLink(undefined, trimmed), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden hero-gradient">
      <div className="section-container relative z-10 pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.15] tracking-tight text-foreground">
            Site profissional para sua empresa{" "}
            <span className="gradient-text">no ar em até 3 dias úteis</span>
          </h1>

          <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm sm:text-base font-medium text-foreground/80">
            <li>✓ Sem mensalidade</li>
            <li>✓ Hospedagem gratuita</li>
            <li>✓ WhatsApp integrado</li>
          </ul>
          <p className="mt-3 text-base sm:text-lg text-foreground">
            Sites a partir de <strong className="font-extrabold text-primary">R$ 600</strong>
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-5 max-w-xl rounded-2xl border border-primary/15 bg-white/85 p-3.5 sm:p-5 shadow-[0_20px_50px_-20px_hsl(var(--primary)/0.28)] backdrop-blur-md text-left"
          >
            <label htmlFor="hero-message" className="sr-only">
              Seu nome e o que você precisa
            </label>
            <textarea
              ref={textareaRef}
              id="hero-message"
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError("");
              }}
              placeholder="Ex: Olá, me chamo João e preciso de um site para minha empresa..."
              className="w-full resize-none rounded-xl border border-primary/20 bg-white px-3.5 py-3 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />

            {error && (
              <p className="mt-2 text-xs sm:text-sm font-medium text-destructive">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="whatsapp"
              size="xl"
              className="button-shine mt-3 w-full shadow-lg"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Enviar mensagem no WhatsApp</span>
              <ArrowRight className="w-5 h-5" />
            </Button>

            <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
              Ao enviar, você concorda com nossa{" "}
              <a
                href="/privacidade"
                className="font-medium text-primary underline hover:text-primary/80"
              >
                Política de Privacidade
              </a>{" "}
              (LGPD). Seus dados são usados apenas para atendimento.
            </p>
          </form>

          <div className="mt-6 space-y-1 text-center">
            <p className="text-xs sm:text-sm font-semibold text-foreground/85">
              🕵🏻‍♂️ Analista de Posicionamento
            </p>
            <p className="text-[11px] sm:text-xs font-medium text-foreground/75">
              Google Ads • Sites • Instagram
            </p>
          </div>

          <StatsCountUp className="mt-6 sm:mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
