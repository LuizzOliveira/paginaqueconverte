import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link2Off, Eye, ShieldOff } from "lucide-react";

const problems = [
  {
    icon: Link2Off,
    title: "Bio sem profundidade",
    description: "Um link genérico ou um perfil de rede social não comunicam o nível do seu trabalho. Quem pesquisa antes de contratar precisa de mais para confiar.",
  },
  {
    icon: Eye,
    title: "Informações dispersas",
    description: "Quando formação, serviços e diferenciais ficam espalhados, o potencial cliente leva mais tempo para entender seu valor — e muitas vezes desiste no caminho.",
  },
  {
    icon: ShieldOff,
    title: "Percepção de marca abaixo do real",
    description: "Profissionais e empresas sérias são avaliados também pela aparência digital. Sem um site próprio, a percepção do seu trabalho fica abaixo do que ele realmente é.",
  },
];

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="problemas" className="section-shell section-focus-a" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-destructive/5 to-transparent" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow border-destructive/20 bg-destructive/10 text-destructive">
            Um ponto para refletir
          </span>
          <h2 className="section-title">
            Sua presença digital comunica o{" "}
            <span className="text-destructive">mesmo nível</span> do seu trabalho?
          </h2>
          <p className="section-lead">
            Clientes que avaliam antes de contratar formam opinião pelo que encontram sobre você. Quando essa percepção fica abaixo do real, decisões importantes acabam indo para outro lado.
          </p>
        </motion.div>

        {/* 3 Cards */}
        <div className="mx-auto mb-12 grid max-w-5xl gap-6 sm:grid-cols-3">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="premium-card premium-card-hover group rounded-2xl p-6 text-center sm:p-7"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <problem.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-foreground">
                {problem.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Transition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-2 text-xl font-bold text-foreground sm:text-2xl">
            A proposta:{" "}
            <span className="gradient-text">um site que apresenta seu trabalho com a seriedade que ele merece.</span>
          </p>
          <p className="text-muted-foreground">
            Formação, serviços, diferenciais e contato — tudo organizado em um único lugar, com clareza e consistência.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
