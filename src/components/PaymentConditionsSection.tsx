import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CreditCard,
  Infinity as InfinityIcon,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";

const conditionPillars = [
  {
    icon: CalendarClock,
    title: "Até 10x sem juros e sem entrada",
    description:
      "Você não precisa tirar um valor alto do caixa de uma só vez. Seu site entra no ar primeiro para já começar a atrair clientes enquanto você paga em parcelas leves.",
  },
  {
    icon: CreditCard,
    title: "Pagamento combinado, sem cartão de crédito",
    description:
      "Sem depender de banco e sem comprometer o limite do seu cartão. Combinamos os vencimentos diretamente comigo, de forma simples, transparente e sem juros.",
  },
  {
    icon: InfinityIcon,
    title: "Zero mensalidade: quitou, continua no ar",
    description:
      "Aqui você não fica refém de assinatura eterna. Terminou de pagar as parcelas, o site continua funcionando normalmente no ar sem nenhum custo mensal.",
  },
  {
    icon: Wrench,
    title: "Só paga no futuro se pedir alterações",
    description:
      "A hospedagem é gratuita. Após o fim das parcelas, seu custo fixo comigo é zero — só haverá cobrança caso você deseje fazer novas alterações ou atualizações no site.",
  },
];

const timeline = [
  {
    badge: "Passo 1 • R$ 0 de entrada",
    title: "Seu site entra no ar",
    text: "Alinhamos seu projeto e entregamos seu site profissional pronto em até 3 dias úteis, sem cobrar entrada.",
  },
  {
    badge: "Passo 2 • Até 10x sem juros",
    title: "Parcelas combinadas",
    text: "Você paga mês a mês no formato combinado direto comigo, sem precisar de cartão de crédito.",
  },
  {
    badge: "Passo 3 • R$ 0 de mensalidade",
    title: "Livre de custos fixos",
    text: "Acabaram as parcelas? Seu site segue no ar sem custo adicional. Só paga se pedir alterações futuras.",
  },
];

export function PaymentConditionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="condicoes" className="section-shell section-focus-c" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            Condições exclusivas
          </span>
          <h2 className="section-title">
            Por que você pode ter seu site em até{" "}
            <span className="gradient-text">10x sem juros, sem entrada e sem cartão?</span>
          </h2>
          <p className="section-lead">
            Muitos negócios deixam de ter um site profissional por causa de valores altos à vista, falta de limite no cartão ou medo de mensalidades eternas. Criei um modelo justo onde <strong>o site não tem mensalidade</strong> e passa a se pagar com os próprios clientes que atrai.
          </p>
        </motion.div>

        {/* Destaque explicativo central */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-8 sm:mb-10 max-w-4xl rounded-2xl border border-primary/25 bg-primary/[0.06] p-5 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 text-left">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BadgeCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                Por que essa condição existe? Porque nosso modelo não prende você em mensalidades.
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Utilizo uma estrutura moderna com hospedagem gratuita. Por isso, você investe apenas na criação do projeto (parcelado de forma combinada em até 10x sem juros e sem entrada). <strong>Terminou de pagar as parcelas, o site continua no ar sem custo adicional</strong> — você só paga novamente se um dia quiser solicitar alterações no site.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 4 Pilares das condições */}
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-6">
          {conditionPillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
              className="premium-card premium-card-hover group rounded-2xl p-5 sm:p-6"
            >
              <div className="icon-tile mb-4 h-11 w-11 sm:h-12 sm:w-12">
                <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Linha do tempo simples: Antes, Durante e Depois das parcelas */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mx-auto mt-8 sm:mt-10 max-w-5xl"
        >
          <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
            {timeline.map((step) => (
              <div
                key={step.badge}
                className="rounded-2xl border border-border bg-background p-4 sm:p-5"
              >
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {step.badge}
                </span>
                <h4 className="mt-3 text-sm sm:text-base font-bold text-foreground">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA da seção */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 sm:mt-12 text-center"
        >
          <Button variant="whatsapp" size="xl" className="w-full sm:w-auto" asChild>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-5 h-5" />
              <span>Quero meu site em até 10x sem entrada</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <p className="mt-2.5 text-xs text-muted-foreground">
            Sem cartão de crédito • Sem juros • Sem mensalidade após quitar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
