import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, ExternalLink, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";
import profilePhoto from "@/assets/perfil.jpg";

const trustHighlights = [
  "Projetos reais entregues e publicados",
  "Bastidores do desenvolvimento no dia a dia",
  "Feedbacks espontâneos de clientes atendidos",
  "Contato direto com quem realmente cria o seu site",
];

export function InstagramTrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="instagram" className="section-shell section-focus-b" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl"
        >
          <div className="premium-card rounded-3xl p-6 sm:p-10">
            <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
              {/* Card visual do perfil do Instagram */}
              <div className="rounded-2xl border border-border bg-background p-5 sm:p-6 text-center shadow-sm">
                {/* Avatar com anel estilo Instagram Stories (clicável) */}
                <a
                  href="https://www.instagram.com/luizoliveira_sites/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil @luizoliveira_sites no Instagram"
                  className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[3px] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-white p-[2px]">
                    <img
                      src={profilePhoto}
                      alt="Luiz Oliveira - @luizoliveira_sites"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/luizoliveira_sites/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base sm:text-lg font-extrabold text-foreground transition-colors hover:text-primary"
                >
                  <span>@luizoliveira_sites</span>
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                </a>

                <p className="mt-1 text-xs sm:text-sm font-medium text-muted-foreground">
                  Luiz Oliveira • Criação de Sites Profissionais
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border/70 py-3 text-center">
                  <div>
                    <p className="text-sm sm:text-base font-extrabold text-foreground">+20</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Projetos</p>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-extrabold text-foreground">100%</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Reais</p>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-extrabold text-foreground">Direto</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-semibold">Comigo</p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="lg"
                  className="mt-4 w-full border-primary/35 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a
                    href="https://www.instagram.com/luizoliveira_sites/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="h-4 w-4 text-primary" />
                    <span>Ver perfil no Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-65" />
                  </a>
                </Button>
              </div>

              {/* Copy de transparência + retenção de conversão */}
              <div className="text-left">
                <span className="section-eyebrow">
                  Transparência & Confiança
                </span>

                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-foreground">
                  Quer conferir quem está por trás do{" "}
                  <span className="gradient-text">seu novo site?</span>
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                  Como ofereço pagamento combinado em até <strong>10x sem entrada e sem cartão</strong>, a confiança mútua é a base de tudo. Você pode conferir meu perfil oficial no Instagram para ver entregas recentes, bastidores e clientes reais antes de me chamar.
                </p>

                <ul className="mt-4 space-y-2">
                  {trustHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-foreground/85"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Button variant="whatsapp" size="lg" className="w-full sm:w-auto" asChild>
                    <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5" />
                      <span>Já senti confiança, quero meu site</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
