import { Mail, Instagram } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Link } from "react-router-dom";
import { getWhatsAppLink } from "@/components/QuoteModal";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-border/70 bg-card/60">
      <div className="section-container py-8 pb-24 sm:pb-8">
        <div className="flex flex-col items-center gap-5 sm:gap-6">
          {/* Contact Icons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 w-full sm:w-auto">
            <a
              href="mailto:lhso1991@gmail.com"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors hover:bg-primary/15"
              aria-label="E-mail"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/luizoliveira_sites/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors hover:bg-primary/15"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <Button
              variant="whatsapp"
              className="button-shine"
              asChild
            >
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Falar no WhatsApp</span>
              </a>
            </Button>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/privacidade" className="hover:text-primary transition-colors">
              Política de Privacidade
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
