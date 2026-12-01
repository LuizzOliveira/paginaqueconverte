import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { X, Volume2, VolumeX, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppLink } from "@/components/QuoteModal";

import video1 from "@/assets/depoimentos/StoriesIG_luizhso_sites_9VL.mp4";
import video2 from "@/assets/depoimentos/StoriesIG_luizhso_sites_BZC.mp4";
import video3 from "@/assets/depoimentos/StoriesIG_luizhso_sites_IL5.mp4";
import video4 from "@/assets/depoimentos/StoriesIG_luizhso_sites_MJJ.mp4";
import video5 from "@/assets/depoimentos/StoriesIG_luizhso_sites_QGW.mp4";
import video6 from "@/assets/depoimentos/StoriesIG_luizhso_sites_V8S.mp4";
import video7 from "@/assets/depoimentos/StoriesIG_luizhso_sites_VO7.mp4";

type Story = {
  name: string;
  role: string;
  video: string;
  poster?: string;
};

const stories: Story[] = [
  { name: "Cliente 1", role: "Depoimento em vídeo", video: video1 },
  { name: "Cliente 2", role: "Depoimento em vídeo", video: video2 },
  { name: "Cliente 3", role: "Depoimento em vídeo", video: video3 },
  { name: "Cliente 4", role: "Depoimento em vídeo", video: video4 },
  { name: "Cliente 5", role: "Depoimento em vídeo", video: video5 },
  { name: "Cliente 6", role: "Depoimento em vídeo", video: video6 },
  { name: "Cliente 7", role: "Depoimento em vídeo", video: video7 },
];

const AUTO_SCROLL_SPEED = 47;
const CARD_WIDTH = 162;
const CARD_GAP = 18;

export function SocialProofSection() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(ref, { once: true, margin: "-100px" });
  // Load videos only when section approaches viewport
  const shouldLoadVideos = useInView(ref, { once: true, margin: "400px" });
  const isNearView = useInView(ref, { margin: "200px" });
  const isNearViewRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const lastFrameTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number>(0);

  const loopedStories = [...stories, ...stories, ...stories];
  const setWidth = stories.length * (CARD_WIDTH + CARD_GAP);

  useEffect(() => {
    isNearViewRef.current = isNearView;
  }, [isNearView]);

  useEffect(() => {
    const animate = (timestamp: number) => {
      const last = lastFrameTimeRef.current ?? timestamp;
      const delta = Math.min((timestamp - last) / 1000, 0.1);
      lastFrameTimeRef.current = timestamp;

      if (isNearViewRef.current && !isPausedRef.current) {
        offsetRef.current += AUTO_SCROLL_SPEED * delta;
        if (offsetRef.current >= setWidth) {
          offsetRef.current -= setWidth;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [setWidth]);

  return (
    <>
      <section id="depoimentos" className="section-shell section-focus-c" ref={ref}>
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
        </div>

        {/* Infinite ticker */}
        <div
          className="w-full overflow-hidden mt-6 sm:mt-10"
          onTouchStart={() => { isPausedRef.current = true; }}
          onTouchEnd={() => { isPausedRef.current = false; }}
          onTouchCancel={() => { isPausedRef.current = false; }}
        >
          <div
            ref={trackRef}
            className="flex py-4 w-max will-change-transform"
            style={{ transform: "translateX(0px)", gap: CARD_GAP }}
          >
            {loopedStories.map((story, index) => {
              const realIndex = index % stories.length;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Assistir depoimento de ${story.name}`}
                  onClick={() => setActiveIndex(realIndex)}
                  onMouseEnter={() => { isPausedRef.current = true; }}
                  onMouseLeave={() => { isPausedRef.current = false; }}
                  className="group relative shrink-0 focus:outline-none"
                  style={{ width: CARD_WIDTH }}
                >
                  <div className="relative w-full overflow-hidden rounded-[24px] p-[3px] bg-border/50 transition-all duration-300 group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:via-primary-glow group-hover:to-primary group-hover:shadow-[0_20px_50px_-24px_hsl(var(--primary)/0.8)]">
                    <div className="relative overflow-hidden rounded-[21px] bg-black" style={{ aspectRatio: "9/16" }}>
                      {shouldLoadVideos && (
                        <video
                          src={`${story.video}#t=0.1`}
                          poster={story.poster}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      )}
                      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/25 bg-black/65 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                        Ver story
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="section-container">
          <div className="mt-8 sm:mt-12 text-center">
            <Button
              variant="whatsapp"
              size="xl"
              className="button-shine w-full sm:w-auto"
              asChild
            >
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Quero resultados assim</span>
              </a>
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
      className="fixed inset-0 z-[120] flex h-[100dvh] items-center justify-center bg-background/90 p-2 sm:p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Depoimento de ${story.name}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar depoimento"
        className="absolute right-4 top-4 hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition-colors hover:bg-muted"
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
        className="relative aspect-[9/16] h-full max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] w-auto max-w-[min(340px,calc(100vw-1rem))] rounded-[36px] sm:rounded-[44px] border border-border/70 bg-foreground/90 p-2 sm:p-2.5 shadow-[0_40px_90px_-40px_hsl(var(--primary)/0.6)]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-black">
          <span className="absolute left-1/2 top-2 z-20 h-5 w-20 sm:h-6 sm:w-24 -translate-x-1/2 rounded-full bg-black/90" />

          <div className="absolute left-3 right-3 top-9 sm:top-10 z-20 flex gap-1.5">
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

          <div className="absolute left-3.5 right-3.5 top-[52px] sm:top-[62px] z-30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {story.poster ? (
                <img
                  src={story.poster}
                  alt=""
                  className="h-8 w-8 rounded-full border border-white/40 object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/20 text-xs font-semibold text-white backdrop-blur-sm">
                  {index + 1}
                </div>
              )}
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-white">{story.name}</p>
                <p className="text-[10px] text-white/70">{story.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMuted((value) => !value)}
                aria-label={muted ? "Ativar som" : "Desativar som"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar depoimento"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Instagram-style touch navigation zones */}
          <button
            type="button"
            aria-label="Depoimento anterior"
            onClick={goPrev}
            className="absolute inset-y-0 left-0 z-10 w-1/3 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Próximo depoimento"
            onClick={goNext}
            className="absolute inset-y-0 right-0 z-10 w-2/3 focus:outline-none"
          />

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

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
