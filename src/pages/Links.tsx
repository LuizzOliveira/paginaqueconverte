import { Helmet } from "react-helmet-async";
import { ChevronRight, Globe2, MapPin, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";
import profilePhoto from "@/assets/perfil.jpg";

const links = [
  {
    label: "Conversar no WhatsApp",
    href: getWhatsAppLink(),
    icon: WhatsAppIcon,
    className: "bg-[hsl(var(--whatsapp))] text-white hover:bg-[hsl(var(--whatsapp-glow))]",
  },
  {
    label: "Perfil no Google",
    href: "https://share.google/K7VCioAoXGuE5NE7O",
    icon: MapPin,
    className: "bg-white text-foreground hover:bg-muted",
  },
  {
    label: "Conheça meu site",
    href: "https://www.paginasqueconvertem.com/",
    icon: Globe2,
    className: "bg-white text-foreground hover:bg-muted",
  },
  {
    label: "Deixe sua avaliação",
    href: "https://g.page/r/CWFAL1_2byBOEBM/review",
    icon: Star,
    className: "bg-white text-foreground hover:bg-muted",
  },
];

export default function Links() {
  return (
    <main className="hero-gradient relative flex min-h-dvh flex-col items-center overflow-hidden px-5 pt-5 sm:px-6">
      <Helmet>
        <title>Qual caminho seu cliente percorre até fechar negócio? | Analista Digital</title>
        <meta
          name="description"
          content="Analiso a estrutura do seu negócio na internet e o caminho que seu cliente percorre até fechar negócio. Fale comigo pelo WhatsApp."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="relative w-full max-w-md text-center">
        <img
          src={profilePhoto}
          alt="Foto de perfil do analista digital"
          className="mx-auto mb-5 h-[110px] w-[110px] rounded-full border-[3px] border-white object-cover shadow-[var(--shadow-card)]"
        />

        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-primary">
          Analista Digital
        </p>
        <h1 className="mx-auto max-w-[360px] text-[26px] font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-[32px]">
          Qual caminho seu cliente percorre até fechar negócio?{" "}
          <span className="text-primary">Não o perca no caminho.</span>
        </h1>
        <div aria-hidden="true" className="mx-auto mt-3 h-1 w-14 rounded-full bg-primary" />
        <nav aria-label="Links principais" className="mt-5 flex flex-col gap-2.5">
          {links.map(({ label, href, icon: Icon, className }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex min-h-[62px] items-center gap-3 rounded-[18px] border border-foreground/5 px-4 py-2 text-left shadow-[0_12px_30px_-22px_hsl(var(--ink)/0.35)] transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="h-8 w-px shrink-0 bg-current opacity-20" />
              <span className="min-w-0 flex-1 text-[16px] font-bold tracking-tight sm:text-lg">
                {label}
              </span>
              <ChevronRight className="h-6 w-6 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
          Analiso a estrutura do seu negócio na internet.
        </p>
      </section>
      <footer className="mt-auto w-full max-w-md pb-4 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Analista Digital
      </footer>
    </main>
  );
}
