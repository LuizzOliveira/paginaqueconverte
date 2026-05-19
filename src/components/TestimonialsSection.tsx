import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BadgeCheck, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Corretor de Imóveis",
    initials: "CM",
    result: "+ Conversões no WhatsApp",
    text: "Em menos de uma semana minha página de venda estava no ar e comecei a receber contatos qualificados todos os dias. Mais autoridade, mais clientes fechando.",
    stars: 5,
  },
  {
    name: "Dra. Patrícia Lima",
    role: "Fisioterapeuta",
    initials: "PL",
    result: "+ Autoridade profissional",
    text: "A página de venda transmite exatamente a credibilidade que eu precisava. Pacientes novos chegam já confiando no meu trabalho.",
    stars: 5,
  },
  {
    name: "Roberto Santana",
    role: "Empresário - Náutica",
    initials: "RS",
    result: "+ Apresentação premium",
    text: "Resultado muito acima do esperado. Hoje recebo contatos de clientes que me encontram no Google e já vêm prontos para fechar.",
    stars: 5,
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="depoimentos" className="section-shell section-focus-d" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">Depoimentos</span>

          <h2 className="section-title">
            O que meus <span className="gradient-text">clientes dizem</span>
          </h2>

          <p className="section-lead">
            A satisfação dos clientes é o resultado mais importante de cada projeto.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="premium-card premium-card-hover rounded-2xl p-6"
            >
              <Quote className="mb-5 h-6 w-6 text-primary" />

              <div className="mb-3 flex">
                {Array.from({ length: item.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {item.result}
              </p>

              <p className="mb-6 min-h-[96px] text-sm leading-relaxed text-muted-foreground">
                “{item.text}”
              </p>

              <div className="flex items-center gap-3 border-t border-border/70 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-bold text-primary">
                  {item.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-semibold text-foreground">{item.name}</p>
                    <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
