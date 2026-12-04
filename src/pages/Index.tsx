import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";

import { BenefitsSection } from "@/components/BenefitsSection";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BioSiteSection } from "@/components/BioSiteSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { InstagramTrustSection } from "@/components/InstagramTrustSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";

import { FAQSection } from "@/components/FAQSection";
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

  return (
    <div className="min-h-[100dvh] bg-background">
      <Helmet>
        <title>Criação de Sites Profissionais | Luiz Oliveira</title>
        <meta
          name="description"
          content="Criação de sites profissionais, landing pages e bio sites para empresas. Site no ar em até 3 dias úteis, com 1º ano incluso e plano anual a partir do 2º ano."
        />
        <link rel="canonical" href="https://paginaqueconverte.com/" />
        <meta property="og:title" content="Criação de Sites Profissionais | Luiz Oliveira" />
        <meta
          property="og:description"
          content="Seu site profissional no ar em até 3 dias úteis, focado em atrair clientes no WhatsApp, com 1º ano incluso e plano anual a partir do 2º ano."
        />
        <meta property="og:url" content="https://paginaqueconverte.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Quanto custa um site profissional?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O valor varia conforme a estrutura ideal para o seu negócio. Após uma conversa rápida pelo WhatsApp para entender sua necessidade, você recebe uma proposta detalhada e sem compromisso.",
                },
              },
              {
                "@type": "Question",
                name: "Como funciona para manter o site no ar após o primeiro ano?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Trabalhamos com plano anual, com pagamento somente a partir do segundo ano. O primeiro ano já está incluso na criação do projeto.",
                },
              },
              {
                "@type": "Question",
                name: "Em quanto tempo o site fica pronto?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O site entra no ar em até 3 dias úteis após o alinhamento inicial.",
                },
              },
              {
                "@type": "Question",
                name: "O site funciona bem no celular?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, 100% responsivo e otimizado para celular e para o navegador do Instagram.",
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
        <BioSiteSection />
        <div id="prova-social">
          <SocialProofSection />
        </div>
        <InstagramTrustSection />
        <div id="beneficios">
          <BenefitsSection />
        </div>
        <div id="como-funciona">
          <HowItWorksSection />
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
