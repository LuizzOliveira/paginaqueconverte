import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { openQuoteModal } from "@/components/QuoteModal";

import barbaraPreview from "@/assets/preview-barbara-isayas.webp";
import jacintaPreview from "@/assets/preview-jacinta-santana.webp";
import ldaPreview from "@/assets/preview-lda-turismo.webp";
import samantaPreview from "@/assets/preview-samanta.png";
import lucianaPreview from "@/assets/preview-luciana.png";
import cristalPreview from "@/assets/preview-cristal.png";
import praxedesPreview from "@/assets/preview-praxedes.png";

const AUTO_SCROLL_SPEED = 60;
const CARD_WIDTH = 360;
const CARD_GAP = 28;

const projects = [
  {
    title: "Samanta Nutricionista",
    description: "Site profissional para nutricionista focado em saúde e bem-estar.",
    tags: ["Saúde", "Profissional"],
    link: "https://www.samantanutricionista.com.br/",
    preview: samantaPreview,
  },
  {
    title: "Luciana Mota",
    description: "Site para psicóloga infantil especialista em ABA e intervenção precoce.",
    tags: ["Saúde", "Profissional"],
    link: "https://www.lucianamota.com.br/",
    preview: lucianaPreview,
  },
  {
    title: "Cristal Soluções em Limpeza",
    description: "Site para empresa de serviços de limpeza residencial, empresarial e industrial.",
    tags: ["Limpeza", "Serviços"],
    link: "https://www.cristalsolucoesemlimpeza.com.br/",
    preview: cristalPreview,
  },
  {
    title: "Praxedes Inox",
    description: "Site corporativo para fábrica de equipamentos e serviços em aço inox sob medida.",
    tags: ["Indústria", "Profissional"],
    link: "https://www.praxedesinox.com.br/",
    preview: praxedesPreview,
  },
  {
    title: "Dra. Bárbara Isayas",
    description: "Site para especialista em cuidados estéticos e saúde.",
    tags: ["Saúde", "Profissional"],
    link: "https://dra-barbara-isayas.vercel.app/",
    preview: barbaraPreview,
  },
  {
    title: "Psi. Jacinta Santana",
    description: "Página de venda profissional para especialista em saúde mental e terapia.",
    tags: ["Saúde", "Profissional"],
    link: "https://jacinta-santana-psi.vercel.app/",
    preview: jacintaPreview,
  },
  {
    title: "LDA Turismo",
    description: "Site profissional para empresa de turismo e viagens.",
    tags: ["Turismo", "Profissional"],
    link: "https://ldaturismo.com/",
    preview: ldaPreview,
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const lastFrameTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number>(0);

  const loopedProjects = [...projects, ...projects];
  const setWidth = projects.length * (CARD_WIDTH + CARD_GAP);

  useEffect(() => {
    const animate = (timestamp: number) => {
      const last = lastFrameTimeRef.current ?? timestamp;
      const delta = (timestamp - last) / 1000;
      lastFrameTimeRef.current = timestamp;

      if (!isPausedRef.current) {
        offsetRef.current += AUTO_SCROLL_SPEED * delta;

        if (offsetRef.current >= setWidth) {
          offsetRef.current -= setWidth;
        }
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${offsetRef.current}px)`;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [setWidth]);

  return (
    <>
      <section
        id="projetos"
        className="section-shell section-focus-c"
        ref={ref}
      >
        <div className="section-container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <span className="section-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Portfólio
            </span>

            <h2 className="section-title">
              Sites de <span className="gradient-text">clientes reais</span>
            </h2>

            <p className="section-lead">
              Projetos no ar, construídos para profissionais e empresas que tratam sua presença digital com seriedade.
            </p>
          </motion.div>
        </div>

        <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div
            ref={trackRef}
            className="flex gap-7 py-6 w-max will-change-transform"
            style={{ transform: "translateX(0px)" }}
          >
            {loopedProjects.map((project, index) => (
              <div
                key={index}
                className="premium-card premium-card-hover group relative flex min-w-[320px] max-w-[320px] flex-col overflow-hidden rounded-2xl sm:min-w-[360px] sm:max-w-[360px]"
              >
                <div className="relative mx-5 mt-5 rounded-2xl overflow-hidden border border-border/80 bg-background shadow-lg">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/60 border-b border-border/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    <div className="ml-2 flex-1 h-4 rounded-md bg-background/70 border border-border/40" />
                  </div>

                  <div className="relative h-[220px] overflow-hidden bg-background">
                    {project.preview ? (
                      <img
                        src={project.preview}
                        alt={`Preview do site ${project.title}`}
                        className="w-full block"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary-glow/10" />
                    )}

                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold mb-2 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-5 flex-1 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="h-11 w-full border-primary/50 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10 hover:text-primary"
                    onMouseEnter={() => { isPausedRef.current = true; }}
                    onMouseLeave={() => { isPausedRef.current = false; }}
                    onClick={() => setPreviewUrl(project.link)}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ver projeto
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-container">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Button
              variant="whatsapp"
              size="lg"
              className="button-shine w-full max-w-[320px] whitespace-normal px-5 text-center sm:w-auto sm:max-w-none sm:whitespace-nowrap sm:px-8"
              onClick={() => openQuoteModal()}
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Solicitar orçamento</span>
            </Button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {previewUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-background"
          >
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <Button variant="outline" size="sm" asChild className="bg-background/80 backdrop-blur-sm">
                <a href={previewUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Abrir site
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                aria-label="Fechar preview"
                className="bg-background/80 backdrop-blur-sm"
                onClick={() => setPreviewUrl(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <iframe
              src={previewUrl}
              className="w-full h-full border-0"
              title="Preview da Página"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
