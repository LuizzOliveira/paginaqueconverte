import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleDollarSign,
  Instagram,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import logo from "@/assets/logo.png";

const chapters = [
  ["A vitrine", "Perfil pronto para converter com nome pesquisável, bio clara, link e destaques."],
  ["Imagem e identidade", "Como aparecer e criar reconhecimento sem depender de um designer."],
  ["Conteúdo estratégico", "Os quatro pilares de conteúdo e a proporção entre eles."],
  ["Formatos que alcançam", "Reels, carrosséis e posts de reflexão com roteiro em quatro passos."],
  ["Stories que conversam", "Uma rotina simples de cinco a dez minutos por dia."],
  ["Ética profissional", "O que evitar e o que publicar de forma responsável."],
  ["Banco de ideias", "40 ideias para psicologia, nutrição, estética e outras áreas."],
  ["Plano de 30 dias", "Metas semanais e como organizar a produção em lote."],
  ["Convites e métricas", "Chamadas claras, primeira mensagem e acompanhamento semanal."],
  ["Checklist final", "Os erros mais comuns e os pontos a revisar antes de publicar."],
];

const included = [
  "Fórmula de bio com exemplos por área",
  "Roteiros de Reels e ganchos prontos",
  "40 ideias de posts por área",
  "Semana-base e metas para 30 dias",
  "Legendas com convite e primeira mensagem",
  "Métricas semanais e próximos passos",
  "Quadro de ética profissional",
  "Checklist antes de publicar",
];

const faqs = [
  ["Para quais áreas o guia serve?", "Tem exemplos de psicologia, nutrição e estética, além de princípios aplicáveis a fisioterapia, odontologia e outras áreas que atendem pessoas."],
  ["Preciso investir em anúncios?", "Não. O guia começa pelo conteúdo orgânico. Quando quiser acelerar, o último capítulo mostra como conectar Google, site e anúncios."],
  ["Em quanto tempo vejo resultado?", "Depende da área, da frequência e do ponto de partida. O plano organiza as quatro primeiras semanas para você executar e medir o que funciona, sem prometer números garantidos."],
  ["O guia respeita as regras do meu conselho?", "Há um capítulo dedicado ao tema, com práticas responsáveis e pontos de atenção. Sempre confira as regras atuais da sua profissão."],
  ["Como recebo o material?", "O PDF é enviado por e-mail após a confirmação do pagamento. Com Pix, a entrega costuma ser quase imediata."],
];

