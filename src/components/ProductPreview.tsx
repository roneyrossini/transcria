import { FileText, Clock, Download } from "lucide-react";

export function ProductPreview() {
  return (
    <div className="relative w-full max-w-sm">
      {/* Main preview card */}
      <div className="rounded-2xl border border-border bg-card/90 backdrop-blur-sm shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Transcrição
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium">
            Concluído
          </span>
        </div>

        {/* Mock transcript lines */}
        <div className="space-y-2">
          {[
            { time: "00:00", text: "Olá pessoal, hoje vou mostrar..." },
            { time: "00:05", text: "uma técnica incrível que vai..." },
            { time: "00:10", text: "mudar completamente a forma como..." },
            { time: "00:15", text: "você cria conteúdo para o Instagram." },
          ].map((line) => (
            <div key={line.time} className="flex gap-3 text-sm">
              <span className="text-muted-foreground font-mono shrink-0">{line.time}</span>
              <span className="text-foreground">{line.text}</span>
            </div>
          ))}
          <div className="flex gap-3 text-sm opacity-30">
            <span className="text-muted-foreground font-mono shrink-0">00:20</span>
            <div className="h-3 w-48 rounded bg-muted mt-1" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <Clock className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium">0:42</div>
            <div className="text-xs text-muted-foreground">Duração</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <FileText className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium">127</div>
            <div className="text-xs text-muted-foreground">Palavras</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <Download className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium">TXT/SRT</div>
            <div className="text-xs text-muted-foreground">Formatos</div>
          </div>
        </div>

        {/* Download buttons */}
        <div className="flex gap-2">
          <button className="flex-1 py-2 rounded-lg border border-border text-xs font-medium hover:bg-secondary transition-colors">
            Baixar TXT
          </button>
          <button className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity">
            Baixar SRT
          </button>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg">
        IA Ativada ✦
      </div>
    </div>
  );
}
