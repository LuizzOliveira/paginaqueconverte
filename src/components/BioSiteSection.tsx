import { AnimatePresence, motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";
import bioJoDalbosco from "@/assets/biosite-jo-dalbosco.jpg";
import bioAndresaDamaceno from "@/assets/biosite-andresa-damaceno.jpg";

const bioSiteFeatures = [
  "Design exclusivo com as cores e a identidade da sua marca (sem cara de Linktree genérico)",
  "Carregamento ultrarrápido direto no navegador interno do Instagram",
  "Botões estratégicos: WhatsApp, agendamentos, endereços, produtos digitais e site",
  "Estrutura personalizada com foco em transformar visitas do perfil em contatos no WhatsApp",
];

const bioSiteProjects = [
  {
    name: "Dra. Jo Dalbosco",
    niche: "Estética Avançada",
    image: bioJoDalbosco,
  },
  {
    name: "Andresa Damaceno",
    niche: "Psicopedagogia & Neuropsicopedagogia",
    image: bioAndresaDamaceno,
  },
];

export function BioSiteSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isNearView = useInView(ref, { margin: "100px" });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % bioSiteProjects.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + bioSiteProjects.length) % bioSiteProjects.length);
  }, []);

  useEffect(() => {
    if (!isNearView || isPaused) return;
    const timer = window.setInterval(goNext, 4000);
    return () => window.clearInterval(timer);
  }, [isNearView, isPaused, goNext]);

  const currentProject = bioSiteProjects[currentIndex];

  return (
    <section id="bio-site" className="section-shell section-focus-d" ref={ref}>
      <div className="section-container">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
            {/* Texto e benefícios */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-left"
            >
              <span className="section-eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                Para o link da sua bio
              </span>

              <h2 className="section-title text-left">
                Também desenvolvo{" "}
                <span className="gradient-text">Bio Site profissional</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                Quer organizar todos os links importantes da sua empresa no Instagram com uma apresentação de alto padrão? O <strong>Bio Site</strong> substitui agregadores comuns por uma página rápida, personalizada com a sua identidade visual e pensada para converter seguidores em clientes.
              </p>

              <ul className="mt-6 space-y-3">
                {bioSiteFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-foreground/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button variant="whatsapp" size="xl" className="w-full sm:w-auto" asChild>
                  <a href={getWhatsAppLink("Bio Site")} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Quero um Bio Site profissional</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Pode ser contratado individualmente ou junto com o seu site completo.</span>
              </p>
            </motion.div>

            {/* Carrossel dos projetos reais de Bio Site */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mx-auto flex w-full max-w-[320px] flex-col items-center"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={(e) => {
                setIsPaused(true);
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current !== null) {
                  const diff = e.changedTouches[0].clientX - touchStartX.current;
                  if (diff > 40) goPrev();
                  else if (diff < -40) goNext();
                }
                touchStartX.current = null;
                setIsPaused(false);
              }}
            >
              <div className="relative w-full flex items-center justify-center">
                {/* Botão Anterior */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Bio Site anterior"
                  className="absolute -left-3 sm:-left-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/95 text-foreground shadow-md transition-transform hover:scale-105 hover:border-primary/40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Moldura do Smartphone */}
                <div className="w-full max-w-[265px] rounded-[2.4rem] border-4 border-foreground/15 bg-foreground/95 p-2 shadow-2xl">
                  <div className="relative aspect-[9/16.6] w-full overflow-hidden rounded-[1.95rem] bg-background">
                    {/* Ilha dinâmica discreta */}
                    <span className="pointer-events-none absolute left-1/2 top-2 z-10 h-3.5 w-16 -translate-x-1/2 rounded-full bg-black/85" />

                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                      <motion.img
                        key={currentProject.name}
                        src={currentProject.image}
                        alt={`Bio Site desenvolvido para ${currentProject.name}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        custom={direction}
                        initial={{ x: direction > 0 ? "100%" : "-100%", opacity: 0.6 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: direction > 0 ? "-100%" : "100%", opacity: 0.6 }}
                        transition={{ duration: 0.38, ease: "easeInOut" }}
                        className="h-full w-full object-cover object-top select-none"
                      />
                    </AnimatePresence>
                  </div>
                </div>

                {/* Botão Próximo */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo Bio Site"
                  className="absolute -right-3 sm:-right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/95 text-foreground shadow-md transition-transform hover:scale-105 hover:border-primary/40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Legenda do projeto + indicadores do carrossel */}
              <div className="mt-4 text-center">
                <p className="text-sm font-bold text-foreground">{currentProject.name}</p>
                <p className="text-xs text-muted-foreground">{currentProject.niche}</p>

                <div className="mt-2.5 flex items-center justify-center gap-2">
                  {bioSiteProjects.map((project, index) => (
                    <button
                      key={project.name}
                      type="button"
                      aria-label={`Ver Bio Site de ${project.name}`}
                      onClick={() => {
                        setDirection(index > currentIndex ? 1 : -1);
                        setCurrentIndex(index);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-6 bg-primary"
                          : "w-2 bg-primary/25 hover:bg-primary/45"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
