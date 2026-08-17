import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { X, Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openQuoteModal } from "@/components/QuoteModal";

import video1 from "@/assets/depoimentos/depoimento-1.webm.asset.json";
import video2 from "@/assets/depoimentos/depoimento-2.webm.asset.json";
import video3 from "@/assets/depoimentos/depoimento-3.webm.asset.json";
import video4 from "@/assets/depoimentos/depoimento-4.webm.asset.json";
import video9 from "@/assets/depoimentos/depoimento-9.webm.asset.json";
import video10 from "@/assets/depoimentos/depoimento-10.webm.asset.json";
import video11 from "@/assets/depoimentos/depoimento-11.webm.asset.json";
import video12 from "@/assets/depoimentos/depoimento-12.webm.asset.json";
import poster1 from "@/assets/depoimentos/poster-1.webp.asset.json";
import poster2 from "@/assets/depoimentos/poster-2.webp.asset.json";
import poster3 from "@/assets/depoimentos/poster-3.webp.asset.json";
import poster4 from "@/assets/depoimentos/poster-4.webp.asset.json";
import poster9 from "@/assets/depoimentos/poster-9.webp.asset.json";
import poster10 from "@/assets/depoimentos/poster-10.webp.asset.json";
import poster11 from "@/assets/depoimentos/poster-11.webp.asset.json";
import poster12 from "@/assets/depoimentos/poster-12.webp.asset.json";

type Story = {
  name: string;
  role: string;
  video: string;
  poster: string;
};

const stories: Story[] = [
  { name: "Cliente 1", role: "Depoimento em vídeo", video: video1.url, poster: poster1.url },
  { name: "Cliente 2", role: "Depoimento em vídeo", video: video2.url, poster: poster2.url },
  { name: "Cliente 3", role: "Depoimento em vídeo", video: video3.url, poster: poster3.url },
  { name: "Cliente 4", role: "Depoimento em vídeo", video: video4.url, poster: poster4.url },
  { name: "Cliente 5", role: "Depoimento em vídeo", video: video9.url, poster: poster9.url },
  { name: "Cliente 6", role: "Depoimento em vídeo", video: video10.url, poster: poster10.url },
  { name: "Cliente 7", role: "Depoimento em vídeo", video: video11.url, poster: poster11.url },
  { name: "Cliente 8", role: "Depoimento em vídeo", video: video12.url, poster: poster12.url },
];

