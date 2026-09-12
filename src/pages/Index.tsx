import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";

import { BenefitsSection } from "@/components/BenefitsSection";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";

import { FAQSection } from "@/components/FAQSection";
import { PricingSection } from "@/components/PricingSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

type IndexProps = {
  section?: string;
};

const Index = () => {
  useEffect(() => {
    const scrollToSection = (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };

    const handleScroll = () => {
      // Handle hash fragment from URL
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        scrollToSection(hash);
      }
    };

    // Initial scroll
    const timeout = window.setTimeout(handleScroll, 500);

    // Listen for hash changes
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        window.setTimeout(() => scrollToSection(hash), 500);
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Hook para atualizar URL conforme usuário rola a página
  useEffect(() => {
    const sectionIds = [
      'inicio',
      'publico',
      'projetos',
      'prova-social',
      'beneficios',
      'como-funciona',
      'perguntas',
      'chamada'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (sectionId && window.location.hash !== `#${sectionId}`) {
            window.history.replaceState(null, '', `#${sectionId}`);
          }
        }
      });
    }, observerOptions);

    // Observar todas as seções
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Sites Profissionais que Convertem | Páginas que Convertem</title>
        <meta
          name="description"
          content="Sites profissionais sob medida para especialistas e empresas que valorizam credibilidade. Atendimento consultivo e entrega em 7 dias."
        />
        <link rel="canonical" href="/" />
        <meta property="og:title" content="Sites Profissionais que Convertem" />
        <meta
          property="og:description"
          content="Apresentação digital estratégica para profissionais que tratam sua reputação com seriedade."
        />
        <meta property="og:url" content="/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Qual é o investimento para um site profissional?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O investimento varia conforme o escopo, a complexidade e o nível de personalização do projeto. Após uma conversa inicial para entender o seu cenário, você recebe uma proposta detalhada e transparente, sem qualquer compromisso de fechamento.",
                },
              },
              {
                "@type": "Question",
                name: "Em quanto tempo o site fica pronto?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O prazo padrão é de até 7 dias úteis após o alinhamento inicial. Projetos com escopo mais enxuto podem ser entregues em menos tempo, e projetos mais robustos seguem um cronograma próprio.",
                },
              },
              {
                "@type": "Question",
                name: "Um site profissional realmente faz diferença na contratação?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Para um público que pesquisa antes de decidir, um site bem estruturado funciona como sua credencial digital: organiza formação, serviços e diferenciais de forma clara e sustenta a percepção do seu trabalho.",
                },
              },
              {
                "@type": "Question",
                name: "Como funciona o pagamento?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O pagamento é feito via PIX, com 50% para iniciar o projeto e 50% na entrega.",
                },
              },
              {
                "@type": "Question",
                name: "Existe mensalidade para manter a página no ar?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Após a entrega, é combinado um valor mensal para manter a página publicada, acompanhar o funcionamento, fazer pequenas alterações e cobrir correções técnicas.",
                },
              },
              {
                "@type": "Question",
                name: "O site funciona bem no celular?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, 100% responsivo. O site é construído pensando primeiro na experiência mobile.",
                },
              },
              {
                "@type": "Question",
                name: "O suporte está incluso?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Você recebe suporte para ajustes pós-entrega e tem acesso direto via WhatsApp.",
                },
              },
            ],
          })}
        </script>
      </Helmet>
      <Header />
      <main>
        <div id="inicio">
          <HeroSection />
        </div>
        <div id="publico">
          <TargetAudienceSection />
        </div>
        <div id="projetos">
          <ProjectsSection />
        </div>
        <div id="prova-social">
          <SocialProofSection />
        </div>
        <div id="beneficios">
          <BenefitsSection />
        </div>
        <div id="como-funciona">
          <HowItWorksSection />
        </div>
        <div id="planos">
          <PricingSection />
        </div>
        <div id="perguntas">
          <FAQSection />
        </div>
        <div id="chamada">
          <CTASection />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
