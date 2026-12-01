import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/components/QuoteModal";

import barbaraPreview from "@/assets/preview-barbara-isayas.webp";
import jacintaPreview from "@/assets/preview-jacinta-santana.webp";
import ldaPreview from "@/assets/preview-lda-turismo.webp";
import samantaPreview from "@/assets/preview-samanta.jpg";
import lucianaPreview from "@/assets/preview-luciana.jpg";
import cristalPreview from "@/assets/preview-cristal.jpg";
import praxedesPreview from "@/assets/preview-praxedes.jpg";

const AUTO_SCROLL_SPEED = 54;
const CARD_WIDTH = 324;
const CARD_GAP = 25;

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
    description: "Site profissional para especialista em saúde mental e terapia.",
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
  const isNearView = useInView(ref, { margin: "200px" });
  const isNearViewRef = useRef(false);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const lastFrameTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number>(0);
  const halfWidthRef = useRef(0);

  const loopedProjects = [...projects, ...projects];

  useEffect(() => {
    isNearViewRef.current = isNearView;
  }, [isNearView]);

  // Cache track width (avoid forcing layout every frame)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (previewUrl) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [previewUrl]);

  useEffect(() => {
    const animate = (timestamp: number) => {
      const last = lastFrameTimeRef.current ?? timestamp;
      const delta = Math.min((timestamp - last) / 1000, 0.1);
      lastFrameTimeRef.current = timestamp;

      // Only animate when visible (saves CPU/battery)
      if (isNearViewRef.current && !isPausedRef.current && trackRef.current) {
        const halfWidth = halfWidthRef.current;
        offsetRef.current += AUTO_SCROLL_SPEED * delta;

        if (halfWidth > 0 && offsetRef.current >= halfWidth) {
          offsetRef.current -= halfWidth;
        }

        trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <>
      <section
        id="projetos"
        className="section-shell section-focus-d"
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
              Veja alguns projetos que <span className="gradient-text">já desenvolvi</span>
            </h2>

            <p className="section-lead">
              Sites criados para apresentar negócios com mais profissionalismo, autoridade e clareza.
            </p>
          </motion.div>
        </div>

        <div
          className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          onTouchStart={() => { isPausedRef.current = true; }}
          onTouchEnd={() => { isPausedRef.current = false; }}
          onTouchCancel={() => { isPausedRef.current = false; }}
        >
          <div
            ref={trackRef}
            className="flex gap-5 sm:gap-7 py-4 sm:py-6 w-max will-change-transform"
            style={{ transform: "translate3d(0px, 0, 0)" }}
          >
            {loopedProjects.map((project, index) => (
              <div
                key={index}
                className="premium-card premium-card-hover group relative flex w-[256px] min-w-[256px] max-w-[256px] flex-col overflow-hidden rounded-2xl sm:w-[324px] sm:min-w-[324px] sm:max-w-[324px]"
              >
                <div className="relative mx-4 mt-4 sm:mx-5 sm:mt-5 rounded-2xl overflow-hidden border border-border/80 bg-background shadow-lg">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/60 border-b border-border/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    <div className="ml-2 flex-1 h-4 rounded-md bg-background/70 border border-border/40" />
                  </div>

                  <div className="relative h-[166px] sm:h-[198px] overflow-hidden bg-background">
                    {project.preview ? (
                      <img
                        src={project.preview}
                        alt={`Preview do site ${project.title}`}
                        className="w-full block"
                        loading="lazy"
                        decoding="async"
                        width={720}
                        height={560}
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary-glow/10" />
                    )}

                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold mb-1.5 sm:mb-2 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-5 flex-1 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="h-10 sm:h-11 w-full border-primary/50 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10 hover:text-primary"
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
            className="mt-8 sm:mt-12 text-center"
          >
            <Button
              variant="whatsapp"
              size="xl"
              className="button-shine w-full sm:w-auto"
              asChild
            >
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-5 h-5" />
                <span>Quero um projeto como esses</span>
              </a>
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-background"
          >
            <div className="flex items-center justify-between border-b border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur-md">
              <span className="truncate text-xs font-medium text-muted-foreground max-w-[50%]">
                Visualização do projeto
              </span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild className="h-8 text-xs">
                  <a href={previewUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3.5 h-3.5 mr-1" />
                    Abrir site
                  </a>
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Fechar preview"
                  className="h-8 w-8"
                  onClick={() => setPreviewUrl(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <iframe
              src={previewUrl}
              className="w-full flex-1 border-0"
              title="Preview do Site"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
