import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { motion, AnimatePresence } from "framer-motion";
import { openQuoteModal } from "@/components/QuoteModal";

const navLinks = [
  { to: "#servicos", label: "Serviços" },
  { to: "#projetos", label: "Projetos" },
  { to: "#como-funciona", label: "Como Funciona" },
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

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${isScrolled ? "border-border/60 bg-background/85 py-3 backdrop-blur-xl" : "border-transparent py-4"}`}>
      <div className="container mx-auto flex items-center justify-end px-4 text-primary-glow">
        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 rounded-full border border-border/50 bg-background/70 px-5 py-2 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block ml-6">
          <Button variant="whatsapp" size="sm" onClick={() => openQuoteModal()}>
            <WhatsAppIcon className="w-4 h-4" />
            Conversar
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMobileMenuOpen}
          className="rounded-xl border border-border/60 bg-background/80 p-2 text-foreground backdrop-blur lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mx-4 mt-2 overflow-hidden rounded-2xl border border-border/60 bg-background/95 shadow-xl backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-2 p-4 text-foreground">
              {navLinks.map((link) => (
                <a
                  key={link.to}
                  href={link.to}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                variant="whatsapp"
                size="sm"
                className="mt-2"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openQuoteModal();
                }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                Conversar
              </Button>
            </nav>
          </motion.div>
        }
      </AnimatePresence>
    </header>);
}
