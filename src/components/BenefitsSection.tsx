import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, ShieldCheck, LayoutDashboard, ThumbsUp } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Autoridade construída com consistência",
    description: "Uma apresentação digital coerente reforça a percepção do seu trabalho ao longo do tempo — um ativo de marca, não uma ação pontual.",
  },
  {
    icon: Users,
    title: "Decisão mais informada do cliente",
    description: "Quem chega ao seu contato já entendeu seu trabalho, sua proposta e seus diferenciais. A conversa começa em outro patamar.",
  },
  {
    icon: ThumbsUp,
    title: "Percepção compatível com o seu nível",
    description: "Design sóbrio e conteúdo bem estruturado posicionam você junto a referências do seu mercado — sem apelos forçados.",
  },
  {
    icon: LayoutDashboard,
    title: "Presença que sustenta o longo prazo",
    description: "Seu site continua trabalhando a sua reputação enquanto você foca no atendimento — disponível para quem te pesquisar, a qualquer hora.",
  },
];

export function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="beneficios" className="section-shell section-focus-a" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            O que isso entrega
          </span>
          <h2 className="section-title">
            O que um site profissional bem feito
            <span className="gradient-text"> agrega ao seu trabalho</span>
          </h2>
          <p className="section-lead">
            Ganhos estruturais de marca e percepção — pensados para quem avalia decisões com calma.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="premium-card premium-card-hover group rounded-2xl p-6"
            >
              <div className="icon-tile mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-foreground">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
