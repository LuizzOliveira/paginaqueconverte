import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Termos de Uso | Páginas que Convertem</title>
        <meta
          name="description"
          content="Termos de uso aplicáveis aos serviços prestados e ao acesso ao nosso site."
        />
        <link rel="canonical" href="/termos-de-uso" />
        <meta property="og:title" content="Termos de Uso" />
        <meta
          property="og:description"
          content="Termos e condições gerais de uso do site."
        />
        <meta property="og:url" content="/termos-de-uso" />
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
            Termos de Uso
          </h1>

          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
            <p>
              Estes Termos de Uso regem o acesso e a utilização do site Páginas que Convertem e a prestação dos serviços de criação de páginas web (landing pages, sites institucionais, etc). Ao acessar este site e/ou contratar os nossos serviços, você concorda com estes termos em sua totalidade.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">1. Aceitação dos Termos</h2>
            <p>
              O acesso ao site ou a solicitação de orçamentos e serviços implica na aceitação prévia e expressa das normas contidas neste documento. Caso não concorde com qualquer disposição, solicitamos que não utilize nossos serviços.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">2. Descrição dos Serviços</h2>
            <p>
              Oferecemos serviços de desenvolvimento, design e otimização de sites, focados na melhoria da presença digital e conversão. Os detalhes específicos de cada projeto, incluindo valores, prazos de entrega e escopo das atividades, serão acordados formalmente em proposta comercial encaminhada via WhatsApp ou E-mail.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">3. Direitos de Propriedade Intelectual</h2>
            <p>
              A estrutura do site, o código-fonte, o layout e os conteúdos exibidos (textos, imagens, gráficos, etc.) associados aos nossos próprios canais são de nossa propriedade exclusiva e estão protegidos pelas leis de direitos autorais e propriedade intelectual. O material criado para o cliente (site final) será licenciado ou transferido conforme especificado em proposta, condicionado à quitação financeira integral do serviço.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">4. Responsabilidade do Cliente</h2>
            <p>
              Ao contratar a criação de um site, o cliente é totalmente responsável por:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fornecer as informações (textos institucionais, dados de contato, etc) solicitadas em tempo hábil;</li>
              <li>Garantir que não está infringindo direitos autorais de terceiros ao nos enviar textos ou imagens;</li>
              <li>Revisar e aprovar as etapas do projeto conforme os prazos acordados.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground mt-8">5. Política de Pagamento e Prazos</h2>
            <p>
              Os projetos começam a ser desenvolvidos apenas após a confirmação do pagamento de um adiantamento (normalmente correspondente a 50% do valor total). Os demais prazos e parcelas obedecem ao estipulado em proposta. O não cumprimento dos pagamentos pode ocasionar a suspensão do desenvolvimento ou do funcionamento do site entregue.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">6. Garantias e Limitações</h2>
            <p>
              Embora nossos serviços sejam orientados à conversão e visibilidade, não podemos garantir resultados financeiros (como número exato de vendas ou leads), uma vez que o sucesso de um negócio depende de múltiplos fatores (qualidade do tráfego, oferta, atendimento comercial, etc). A garantia cobre exclusivas correções técnicas (bugs) durante o período estipulado.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">7. Modificações nestes Termos</h2>
            <p>
              Reservamo-nos o direito de alterar estes Termos de Uso a qualquer momento, visando melhorias no site ou para cumprir obrigações legais.
            </p>

            <h2 className="text-xl font-semibold text-foreground mt-8">8. Legislação Aplicável e Foro</h2>
            <p>
              Estes Termos de Uso são regidos pela legislação da República Federativa do Brasil. Quaisquer dúvidas ou litígios decorrentes destes termos ou da contratação dos serviços serão solucionados no foro da comarca de nosso domicílio sede.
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

export default TermsOfUse;
