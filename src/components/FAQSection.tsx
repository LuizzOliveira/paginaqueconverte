import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Quanto custa um site profissional?",
    answer: "Os projetos têm investimento a partir de R$ 1.500. O valor final varia conforme o escopo, a complexidade e o nível de personalização. Após uma conversa inicial para entender o seu cenário, você recebe uma proposta detalhada e transparente, sem qualquer compromisso de fechamento.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer: "O prazo padrão é de até 7 dias úteis após o alinhamento inicial. Projetos com escopo mais enxuto podem ser entregues em menos tempo, e projetos mais robustos seguem um cronograma próprio. Você acompanha cada etapa e aprova antes de qualquer publicação.",
  },
  {
    question: "O site funciona no celular?",
    answer: "Sim, 100% responsivo. O site é construído pensando primeiro na experiência mobile, já que a maior parte do tráfego — vindo de buscas, redes sociais ou indicação direta — acontece pelo celular.",
  },
  {
    question: "O domínio e a hospedagem estão inclusos?",
    answer: "A hospedagem é gratuita. A aquisição do domínio é feita separadamente pelo cliente, mas a configuração completa do domínio no site está inclusa no serviço.",
  },
  {
    question: "Vocês fazem suporte e manutenção após a entrega?",
    answer: "Sim. Você recebe suporte para ajustes pós-entrega e tem acesso direto a mim no WhatsApp para tirar dúvidas. Sem atendimento robotizado, sem fila de espera.",
  },
  {
    question: "O site é otimizado para o Google?",
    answer: "Sim. Todos os sites são entregues com estrutura técnica otimizada para buscas: títulos, descrições, hierarquia de conteúdo, velocidade de carregamento e responsividade mobile — fatores que o Google considera no ranqueamento.",
  },
  {
    question: "Como funciona o pagamento?",
    answer: "O pagamento é feito via PIX. Trabalho com 50% para iniciar o projeto e 50% na entrega. Tudo combinado de forma clara antes de começarmos.",
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="section-shell section-focus-b" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            Dúvidas frequentes
          </span>
          <h2 className="section-title">
            Tudo o que você precisa <span className="gradient-text">saber</span>
          </h2>
          <p className="section-lead">
            As principais dúvidas antes de começar seu projeto
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto max-w-3xl"
        >
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`premium-card rounded-2xl overflow-hidden transition-colors ${
                    isOpen ? "border-primary/35" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 text-left cursor-pointer select-none focus:outline-none"
                    onClick={() => toggle(index)}
                  >
                    <div className="flex items-center justify-between py-4 sm:py-5 gap-3 sm:gap-4">
                      <span className="text-left text-sm sm:text-base font-semibold text-foreground transition-colors">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="shrink-0 h-5 w-5 rounded-full border border-primary/30 bg-primary/10 p-0.5 text-primary flex items-center justify-center"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/50 px-5 pb-5 pt-3.5 sm:px-6">
                          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
