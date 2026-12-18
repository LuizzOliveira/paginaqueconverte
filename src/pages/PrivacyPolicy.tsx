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

            <h2 className="text-xl font-semibold text-foreground mt-8">1. Controlador e Informações que coletamos</h2>
            <p>
              O controlador dos dados tratados neste site é <strong>Luiz Oliveira</strong> (contato:{" "}
              <a href="mailto:lhso1991@gmail.com" className="text-primary hover:underline">
                lhso1991@gmail.com
              </a>
              ). Coletamos:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Dados fornecidos voluntariamente:</strong> nome, telefone/WhatsApp e a mensagem ou dúvida que você digita no formulário inicial ou no modal de atendimento/feedback.
              </li>
              <li>
                <strong>Dados técnicos de navegação:</strong> informações sobre dispositivo, navegador, páginas visitadas, eventos de conversão (Google Ads) e registro temporário em sessão (<code>sessionStorage</code>) apenas para evitar a exibição repetida de janelas informativas.
              </li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8">2. Finalidade e Base Legal (LGPD)</h2>
            <p>
              Tratamos seus dados pessoais com base no seu consentimento e na execução de procedimentos preliminares relacionados ao atendimento solicitado (Art. 7º, incisos I e V da Lei nº 13.709/2018), para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder às suas solicitações de contato, orientação ou orçamento via WhatsApp ou telefone</li>
              <li>Registrar e analisar sugestões ou dúvidas enviadas caso não tenha encontrado o que procurava</li>
              <li>Melhorar o conteúdo, a experiência de navegação e a efetividade de nossas campanhas</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8">3. Armazenamento e Compartilhamento</h2>
            <p>
              Não vendemos, alugamos ou transferimos seus dados pessoais a terceiros para fins comerciais. As mensagens enviadas pelo formulário de feedback são armazenadas de forma restrita em planilha de controle de atendimento (Google Sheets) e mantidas apenas pelo tempo necessário para cumprir as finalidades descritas ou obrigações legais.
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
