import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, ShieldCheck, LayoutDashboard, ThumbsUp } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Mais autoridade",
    description: "Um site bem estruturado posiciona seu negócio com mais profissionalismo antes mesmo do primeiro contato.",
  },
  {
    icon: Users,
    title: "Mais confiança do cliente",
    description: "Quem encontra seu site entende melhor o que você faz e como pode ajudar. A conversa começa em outro patamar.",
  },
  {
    icon: ThumbsUp,
    title: "Mais facilidade para ser encontrado",
    description: "Seu site fica disponível 24h por dia para quem quiser conhecer seu negócio e seus serviços.",
  },
  {
    icon: LayoutDashboard,
    title: "Mais contatos pelo WhatsApp",
    description: "CTAs estratégicos facilitam o contato direto, encurtando o caminho entre a visita e o orçamento.",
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
            O que um site profissional
            <span className="gradient-text"> entrega para sua empresa</span>
          </h2>
          <p className="section-lead">
            Benefícios de um site profissional para o seu negócio.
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
