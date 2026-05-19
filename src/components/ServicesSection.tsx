import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Instagram,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openQuoteModal } from "@/components/QuoteModal";

const services = [
  {
    icon: Instagram,
    title: "Página Profissional",
    price: "A partir de R$ 300",
    description:
      "Uma página profissional desenvolvida para fortalecer sua presença digital e transmitir mais credibilidade através do Instagram. Ideal para profissionais que desejam centralizar informações, facilitar o contato com clientes e apresentar seus serviços de forma moderna e profissional.",
    indicatedFor: [
      "Psicólogas",
      "Nutricionistas",
      "Médicas",
      "Advogadas",
      "Esteticistas",
      "Mentores",
      "Profissionais autônomos",
    ],
    includes: [
      "Design personalizado",
      "Página responsiva",
      "Botão para WhatsApp",
      "Links personalizados",
      "Apresentação profissional",
      "Identidade visual alinhada",
      "Hospedagem online",
    ],
    benefits: [
      "Mais credibilidade profissional",
      "Aparência premium no Instagram",
      "Facilidade de contato",
      "Melhor experiência para clientes",
      "Centralização dos canais de atendimento",
    ],
  },
  {
    icon: Megaphone,
    title: "Landing Page Profissional",
    price: "A partir de R$ 800",
    description:
      "Página desenvolvida estrategicamente para campanhas de anúncios e captação de clientes, com foco em conversão e apresentação profissional. Ideal para empresas e profissionais que desejam transformar visitantes em oportunidades reais de negócio.",
    includes: [
      "Estrutura focada em conversão",
      "Design premium personalizado",
      "Versão mobile e desktop",
      "Botões estratégicos",
      "Integração com WhatsApp",
      "Sessões persuasivas",
      "Otimização de carregamento",
    ],
    benefits: [
      "Mais conversões em anúncios",
      "Maior credibilidade",
      "Melhor aproveitamento do tráfego pago",
      "Comunicação mais profissional",
      "Aumento das oportunidades de contato",
    ],
  },
  {
    icon: Building2,
    title: "Site Empresarial Profissional",
    price: "A partir de R$ 1.800",
    description:
      "Desenvolvimento completo de um site profissional para empresas que desejam fortalecer sua marca, transmitir autoridade e expandir sua presença digital. Ideal para negócios que buscam uma estrutura profissional sólida na internet.",
    includes: [
      "Site completo personalizado",
      "Estrutura institucional",
      "Página de serviços",
      "Formulário de contato",
      "Integração com WhatsApp",
      "Responsividade completa",
      "SEO inicial",
      "Indexação no Google",
      "Performance otimizada",
    ],
    benefits: [
      "Mais autoridade no mercado",
      "Presença profissional no Google",
      "Fortalecimento da marca",
      "Mais confiança para clientes",
      "Canal digital próprio da empresa",
    ],
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleServiceQuote = (serviceTitle: string) => {
    openQuoteModal(serviceTitle);
  };

  return (
    <section id="servicos" className="section-shell section-focus-d" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            Catálogo de Serviços Digitais
          </span>
          <h2 className="section-title">
            Escolha o tipo de site ideal para o{" "}
            <span className="gradient-text">momento do seu negócio</span>
          </h2>
          <p className="section-lead">
            De uma página profissional para o Instagram até um site empresarial completo,
            cada projeto é pensado para transmitir confiança e gerar contatos qualificados.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="premium-card premium-card-hover group flex h-full flex-col rounded-2xl p-6"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="icon-tile">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
              </div>

              <h3 className="mb-4 text-xl font-bold leading-tight text-foreground sm:text-2xl">
                {service.title}
              </h3>
              <div className="mb-5 rounded-2xl border border-primary/25 bg-primary/10 p-4">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Investimento inicial
                </span>
                <strong className="gradient-text block text-3xl font-black leading-none tracking-tight sm:text-4xl">
                  {service.price}
                </strong>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              {service.indicatedFor && (
                <div className="mb-6 border-t border-border/70 pt-5">
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                    Indicado para
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.indicatedFor.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border/70 px-3 py-1 text-xs font-medium text-foreground/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid flex-1 gap-6 border-t border-border/70 pt-5 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                    Inclui
                  </h4>
                  <ul className="space-y-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                    Benefícios
                  </h4>
                  <ul className="space-y-2">
                    {service.benefits.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="relative z-[60] mt-8 w-full border-whatsapp/45 bg-whatsapp/10 font-semibold text-whatsapp hover:border-whatsapp hover:bg-whatsapp/15 hover:text-whatsapp"
                onClick={() => handleServiceQuote(service.title)}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
