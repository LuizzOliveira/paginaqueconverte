import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer id="footer" className="section-focus-a border-t border-border/70">
      <div className="section-container py-8 pb-24 sm:pb-8">
        <div className="flex flex-col items-center gap-4">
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
