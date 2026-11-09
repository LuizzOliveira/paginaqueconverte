import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Instagram } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppLink } from "@/components/QuoteModal";

const navLinks = [
  { to: "#projetos", label: "Projetos" },
  { to: "#depoimentos", label: "Depoimentos" },
  { to: "#beneficios", label: "Benefícios" },
  { to: "#como-funciona", label: "Como Funciona" },
  { to: "#planos", label: "Planos" },
  { to: "#faq", label: "FAQ" },
  { to: "#contato", label: "Contato" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
      e.preventDefault();
      closeMobileMenu();
      const target = document.querySelector(to);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
        
        // Atualiza a URL sem causar um pulo na página
        window.history.pushState(null, "", to);
      }
    },
    [closeMobileMenu],
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "border-border/60 bg-background/90 py-3 backdrop-blur-xl"
            : "border-transparent py-3.5 sm:py-4"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo / Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              closeMobileMenu();
            }}
            className="text-base sm:text-lg font-display font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            Páginas que <span className="gradient-text">Convertem</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/50 bg-background/70 px-2 py-1.5 backdrop-blur-xl">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => handleNavClick(e, link.to)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Social */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://www.instagram.com/luizoliveira_sites/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <Button variant="whatsapp" size="sm" asChild>
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-4 h-4" />
                Solicitar orçamento
              </a>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
            className="relative z-[60] rounded-xl border border-border/60 bg-background/80 p-2.5 text-foreground backdrop-blur lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 h-[100dvh] overflow-y-auto bg-background/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex min-h-full flex-col items-center justify-center gap-1.5 px-6 pt-20 pb-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25, delay: 0.03 + i * 0.04 }}
                  className="w-full max-w-xs rounded-2xl px-5 py-2.5 text-center text-base sm:text-lg font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary active:bg-primary/15"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, delay: 0.03 + navLinks.length * 0.04 }}
                className="mt-3 w-full max-w-xs flex flex-col items-center gap-3"
              >
                <a
                  href="https://www.instagram.com/luizoliveira_sites/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl border border-primary/20 bg-primary/5 py-3 text-primary transition-colors hover:bg-primary/10"
                >
                  <Instagram className="w-5 h-5" />
                  <span className="font-medium text-base">Instagram</span>
                </a>
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="w-full"
                  asChild
                >
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Solicitar orçamento
                  </a>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
