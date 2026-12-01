import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Como funciona o pagamento em até 10x sem juros e sem entrada?",
    answer:
      "O pagamento é combinado diretamente comigo, sem precisar de cartão de crédito e sem cobrança de entrada. Alinhamos o projeto, colocamos seu site no ar e você paga em até 10 parcelas mensais sem juros.",
  },
  {
    question: "O site tem mensalidade? Pago algo depois que acabam as parcelas?",
    answer:
      "Não tem mensalidade! A hospedagem é gratuita e, após o fim das parcelas, o seu site continua no ar sem nenhum custo adicional comigo. Só haverá cobrança futura caso você deseje solicitar alterações ou novas seções no site.",
  },
  {
    question: "Quanto custa um site profissional?",
    answer:
      "O valor varia conforme a estrutura ideal para o seu negócio. Após uma conversa rápida pelo WhatsApp para entender sua necessidade, envio uma proposta transparente já com a opção em até 10x sem juros e sem entrada.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Seu site entra no ar em até 3 dias úteis após o alinhamento inicial. Você acompanha cada etapa e aprova tudo antes da publicação.",
  },
  {
    question: "E o domínio (www.suaempresa.com.br), como funciona?",
    answer:
      "A hospedagem é 100% gratuita. O registro do domínio próprio é adquirido diretamente no seu nome (taxa anual padrão do órgão de registro, em torno de R$ 40/ano), e eu faço toda a configuração completa para você sem custo extra.",
  },
  {
    question: "O site funciona bem no celular e é otimizado para o Google?",
    answer:
      "Sim! Todos os sites são 100% responsivos (incluindo abertura rápida pelo navegador do Instagram) e entregues com estrutura técnica otimizada para buscas no Google.",
  },
  {
    question: "Como funciona caso eu precise alterar algo no site depois?",
    answer:
      "Durante a entrega, todos os ajustes do escopo estão inclusos. Depois que o site já estiver entregue, ele segue no ar sem custo fixo; caso futuramente você queira mudar textos, fotos ou adicionar conteúdos, é só me chamar no WhatsApp que orçamos apenas a alteração pontual.",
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
    <section id="faq" className="section-shell section-focus-c" ref={ref}>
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
