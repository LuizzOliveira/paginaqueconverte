import { Helmet } from "react-helmet-async";
import { ChevronRight, Globe2, LayoutGrid, MapPin, ShoppingBag, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";
import logo from "@/assets/logo.png";

const links = [
  {
    label: "e-Book Instagram 30 Dias",
    href: "/instagram-30-dias",
    icon: ShoppingBag,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "instagram_30_dias",
  },
  {
    label: "Solicitar Analise do meu Posicionamento",
    description: "Analise sem compromisso",
    href: getWhatsAppLink(undefined, "Olá, Luiz! Gostaria de solicitar uma análise sem compromisso. Pode me explicar como funciona?"),
    icon: WhatsAppIcon,
    className: "bg-white/80 text-foreground backdrop-blur-md",
    track: "whatsapp_solicitar_analise",
  },
  {
    label: "Solicitar Orçamento",
    href: getWhatsAppLink(undefined, "Olá, Luiz! Gostaria de solicitar um orçamento para fortalecer meu posicionamento na internet. Pode me explicar como funciona?"),
    icon: WhatsAppIcon,
    className: "bg-white/80 text-foreground backdrop-blur-md",
  },
  {
    label: "Site",
    href: "https://paginaqueconverte.com",
    icon: Globe2,
    className: "bg-white/80 text-foreground backdrop-blur-md",
  },
  {
    label: "Projetos e portfólio",
    href: "https://paginaqueconverte.com/#projetos",
    icon: LayoutGrid,
    className: "bg-white/80 text-foreground backdrop-blur-md",
  },
  {
    label: "Perfil no Google",
    href: "https://share.google/K7VCioAoXGuE5NE7O",
    icon: MapPin,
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
    <main className="hero-gradient relative flex min-h-dvh flex-col items-center overflow-hidden px-5 pt-6 sm:px-6">
      <Helmet>
        <title>Luiz Oliveira | Posicionamento na Internet</title>
        <meta
          name="description"
          content="Presença profissional na internet para atrair clientes e gerar vendas. Posicionamento estratégico em Google, Instagram e anúncios para saúde, bem-estar e empresas."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="relative w-full max-w-md text-center">
        <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-primary/15 bg-white p-4 shadow-[var(--shadow-card)]">
          <img
            src={logo}
            alt="Logo Luiz Oliveira - Posicionamento na Internet"
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-primary">
          Luiz Oliveira | Posicionamento na Internet
        </p>
        <h1 className="mx-auto max-w-[360px] text-[18px] font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-[22px]">
          Presença profissional na internet para{" "}
          <span className="gradient-text">atrair clientes e gerar vendas.</span>
        </h1>
        <div aria-hidden="true" className="mx-auto mt-3 h-1 w-14 rounded-full bg-primary" />

        <nav aria-label="Links principais" className="mt-5 flex flex-col gap-2.5">
          {links.map(({ label, description, href, icon: Icon, className, track }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("/") ? undefined : "_blank"}
              rel={href.startsWith("/") ? undefined : "noopener noreferrer"}
              data-track={track}
              className={`group flex min-h-[62px] items-center gap-3 rounded-[18px] border border-white/70 px-4 py-2 text-left shadow-[0_12px_30px_-20px_hsl(var(--ink)/0.30)] ring-1 ring-primary/5 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/90 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="h-8 w-px shrink-0 bg-current opacity-20" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold tracking-tight sm:text-base">
                  {label}
                </span>
                {description && (
                  <span className="mt-0.5 block text-xs leading-tight opacity-90">
                    {description}
                  </span>
                )}
              </span>
              <ChevronRight className="h-6 w-6 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="mx-auto mt-6 max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Estratégias digitais integradas para transformar visitas em contatos no seu WhatsApp.
        </p>
      </section>

      <footer className="mt-auto w-full max-w-md pb-4 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Luiz Oliveira | Posicionamento na Internet
      </footer>
    </main>
  );
}
