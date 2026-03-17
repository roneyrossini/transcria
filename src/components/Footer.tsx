import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/40 py-8 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-display font-bold text-foreground">
          <Zap className="w-4 h-4" strokeWidth={1.5} />
          Transcria
        </div>
        <p>© {new Date().getFullYear()} Transcria. Todos os direitos reservados.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
          <a href="#" className="hover:text-foreground transition-colors">Termos</a>
        </div>
      </div>
    </footer>
  );
}
