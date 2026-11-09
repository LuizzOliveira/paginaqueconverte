import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check, CheckCircle, Info } from "lucide-react";
import { getWhatsAppLink } from "@/components/QuoteModal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const plans = [
  {
    name: "START",
    price: "1.500",
    description: "Para quem precisa de uma presença profissional, objetiva e bem estruturada na internet.",
    sectionsLimit: "Até 5 seções",
    isPopular: false,
    cta: "Quero começar",
    deliverables: [
      "Design personalizado",
      "Site responsivo",
      "Até 5 seções",
      "Até 8 imagens curadas",
      "SEO técnico básico",
      "WhatsApp/CTA quando aplicável",
      "Configuração do domínio",
      "Hospedagem gratuita",
      "Ajustes dentro do escopo",
    ],
  },
  {
    name: "PROFISSIONAL",
    price: "2.500",
    description: "Para quem quer apresentar melhor sua autoridade, serviços, diferenciais e gerar mais confiança.",
    sectionsLimit: "Até 8 seções",
    isPopular: true,
    cta: "Quero meu site",
    deliverables: [
      "Tudo do plano Start",
      "Até 8 seções",
      "Até 15 imagens curadas",
      "Processo / como funciona",
      "Prova social ou portfólio",
      "FAQ quando fizer sentido",
      "Estrutura mais completa de conversão",
      "Configuração do domínio",
      "Hospedagem gratuita",
    ],
  },
  {
    name: "PREMIUM",
    price: "3.500",
    description: "Para empresas e profissionais que precisam de uma apresentação completa, sofisticada e estratégica.",
    sectionsLimit: "Até 12 seções",
    isPopular: false,
    cta: "Quero um projeto completo",
    deliverables: [
      "Tudo do plano Profissional",
      "Até 12 seções",
      "Até 25 imagens curadas",
      "Maior profundidade de apresentação",
      "Áreas de atendimento quando aplicável",
      "FAQ e tratamento de objeções",
      "Estrutura avançada de conversão",
      "Configuração do domínio",
      "Hospedagem gratuita",
    ],
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="planos" className="section-shell section-focus-b" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            Planos
          </span>
          <h2 className="section-title">
            Escolha o formato ideal para o <span className="gradient-text">seu negócio</span>
          </h2>
          <p className="section-lead max-w-2xl mx-auto">
            Cada projeto é desenvolvido de forma personalizada. Escolha o nível de estrutura que melhor atende ao momento do seu negócio.
          </p>
        </motion.div>

        {/* Mensagem Diferencial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl mb-8 sm:mb-12 text-center"
        >
          <div className="inline-flex items-start sm:items-center gap-3 bg-primary/5 border border-primary/10 rounded-2xl sm:rounded-full px-4 py-3 sm:px-5 text-left sm:text-center text-xs sm:text-sm text-muted-foreground/90 font-medium">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5 sm:mt-0" />
            <span>
              Você não precisa saber exatamente como o seu site deve ser. Eu analiso seu negócio e estruturo o projeto para que seus clientes tenham a melhor percepção da sua empresa.
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-start">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className={`relative premium-card rounded-2xl flex flex-col h-full ${
                plan.isPopular ? "mt-2 lg:mt-0 border-primary/50 shadow-[0_16px_48px_-12px_hsl(var(--primary)/0.2)] lg:-translate-y-4 lg:hover:-translate-y-6 transition-transform duration-300" : "border-border/60"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-0 right-0 flex justify-center">
                  <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">
                    MAIS ESCOLHIDO
                  </span>
                </div>
              )}

              <div className="p-5 sm:p-8 flex-1 flex flex-col">
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed lg:min-h-[4.5rem]">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-5 sm:mb-6">
                  <span className="text-3xl sm:text-4xl font-black text-foreground">
                    R$ {plan.price}
                  </span>
                </div>

                <div className="flex-1 mb-6 sm:mb-8">
                  <p className="text-xs sm:text-sm font-semibold text-foreground mb-3 sm:mb-4 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    O que está incluso:
                  </p>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {plan.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <Button
                    variant={plan.isPopular ? "whatsapp" : "outline"}
                    size="lg"
                    className={`w-full ${plan.isPopular ? "button-shine" : ""}`}
                    asChild
                  >
                    <a href={getWhatsAppLink(plan.name)} target="_blank" rel="noopener noreferrer">
                      {plan.isPopular && <WhatsAppIcon className="w-5 h-5" />}
                      <span>{plan.cta}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabela de Comparação Visual Simplificada */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-4xl mx-auto mt-12 sm:mt-20"
        >
          <div className="premium-card rounded-2xl p-4 sm:p-8 overflow-x-auto">
            <h3 className="text-base sm:text-lg font-bold text-center mb-4 sm:mb-6">Comparação Rápida</h3>
            <table className="w-full text-xs sm:text-sm text-left">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="pb-3 sm:pb-4 pr-2 font-medium text-muted-foreground w-[43%] sm:w-[40%]">Recurso / Escopo</th>
                  <th className="pb-3 sm:pb-4 px-1 font-bold text-foreground text-center w-[19%] sm:w-[20%]">START</th>
                  <th className="pb-3 sm:pb-4 px-1 font-bold text-primary text-center w-[19%] sm:w-[20%]">
                    <span className="sm:hidden">PROF.</span>
                    <span className="hidden sm:inline">PROFISSIONAL</span>
                  </th>
                  <th className="pb-3 sm:pb-4 pl-1 font-bold text-foreground text-center w-[19%] sm:w-[20%]">PREMIUM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Limite de Seções</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center whitespace-nowrap">Até 5</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center font-medium text-foreground whitespace-nowrap">Até 8</td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center whitespace-nowrap">Até 12</td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Quantidade de Imagens</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center whitespace-nowrap">Até 8</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center font-medium text-foreground whitespace-nowrap">Até 15</td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center whitespace-nowrap">Até 25</td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Design personalizado</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Site Responsivo</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Configuração de domínio</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Hospedagem gratuita</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                </tr>
                <tr>
                  <td className="py-3 sm:py-3.5 pr-2 font-medium">Ajustes necessários no escopo</td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 px-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                  <td className="py-3 sm:py-3.5 pl-1 text-center"><CheckCircle className="w-4 h-4 mx-auto text-primary" /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-center text-muted-foreground max-w-2xl mx-auto">
            O projeto inclui os ajustes necessários para que o resultado final esteja de acordo com a expectativa, desde que estejam relacionados ao escopo contratado. Novas seções ou funcionalidades poderão ser orçadas separadamente.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
