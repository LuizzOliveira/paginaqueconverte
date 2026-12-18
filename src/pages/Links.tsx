import { Helmet } from "react-helmet-async";
import { ChevronRight, LayoutGrid, ShoppingBag, Star, Video } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";
import logo from "@/assets/logo.png";

const links = [
  {
    label: "Solicitar Vídeo",
    href: getWhatsAppLink(undefined, "Olá, quais os valores dos vídeos com IA?"),
    icon: Video,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "whatsapp_solicitar_video",
  },
  {
    label: "Landing Page",
    description: "Orçamento sem compromisso",
    href: getWhatsAppLink(undefined, "Olá, Luiz! Gostaria de solicitar um orçamento para criação de uma Landing Page profissional. Pode me explicar como funciona?"),
    icon: WhatsAppIcon,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "whatsapp_solicitar_analise",
  },
  {
    label: "Guia Instagram 30 Dias",
    href: "/instagram-30-dias",
    icon: ShoppingBag,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "instagram_30_dias",
  },
  {
    label: "Solicitar análise",
    href: "https://wa.me/5567999344020?text=Ol%C3%A1%2C%20Luiz!%20Gostaria%20de%20solicitar%20uma%20an%C3%A1lise%20sem%20compromisso.%20Pode%20me%20explicar%20como%20funciona%3F",
    icon: WhatsAppIcon,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "whatsapp_solicitar_orcamento_site",
  },
  {
    label: "Projetos e portfólio",
    href: "https://paginaqueconverte.com/#projetos",
    icon: LayoutGrid,
    className: "bg-white/80 text-foreground backdrop-blur-md",
  },
  {
    label: "Deixe sua avaliação",
    href: "https://g.page/r/CWFAL1_2byBOEBM/review",
    icon: Star,
    className: "bg-white/80 text-foreground backdrop-blur-md",
  },
];

export default function Links() {
  return (
    <main className="hero-gradient relative flex min-h-[100dvh] flex-col items-center overflow-x-hidden px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-6">
      <Helmet>
        <title>Luiz Oliveira | Posicionamento na Internet</title>
        <meta
          name="description"
          content="Presença profissional na internet para atrair clientes e gerar vendas. Posicionamento estratégico em Google, Instagram e anúncios para saúde, bem-estar e empresas."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="relative w-full max-w-[420px] text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center sm:mb-4 sm:h-20 sm:w-20">
          <img
            src={logo}
            alt="Logo Luiz Oliveira - Posicionamento na Internet"
            className="h-full w-full object-contain"
          />
        </div>

        <h1 className="text-base font-extrabold tracking-tight text-foreground sm:text-xl">
          Luiz Oliveira
        </h1>
        <p className="mx-auto mt-1 max-w-[320px] text-[11px] leading-snug text-muted-foreground sm:mt-1.5 sm:max-w-sm sm:text-sm sm:leading-relaxed">
          Estratégias digitais integradas para transformar visitas em contatos no seu WhatsApp.
        </p>
        <div aria-hidden="true" className="mx-auto mt-2.5 h-1 w-12 rounded-full bg-primary sm:mt-3 sm:w-14" />

        <nav aria-label="Links principais" className="mt-4 flex flex-col gap-2 sm:mt-5 sm:gap-2.5">
          {links.map(({ label, description, href, icon: Icon, className, track }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("/") ? undefined : "_blank"}
              rel={href.startsWith("/") ? undefined : "noopener noreferrer"}
              data-track={track}
              className={`group flex min-h-[52px] touch-manipulation items-center gap-2.5 rounded-2xl border border-white/70 px-3.5 py-2 text-left shadow-[0_12px_30px_-20px_hsl(var(--ink)/0.30)] ring-1 ring-primary/5 backdrop-blur-md transition duration-200 active:scale-[0.985] active:bg-white/95 sm:min-h-[60px] sm:gap-3 sm:rounded-[18px] sm:px-4 sm:hover:-translate-y-0.5 sm:hover:border-white/90 sm:hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center sm:h-10 sm:w-10">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="h-6 w-px shrink-0 bg-current opacity-20 sm:h-8" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold tracking-tight sm:text-base">
                  {label}
                </span>
                {description && (
                  <span className="mt-0.5 block truncate text-[11px] leading-tight opacity-85 sm:text-xs">
                    {description}
                  </span>
                )}
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 transition sm:h-6 sm:w-6 sm:group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <footer className="mt-auto w-full max-w-[420px] pt-4 text-center text-[11px] text-muted-foreground sm:pt-6 sm:text-xs">
        © {new Date().getFullYear()} Luiz Oliveira | Posicionamento na Internet
      </footer>
    </main>
  );
}
