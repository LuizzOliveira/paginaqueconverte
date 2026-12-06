import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import logo from "@/assets/logo.png";

const KIWIFY_AREA_URL = "";

export default function ObrigadoInstagram() {
  const supportLink =
    "https://wa.me/5567999344020?text=" +
    encodeURIComponent(
      "Olá, Luiz! Comprei o guia de Instagram e não recebi o acesso. Meu e-mail da compra é:",
    );
  const whatsappLink =
    "https://wa.me/5567999344020?text=" +
    encodeURIComponent(
      "Olá, Luiz! Comprei o guia e gostaria de saber como você pode me ajudar.",
    );

  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#fbfaff] text-[#1b1530]">
      <Helmet>
        <title>Compra confirmada | Guia Instagram 30 Dias</title>
        <meta name="description" content="Confirmação de compra do Guia Instagram 30 Dias." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <header className="relative isolate overflow-hidden bg-[#1e0a4a] px-5 py-9 text-white sm:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(155,61,247,.28),transparent_30%),radial-gradient(circle_at_12%_90%,rgba(91,31,209,.32),transparent_28%)]" />
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-7 md:grid-cols-[1fr_260px]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-bold text-white">
                <CheckCircle2 className="h-5 w-5 text-[#95edc3]" /> Compra confirmada
              </div>
              <h1 className="max-w-2xl text-[2.35rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
                Obrigado! Seu guia está a caminho
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#ddd3f5] sm:text-lg">
                Enviamos o acesso para o e-mail que você usou na compra. Em poucos minutos você já pode começar.
              </p>
            </div>

            <div className="mx-auto aspect-[3/4] w-full max-w-[220px] rotate-[-2deg] rounded-xl border-l-[8px] border-[#E8590C] bg-[#2b0c6e] p-5 shadow-2xl">
              <img src={logo} alt="Logo Luiz Oliveira" className="h-12 w-12 rounded-lg bg-white p-2 object-contain" />
              <div className="mt-8 text-2xl font-extrabold leading-tight">Instagram<br />30 Dias</div>
              <p className="mt-3 text-xs leading-relaxed text-[#ddd3f5]">Plano prático para profissionais da saúde, bem-estar e serviços.</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <section className="relative -mt-5 rounded-2xl border border-[#ddd4f2] bg-white p-5 shadow-[0_12px_35px_rgba(30,10,74,.12)] sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1ecfb] text-[#5b1fd1]">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold sm:text-xl">Confira a sua caixa de entrada agora</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5a5272] sm:text-base">
                Procure o e-mail de acesso da Kiwify. Se não encontrar, confira também spam, promoções e lixo eletrônico.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Como acessar o guia</h2>
          <ol className="mt-5 grid gap-3">
            {[
              ["Abra o e-mail de acesso", "Ele chega no endereço que você digitou no checkout."],
              ["Entre na área de membros", "Siga o link do e-mail para criar ou confirmar o seu acesso."],
              ["Baixe o PDF", "Abra a área de conteúdo e salve o arquivo no celular ou computador."],
            ].map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[44px_1fr] gap-3 border-b border-[#ddd4f2] pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5b1fd1] text-base font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <strong className="block text-base">{title}</strong>
                  <span className="text-sm leading-relaxed text-[#5a5272] sm:text-base">{text}</span>
                </div>
              </li>
            ))}
          </ol>

          {KIWIFY_AREA_URL && (
            <a
              href={KIWIFY_AREA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="acessar_area_membros"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5b1fd1] px-5 py-3 font-bold text-white sm:w-auto"
            >
              Acessar área de membros <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </section>

        <section className="pb-10 sm:pb-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Por onde começar</h2>
          <ol className="mt-5 grid gap-3">
            {[
              ["Faça a autoavaliação de 2 minutos", "Veja o que ajustar primeiro no seu perfil."],
              ["Aplique o primeiro capítulo", "Organize nome pesquisável, bio, link e destaques."],
              ["Siga o plano de 30 dias", "Complete uma etapa por semana e acompanhe os resultados."],
            ].map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[44px_1fr] gap-3 border-b border-[#ddd4f2] pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e0a4a] text-base font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <strong className="block text-base">{title}</strong>
                  <span className="text-sm leading-relaxed text-[#5a5272] sm:text-base">{text}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10 rounded-2xl border-l-4 border-[#5b1fd1] bg-[#f1ecfb] p-5 sm:p-6">
          <h2 className="text-xl font-extrabold">O e-mail não chegou?</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#5a5272] sm:text-base">
            <li>Aguarde alguns minutos pela confirmação do pagamento.</li>
            <li>Confira spam, promoções e lixo eletrônico.</li>
            <li>Confira o e-mail usado na compra.</li>
          </ul>
          <a
            href={supportLink}
            target="_blank"
            rel="noopener noreferrer"
            data-track="suporte_compra_whatsapp"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-5 py-3 text-sm font-bold text-white sm:w-auto sm:text-base"
          >
            <MessageCircle className="h-5 w-5" /> Pedir ajuda no WhatsApp
          </a>
        </section>

        <section className="border-t border-[#ddd4f2] py-10 sm:py-12">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f1ecfb] text-[#5b1fd1]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Quer apoio para colocar em prática?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5a5272] sm:text-base">
            Sou Luiz Oliveira, estrategista de posicionamento na internet. Ajudo profissionais da saúde, bem-estar e empresas a serem encontrados e escolhidos com Google, site, Instagram e tráfego pago.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              data-track="falar_luiz_pos_compra"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1f9d55] px-5 py-3 text-sm font-bold text-white sm:text-base"
            >
              Falar com o Luiz <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/luizoliveira_sites/"
              target="_blank"
              rel="noopener noreferrer"
              data-track="instagram_pos_compra"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#5b1fd1] px-5 py-3 text-sm font-bold text-[#5b1fd1] sm:text-base"
            >
              Seguir no Instagram
            </a>
            <a
              href="https://paginaqueconverte.com"
              target="_blank"
              rel="noopener noreferrer"
              data-track="site_pos_compra"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#5b1fd1] px-5 py-3 text-sm font-bold text-[#5b1fd1] sm:text-base"
            >
              Conhecer o site
            </a>
          </div>
        </section>

        <footer className="border-t border-[#ddd4f2] py-7 text-xs leading-relaxed text-[#5a5272] sm:text-sm">
          Os resultados variam conforme a área, a frequência e a execução de cada profissional. Este material tem caráter educativo e não substitui a orientação do seu conselho profissional. O acesso é pessoal e intransferível. © 2026 Luiz Oliveira.
        </footer>
      </div>
    </main>
  );
}