export function SocialProofSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: "-15% 0px -15% 0px" });
  const headerInView = useInView(ref, { once: true, margin: "-100px" });

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [center, setCenter] = useState(0);

  const total = stories.length;
  const mod = (n: number) => ((n % total) + total) % total;
  const goNextSlide = useCallback(() => setCenter((c) => mod(c + 1)), []);
  const goPrevSlide = useCallback(() => setCenter((c) => mod(c - 1)), []);

  const visible = [mod(center - 1), center, mod(center + 1)];
  const centerVideoRef = useRef<HTMLVideoElement>(null);

  // Play the highlighted video while the section is visible
  useEffect(() => {
    const video = centerVideoRef.current;
    if (!video) return;
    if (isInView && activeIndex === null) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [isInView, activeIndex, center]);







  return (
    <>
      <section id="depoimentos" className="section-shell section-focus-b" ref={ref}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <span className="section-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Prova social
            </span>

            <h2 className="section-title">
              O que dizem <span className="gradient-text">nossos clientes</span>
            </h2>

            <p className="section-lead">
              Depoimentos reais, gravados pelos próprios clientes. Toque em um story para assistir com som.
            </p>
          </motion.div>

          <div className="relative mt-10">
            <div className="flex items-center justify-center gap-3 sm:gap-6">
              {visible.map((storyIndex, slot) => {
                const story = stories[storyIndex];
                const isCenter = slot === 1;
                return (
                  <motion.button
                    key={`${storyIndex}-${slot}`}
                    layout
                    type="button"
                    onClick={() => (isCenter ? setActiveIndex(storyIndex) : slot === 0 ? goPrevSlide() : goNextSlide())}
                    animate={{
                      scale: isCenter ? 1 : 0.82,
                      opacity: isCenter ? 1 : 0.5,
                      filter: isCenter ? "blur(0px)" : "blur(1px)",
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`group relative shrink-0 focus:outline-none ${isCenter ? "z-10 w-[58%] max-w-[300px]" : "w-[26%] max-w-[190px]"}`}
                    aria-label={isCenter ? `Assistir depoimento de ${story.name}` : "Ver outro depoimento"}
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-[26px] p-[3px] transition-shadow duration-300 ${
                        isCenter
                          ? "bg-gradient-to-tr from-primary via-primary-glow to-primary shadow-[0_24px_60px_-28px_hsl(var(--primary)/0.9)]"
                          : "bg-border/60"
                      }`}
                    >
                      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[23px] bg-background">
                        <video
                          key={`${storyIndex}-${slot}-${isCenter}`}
                          ref={isCenter ? centerVideoRef : undefined}
                          src={story.video}
                          poster={story.poster}
                          muted
                          playsInline
                          preload="metadata"
                          loop={!isCenter}
                          onEnded={isCenter ? goNextSlide : undefined}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        {isCenter && (
                          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-primary/30 bg-background/80 px-3 py-1 text-[11px] font-medium text-foreground/90 backdrop-blur-sm">
                            Ver story
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goPrevSlide}
              aria-label="Depoimento anterior"
              className="absolute left-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNextSlide}
              aria-label="Próximo depoimento"
              className="absolute right-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="mt-6 flex items-center justify-center gap-1.5">
              {stories.map((item, dotIndex) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setCenter(dotIndex)}
                  aria-label={`Ir para depoimento ${dotIndex + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    dotIndex === center ? "w-6 bg-primary" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
          </div>


          <div className="mt-12 text-center">
            <Button
              variant="whatsapp"
              size="lg"
              className="button-shine w-full max-w-[320px] whitespace-normal px-5 sm:w-auto sm:max-w-none sm:whitespace-nowrap sm:px-8"
              onClick={() => openQuoteModal()}
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Quero resultados assim</span>
            </Button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeIndex !== null && (
          <StoryPhoneModal
            stories={stories}
            index={activeIndex}
            onIndexChange={setActiveIndex}
            onClose={() => setActiveIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

type StoryPhoneModalProps = {
  stories: Story[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

function StoryPhoneModal({ stories, index, onIndexChange, onClose }: StoryPhoneModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);

  const story = stories[index];

  const goNext = useCallback(() => {
    if (index < stories.length - 1) {
      onIndexChange(index + 1);
    } else {
      onClose();
    }
  }, [index, stories.length, onIndexChange, onClose]);

  const goPrev = useCallback(() => {
    if (index > 0) onIndexChange(index - 1);
  }, [index, onIndexChange]);

  useEffect(() => {
    setProgress(0);
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
  }, [index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, goNext, goPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Depoimento de ${story.name}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar depoimento"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(event) => { event.stopPropagation(); goPrev(); }}
        disabled={index === 0}
        aria-label="Depoimento anterior"
        className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted disabled:opacity-30 sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(event) => { event.stopPropagation(); goNext(); }}
        aria-label="Próximo depoimento"
        className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted sm:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Phone frame */}
      <motion.div
        initial={{ scale: 0.94, y: 24, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 24, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-[340px] rounded-[44px] border border-border/70 bg-foreground/90 p-2.5 shadow-[0_40px_90px_-40px_hsl(var(--primary)/0.6)]"
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[36px] bg-black">
          <span className="absolute left-1/2 top-2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black/90" />

          <div className="absolute left-3 right-3 top-10 z-20 flex gap-1.5">
            {stories.map((item, itemIndex) => (
              <div key={item.name} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-white transition-[width] duration-150 ease-linear"
                  style={{
                    width:
                      itemIndex < index ? "100%" : itemIndex === index ? `${progress}%` : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          <div className="absolute left-4 right-4 top-[62px] z-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={story.poster}
                alt=""
                className="h-8 w-8 rounded-full border border-white/40 object-cover"
              />
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-white">{story.name}</p>
                <p className="text-[10px] text-white/70">{story.role}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              aria-label={muted ? "Ativar som" : "Desativar som"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          <video
            ref={videoRef}
            key={story.video}
            src={story.video}
            poster={story.poster}
            autoPlay
            playsInline
            muted={muted}
            onTimeUpdate={(event) => {
              const target = event.currentTarget;
              if (target.duration) setProgress((target.currentTime / target.duration) * 100);
            }}
            onEnded={goNext}
            className="h-full w-full object-cover"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
