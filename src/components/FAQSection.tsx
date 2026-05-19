import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Qual é o investimento para um site profissional?",
    answer: "O investimento varia conforme o escopo, a complexidade e o nível de personalização do projeto. Após uma conversa inicial para entender o seu cenário, você recebe uma proposta detalhada e transparente, sem qualquer compromisso de fechamento.",
  },
  {
    question: "Em quanto tempo o site fica pronto?",
    answer: "O prazo padrão é de até 7 dias úteis após o alinhamento inicial. Projetos com escopo mais enxuto podem ser entregues em menos tempo, e projetos mais robustos seguem um cronograma próprio. Você acompanha cada etapa e aprova antes de qualquer publicação.",
  },
  {
    question: "Um site profissional realmente faz diferença na contratação?",
    answer: "Sim. Para um público que pesquisa antes de decidir, um site bem estruturado funciona como sua credencial digital: organiza formação, serviços e diferenciais de forma clara, encurta o tempo de avaliação do cliente e sustenta a percepção do seu trabalho ao longo do tempo.",
  },
  {
    question: "Como funciona o pagamento?",
    answer: "O pagamento é feito via PIX. Trabalho com 50% para iniciar o projeto e 50% na entrega. Tudo combinado de forma clara antes de começarmos.",
  },
  {
    question: "Existe mensalidade para manter a página no ar?",
    answer: "Sim. Após a entrega, é combinado um valor mensal para manter a página publicada no servidor, acompanhar o funcionamento e fazer pequenas alterações quando necessário. Essa manutenção também cobre correções caso o site apresente algum problema técnico, para você não precisar se preocupar com a parte técnica.",
  },
  {
    question: "O site funciona bem no celular?",
    answer: "Sim, 100% responsivo. O site é construído pensando primeiro na experiência mobile, já que a maior parte do tráfego — vindo de buscas, redes sociais ou indicação direta — acontece pelo celular.",
  },
  {
    question: "O suporte está incluso?",
    answer: "Sim. Você recebe suporte para ajustes pós-entrega e tem acesso direto a mim no WhatsApp para tirar dúvidas. Sem atendimento robotizado, sem fila de espera.",
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="premium-card !my-0 rounded-2xl px-5 sm:px-6"
              >
                <AccordionTrigger className="py-5 text-left font-semibold text-foreground transition-colors hover:text-primary hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:rounded-full [&>svg]:border [&>svg]:border-primary/30 [&>svg]:bg-primary/10 [&>svg]:p-0.5 [&>svg]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
