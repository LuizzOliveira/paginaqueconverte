import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Política de Privacidade | Luiz Oliveira | Criação de Sites</title>
        <meta
          name="description"
          content="Como coletamos, usamos e protegemos suas informações pessoais conforme a LGPD."
        />
        <link rel="canonical" href="https://paginaqueconverte.com/privacidade" />
        <meta property="og:title" content="Política de Privacidade | Luiz Oliveira | Criação de Sites" />
        <meta
          property="og:description"
          content="Política de privacidade e tratamento de dados em conformidade com a LGPD."
        />
        <meta property="og:url" content="https://paginaqueconverte.com/privacidade" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <Header />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao início
          </Link>

          <h1 className="text-3xl sm:text-4xl font-bold mb-8">
            Política de Privacidade
          </h1>

          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
            <p>
              Esta Política de Privacidade descreve como suas informações pessoais são coletadas, usadas e compartilhadas quando você visita nosso site.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">1. Informações que coletamos</h2>
            <p>
              Quando você visita o site, coletamos automaticamente certas informações sobre o seu dispositivo, incluindo informações sobre seu navegador, endereço IP, fuso horário e alguns dos cookies instalados no seu dispositivo. Além disso, conforme você navega pelo site, coletamos informações sobre as páginas ou produtos individuais que você visualiza, quais sites ou termos de pesquisa encaminharam você ao site e informações sobre como você interage com o site.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">2. Como usamos suas informações</h2>
            <p>
              Usamos as informações coletadas para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Comunicar com você sobre nossos serviços</li>
              <li>Melhorar e otimizar nosso site</li>
              <li>Avaliar o sucesso de nossas campanhas de marketing e publicidade</li>
              <li>Responder às suas solicitações de contato via WhatsApp ou e-mail</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8">3. Compartilhamento de informações</h2>
            <p>
              Não vendemos, trocamos ou transferimos suas informações pessoais para terceiros. Isso não inclui terceiros confiáveis que nos auxiliam na operação do site, desde que essas partes concordem em manter essas informações confidenciais.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">4. Cookies</h2>
            <p>
              Utilizamos cookies para melhorar sua experiência de navegação. Você pode optar por desativar os cookies nas configurações do seu navegador, mas isso pode afetar a funcionalidade do site.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">5. Links de terceiros</h2>
            <p>
              Nosso site pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade ou pelo conteúdo desses sites.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">6. Seus direitos (LGPD)</h2>
            <p>
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Acessar seus dados pessoais</li>
              <li>Solicitar a correção de dados incompletos ou desatualizados</li>
              <li>Solicitar a exclusão dos seus dados pessoais</li>
              <li>Revogar o consentimento a qualquer momento</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8">7. Contato</h2>
            <p>
              Para mais informações sobre nossas práticas de privacidade ou se tiver dúvidas, entre em contato conosco pelo e-mail:{" "}
              <a href="mailto:lhso1991@gmail.com" className="text-primary hover:underline">
                lhso1991@gmail.com
              </a>
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">8. Alterações</h2>
            <p>
              Podemos atualizar esta política de privacidade periodicamente para refletir mudanças em nossas práticas. Recomendamos que você revise esta página regularmente.
            </p>

            <p className="text-sm mt-12 pt-6 border-t border-border">
              Última atualização: {new Date().toLocaleDateString("pt-BR")}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