export default function Instagram30Dias() {
  const whatsappLink = "https://wa.me/5567999344020?text=Ol%C3%A1%2C%20Luiz!%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20guia%20de%20Instagram.";
  const checkoutLink = "https://pay.kiwify.com.br/aqrexlN";
  const [showStickyPurchase, setShowStickyPurchase] = useState(() => Boolean(window.localStorage.getItem("cookieConsent")));

  useEffect(() => {
    const syncStickyPurchase = () => {
      setShowStickyPurchase(Boolean(window.localStorage.getItem("cookieConsent")));
    };
    window.addEventListener("cookieConsentChange", syncStickyPurchase);
    return () => window.removeEventListener("cookieConsentChange", syncStickyPurchase);
  }, []);

  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#fbfaff] text-[#1b1530] pb-20 sm:pb-0">
      <Helmet>
        <title>Instagram 30 Dias | Guia para profissionais</title>
        <meta name="description" content="Plano de 30 dias para profissionais da saúde, bem-estar e serviços organizarem o Instagram, gerar confiança e abrir conversas." />
        <meta property="og:title" content="Instagram 30 Dias | Luiz Oliveira" />
        <meta property="og:description" content="Um guia prático para transformar seu Instagram em uma presença profissional que gera confiança e conversas." />
        <meta property="og:image" content="https://paginaqueconverte.com/android-chrome-512x512.png" />
      </Helmet>

      <header className="relative isolate overflow-hidden bg-[#1e0a4a] px-5 py-6 text-white sm:px-8 sm:py-7 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(155,61,247,.28),transparent_30%),radial-gradient(circle_at_12%_90%,rgba(91,31,209,.32),transparent_28%)]" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center gap-3 sm:mb-10">
            <img src={logo} alt="Logo Luiz Oliveira" className="h-11 w-11 rounded-xl bg-white p-1.5 object-contain" />
            <span className="max-w-[220px] text-sm font-semibold leading-tight text-[#ddd3f5] sm:max-w-none">
              Luiz Oliveira • Posicionamento na Internet
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_.88fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#eee8ff]">
                <CalendarDays className="h-4 w-4" /> Plano prático de 30 dias
              </span>
              <h1 className="mt-4 max-w-2xl text-[2.15rem] font-extrabold leading-[1.02] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
                Faça seu Instagram gerar confiança e agendamentos
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#ddd3f5] sm:mt-5 sm:text-xl">
                Um guia prático para psicólogos, nutricionistas, esteticistas e outros profissionais atraírem seguidores qualificados e levarem pessoas à conversa.
              </p>

              <a
                href={checkoutLink}
                target="_blank"
                rel="noopener noreferrer"
                data-track="instagram30_hero_comprar"
                className="mt-7 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-[#e8590c] px-6 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(232,89,12,.28)] transition hover:-translate-y-0.5 hover:bg-[#cf4e08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffb98a] sm:w-auto"
              >
                Quero o guia <ArrowRight className="h-5 w-5" />
              </a>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#ddd3f5]">
                {['PDF com acesso imediato', 'Pagamento único', '7 dias de garantia'].map((item) => (
                  <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-[#7fe0b0]" />{item}</li>
                ))}
              </ul>
            </div>

            <div className="mx-auto hidden w-full max-w-[330px] -rotate-[2deg] rounded-[24px] border-l-[9px] border-[#e8590c] bg-[#2b0c6e] p-6 shadow-[0_28px_70px_rgba(0,0,0,.38)] sm:block sm:p-8" aria-label="Capa do guia Instagram que gera confiança e agendamentos">
              <img src={logo} alt="" className="h-12 w-12 rounded-xl bg-white p-2 object-contain" />
              <p className="mt-16 text-[11px] font-bold uppercase text-[#ffb98a]">Plano de 30 dias</p>
              <h2 className="mt-2 text-[1.75rem] font-extrabold leading-[1.05] text-white sm:text-[2rem]">Instagram que gera confiança e agendamentos</h2>
              <p className="mt-5 text-sm leading-relaxed text-[#ddd3f5]">Posicionamento, autoridade e conteúdo estratégico para profissionais da saúde e bem-estar.</p>
            </div>
          </div>
        </div>
      </header>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <span className="text-sm font-bold text-[#5b1fd1]">O problema real</span>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Você posta, mas as pessoas não agendam?</h2>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-[#5a5272]">
              Postar sem direção pode gerar curtidas sem conversa. O que falta geralmente não é mais conteúdo, e sim clareza sobre quem você atende, como ajudar e qual é o próximo passo.
            </p>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              ["O perfil não explica", "Quem chega não entende em poucos segundos e continua procurando."],
              ["O conteúdo é aleatório", "Cada publicação tenta uma coisa diferente e não constrói autoridade."],
              ["Falta um próximo passo", "As pessoas não sabem como conversar ou agendar com você."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#ddd4f2] bg-[#f1ecfb] p-5">
                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5a5272]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f1ecfb] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Este guia é para você?</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-extrabold">É para você, se...</h3>
              <ul className="space-y-3">
                {["Atende em consultório, clínica, estúdio ou online", "Quer ser encontrado e escolhido por quem precisa do seu serviço", "Tem pouco tempo e precisa de uma rotina simples", "Quer crescer respeitando as regras da sua profissão"].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-[#ddd4f2] pb-3 text-[15px]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1e7b4f]" />{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-xl font-extrabold">Não é para você, se...</h3>
              <ul className="space-y-3">
                {["Busca seguidores rápidos sem relação com seu atendimento", "Espera resultado garantido sem executar o plano", "Quer fórmulas que ignorem a ética profissional"].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-[#ddd4f2] pb-3 text-[15px]"><X className="mt-0.5 h-5 w-5 shrink-0 text-[#b3261e]" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Conteúdo aplicado em sequência</h2>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-[#5a5272]">Do perfil ao agendamento, em uma sequência que você aplica já na primeira semana.</p>
          <div className="mt-8 border-t border-[#ddd4f2]">
            {chapters.map(([title, text], index) => (
              <article key={title} className="grid grid-cols-[44px_1fr] gap-3 border-b border-[#ddd4f2] py-4">
                <span className="text-2xl font-extrabold text-[#5b1fd1]">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-1 text-[15px] leading-relaxed text-[#5a5272]">{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1e0a4a] px-5 py-14 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">O que vem dentro do guia</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-[15px] text-[#eee8ff]"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7fe0b0]" />{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="comprar" className="scroll-mt-4 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold text-[#5b1fd1]">Oferta atual</span>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Comece seu plano de 30 dias hoje</h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.05rem] leading-relaxed text-[#5a5272]">Receba o guia por e-mail após a confirmação e aplique o primeiro passo ainda hoje.</p>

          <div className="mx-auto mt-8 max-w-md rounded-[20px] border-2 border-[#5b1fd1] bg-[#f1ecfb] p-6 shadow-[0_24px_60px_-30px_rgba(91,31,209,.45)] sm:p-8">
            <p className="text-sm font-semibold text-[#5a5272]">
              De <span className="line-through decoration-2">R$ 97</span>
            </p>
            <div className="mt-1 text-[15px] font-bold text-[#5a5272]">por</div>
            <div className="mt-1 text-6xl font-extrabold leading-none text-[#5b1fd1]">R$ 9,90</div>
            <p className="mt-3 text-sm text-[#5a5272]">Pagamento único, sem mensalidade</p>
            <ul className="mt-6 space-y-3 text-left text-[15px]">
              {["Guia em PDF com 14 páginas", "Acesso imediato após confirmação", "Pix, cartão ou boleto", "7 dias de garantia"].map((item) => (
                <li key={item} className="flex items-center gap-3"><Check className="h-5 w-5 text-[#1e7b4f]" />{item}</li>
              ))}
            </ul>

            <a
              href={checkoutLink}
              target="_blank"
              rel="noopener noreferrer"
              data-buy
              data-track="instagram30_oferta_comprar"
              className="mt-7 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-[#e8590c] px-6 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#cf4e08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffb98a]"
            >
              Quero o guia agora <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-6 flex items-start gap-4 rounded-2xl bg-[#f1ecfb] p-5 text-left">
            <ShieldCheck className="h-10 w-10 shrink-0 text-[#5b1fd1]" />
            <p className="text-[15px] leading-relaxed text-[#5a5272]"><strong className="text-[#1b1530]">Leia sem risco.</strong> Se em até 7 dias você concluir que o guia não é para você, peça o reembolso do valor pago.</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="mx-auto grid max-w-5xl gap-6 rounded-[20px] border border-[#ddd4f2] bg-white p-6 md:grid-cols-[96px_1fr] md:p-8">
          <img src={logo} alt="Logo Luiz Oliveira" className="h-20 w-20 rounded-2xl border border-[#ddd4f2] p-3 object-contain" />
          <div>
            <h2 className="text-2xl font-extrabold">Quem escreveu</h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#5a5272]">Sou Luiz Oliveira, estrategista de posicionamento na internet. Ajudo profissionais da saúde, do bem-estar e empresas a serem encontrados e escolhidos por meio do Google, de sites, do Instagram e do tráfego pago.</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Perguntas frequentes</h2>
          <div className="mt-6 border-t border-[#ddd4f2]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b border-[#ddd4f2] py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold">
                  {question}<span className="text-2xl text-[#5b1fd1]">+</span>
                </summary>
                <p className="mt-3 pr-8 text-[15px] leading-relaxed text-[#5a5272]">{answer}</p>
              </details>
            ))}
          </div>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" data-track="instagram30_faq_whatsapp" className="mt-6 inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[#5b1fd1]">
            <MessageCircle className="h-5 w-5" /> Tenho outra dúvida pelo WhatsApp
          </a>
        </div>
      </section>

      <section className="bg-[#1e0a4a] px-5 py-14 text-center text-white sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <Instagram className="mx-auto h-9 w-9 text-[#bda3ff]" />
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Seu perfil pode trabalhar por você</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#ddd3f5]">Organize a vitrine, publique com intenção e convide sem pressão.</p>
          <a href={checkoutLink} target="_blank" rel="noopener noreferrer" data-track="instagram30_final_comprar" className="mx-auto mt-7 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-[#e8590c] px-6 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#cf4e08] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffb98a] sm:w-auto">
            Quero o guia <CircleDollarSign className="h-5 w-5" />
          </a>
        </div>
      </section>

      <footer className="px-5 py-8 text-center text-sm text-[#5a5272]">
        <p>Resultados variam conforme área, frequência e execução. Conteúdo educativo, não substitui orientação do seu conselho profissional.</p>
        <p className="mt-3">© 2026 Luiz Oliveira • Posicionamento na Internet</p>
      </footer>

      {showStickyPurchase && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#1e0a4a]/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md sm:hidden">
        <a href={checkoutLink} target="_blank" rel="noopener noreferrer" data-track="instagram30_sticky_comprar" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#e8590c] px-5 text-base font-bold text-white">
          Quero o guia <ArrowRight className="h-5 w-5" />
        </a>
        </div>
      )}
    </main>
  );
}
