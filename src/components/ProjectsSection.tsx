import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { openQuoteModal } from "@/components/QuoteModal";

import lucianamotaPreview from "@/assets/preview-lucianamota.webp";
import adrielleGalvaoPreview from "@/assets/preview-adrielle-galvao.webp";
import jacintaPreview from "@/assets/preview-jacinta-santana.webp";
import julianeMaphuzPreview from "@/assets/preview-juliane-maphuz.webp";
import brunaMelgarPreview from "@/assets/preview-bruna-melgar.webp";
import deniseFernandesPreview from "@/assets/preview-denise-fernandes.webp";
import kellyBernardoPreview from "@/assets/preview-kelly-bernardo.webp";
import lucianamotaPsiPreview from "@/assets/preview-lucianamota-psi.webp";
import kevilynPreview from "@/assets/preview-kevilyn.webp";
import samantaSouzaPreview from "@/assets/preview-samanta-souza.webp";
import thallyMakeupPreview from "@/assets/preview-thally-makeup.webp";
import cristalLimpezaPreview from "@/assets/preview-cristal-limpeza.webp";
import barbaraPreview from "@/assets/preview-barbara-isayas.webp";
import ldaPreview from "@/assets/preview-lda-turismo.webp";

const AUTO_SCROLL_SPEED = 60;
const CARD_WIDTH = 360;
const CARD_GAP = 28;

const projects = [
  // Psicologia
  {
    title: "Luciana Mota",
    description: "Site para psicóloga infantil especialista em ABA e Desenvolvimento Infantil.",
    tags: ["Psicologia"],
    link: "https://www.lucianamota.com.br/",
    preview: lucianamotaPreview,
  },
  {
    title: "Adrielle Galvão",
    description: "Página profissional para psicóloga clínica.",
    tags: ["Psicologia"],
    link: "https://psi-adrielle-galvao.vercel.app/",
    preview: adrielleGalvaoPreview,
  },
  {
    title: "Jacinta Santana",
    description: "Página de venda profissional para especialista em saúde mental e terapia.",
    tags: ["Psicologia"],
    link: "https://jacinta-santana-psi.vercel.app/",
    preview: jacintaPreview,
  },
  {
    title: "Juliane Maphuz",
    description: "Site profissional para psicóloga clínica.",
    tags: ["Psicologia"],
    link: "https://psi-juliane-maphuz.vercel.app/",
    preview: julianeMaphuzPreview,
  },
  {
    title: "Bruna Melgar",
    description: "Site profissional para psicóloga.",
    tags: ["Psicologia"],
    link: "https://psi-bruna-melgar.vercel.app/",
    preview: brunaMelgarPreview,
  },
  {
    title: "Denise Fernandes",
    description: "Página profissional para psicóloga.",
    tags: ["Psicologia"],
    link: "https://psi-denise-fernandes.vercel.app/",
    preview: deniseFernandesPreview,
  },
  {
    title: "Kelly Bernardo",
    description: "Site para psicóloga clínica.",
    tags: ["Psicologia"],
    link: "https://www.kellybernardopsi.com.br/",
    preview: kellyBernardoPreview,
  },
  {
    title: "Luciana Mota Psi",
    description: "Landing page para psicóloga especialista em ABA.",
    tags: ["Psicologia"],
    link: "https://lucianamota-psi.vercel.app/",
    preview: lucianamotaPsiPreview,
  },
  // Nutrição
  {
    title: "Kevilyn Nutrição",
    description: "Site profissional para nutricionista.",
    tags: ["Nutrição"],
    link: "https://nutri-kevilyn.vercel.app/",
    preview: kevilynPreview,
  },
  {
    title: "Samanta Souza",
    description: "Página profissional para nutricionista.",
    tags: ["Nutrição"],
    link: "https://nutri-samanta-souza.vercel.app/",
    preview: samantaSouzaPreview,
  },
  // Beleza / Maquiagem
  {
    title: "Thally Makeup",
    description: "Loja e site para especialista em maquiagem e beleza.",
    tags: ["Beleza", "Maquiagem"],
    link: "https://thally-makeup.vercel.app/",
    preview: thallyMakeupPreview,
  },
  // Serviços / Limpeza
  {
    title: "Cristal Soluções em Limpeza",
    description: "Site institucional para empresa de serviços de limpeza.",
    tags: ["Serviços", "Limpeza"],
    link: "https://www.cristalsolucoesemlimpeza.com.br/",
    preview: cristalLimpezaPreview,
  },
  // Saúde / Profissional
  {
    title: "Dra. Bárbara Isayas",
    description: "Site para especialista em cuidados estéticos e saúde.",
    tags: ["Saúde", "Profissional"],
    link: "https://dra-barbara-isayas.vercel.app/",
    preview: barbaraPreview,
  },
  // Turismo
  {
    title: "LDA Turismo",
    description: "Site profissional para empresa de turismo e viagens.",
    tags: ["Turismo"],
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
              Projetos no ar, organizados por nicho e construídos para profissionais que tratam sua presença digital com seriedade.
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
