import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function SEOTextSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 relative bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
            Páginas de Venda e Sites Profissionais que Convertem
          </h2>

          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="text-lg mb-6">
              Entregamos páginas de venda profissionais e sites estratégicos para atrair clientes e aumentar suas vendas. Nossos projetos são elaborados com foco em conversão, experiência do usuário e geração de contatos diretos pelo WhatsApp.
            </p>

            <p className="mb-6">
              Atendemos profissionais como clínicas, consultores e negócios locais que precisam de uma presença digital profissional, confiável e preparada para vender.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Páginas de Venda para Conversão</h3>
                <p>
                  Páginas otimizadas para transformar visitantes em clientes. Design moderno, conteúdo persuasivo e CTAs estratégicos que levam diretamente ao WhatsApp.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Sites Profissionais Completos</h3>
                <p>
                  Presença digital completa com informações sobre serviços, depoimentos, FAQ e formulários de contato. Ideal para construir autoridade e confiança.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-primary font-medium">
                <a href="#faq" className="hover:underline">Saiba mais sobre páginas de venda profissionais</a> •
                <a href="#como-funciona" className="hover:underline ml-2">Veja como funciona uma página de venda profissional</a> •
                <a href="#beneficios" className="hover:underline ml-2">Entenda como um site pode gerar clientes no WhatsApp</a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
