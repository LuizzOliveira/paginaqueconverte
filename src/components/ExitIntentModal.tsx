import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { sendLeadToGoogleSheets } from "@/lib/googleSheets";

const EXIT_INTENT_STORAGE_KEY = "pqc_exit_intent_shown";

type ModalStep = "question" | "yes" | "no" | "submitted";

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<ModalStep>("question");
  const [procurava, setProcurava] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (sessionStorage.getItem(EXIT_INTENT_STORAGE_KEY) === "1") {
        hasTriggeredRef.current = true;
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    const mountedAt = Date.now();

    const triggerModal = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      try {
        sessionStorage.setItem(EXIT_INTENT_STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      setOpen(true);
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (Date.now() - mountedAt < 2500) return;
      if (e.clientY <= 0) {
        triggerModal();
      }
    };

    const handleVisibilityChange = () => {
      if (Date.now() - mountedAt < 5000) return;
      if (document.visibilityState === "hidden") {
        triggerModal();
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleYes = () => {
    setStep("yes");
    window.setTimeout(() => {
      setOpen(false);
    }, 1500);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedMessage = procurava.trim();
    if (!trimmedMessage) {
      setError("Por favor, digite o que você estava procurando.");
      return;
    }

    if (!lgpdAccepted) {
      setError("Marque a caixa de concordância com a Política de Privacidade para enviar.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await sendLeadToGoogleSheets({
        nome: nome.trim() || "Não informado",
        email: "",
        whatsapp: telefone.trim() || "Não informado",
        empresa: "",
        mensagem: trimmedMessage,
        servico: "Exit Intent - Não encontrou o que precisava",
      });
      setStep("submitted");
    } catch {
      setError("Não foi possível enviar agora. Tente novamente em instantes.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl border-primary/15 p-6">
        {step === "question" && (
          <>
            <DialogHeader className="text-center sm:text-center">
              <DialogTitle className="text-xl font-bold text-foreground">
                Encontrou o que precisava?
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Antes de sair, me diga rapidamente se a página te ajudou.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-2 grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleYes}
                className="h-12 text-base font-semibold border-primary/20 hover:bg-primary/5 hover:border-primary/40"
              >
                <span aria-hidden="true">👍</span>
                <span>Sim</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setStep("no")}
                className="h-12 text-base font-semibold border-primary/20 hover:bg-primary/5 hover:border-primary/40"
              >
                <span aria-hidden="true">👎</span>
                <span>Não</span>
              </Button>
            </div>
          </>
        )}

        {step === "yes" && (
          <div className="py-4 text-center">
            <p className="text-2xl" aria-hidden="true">
              😊
            </p>
            <DialogTitle className="mt-2 text-lg font-bold text-foreground">
              Que bom! Obrigado pela resposta.
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              Qualquer dúvida, estou à disposição no WhatsApp.
            </DialogDescription>
          </div>
        )}

        {step === "no" && (
          <>
            <DialogHeader className="text-left">
              <DialogTitle className="text-lg font-bold text-foreground">
                O que você estava procurando?
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Digite o que procurava e, se quiser ajuda, deixe seu nome e telefone.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} noValidate className="mt-1 space-y-3">
              <div>
                <label
                  htmlFor="exit-procurava"
                  className="mb-1 block text-xs font-semibold text-foreground/80"
                >
                  O que você procurava? *
                </label>
                <textarea
                  id="exit-procurava"
                  rows={3}
                  value={procurava}
                  onChange={(e) => {
                    setProcurava(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Conte brevemente o que você precisava..."
                  className="w-full resize-none rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="exit-nome"
                    className="mb-1 block text-xs font-semibold text-foreground/80"
                  >
                    Nome (opcional)
                  </label>
                  <input
                    id="exit-nome"
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="exit-telefone"
                    className="mb-1 block text-xs font-semibold text-foreground/80"
                  >
                    Telefone / WhatsApp (opcional)
                  </label>
                  <input
                    id="exit-telefone"
                    type="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="(00) 00000-0000"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={lgpdAccepted}
                  onChange={(e) => {
                    setLgpdAccepted(e.target.checked);
                    if (error) setError("");
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-input text-primary focus:ring-primary"
                />
                <span>
                  Concordo com a{" "}
                  <a
                    href="/privacidade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline hover:text-primary/80"
                  >
                    Política de Privacidade
                  </a>{" "}
                  e autorizo o uso dos dados informados apenas para retorno do atendimento (LGPD).
                </span>
              </label>

              {error && (
                <p className="text-xs font-medium text-destructive">{error}</p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 font-semibold"
              >
                {isSubmitting ? "Enviando..." : "Enviar"}
              </Button>
            </form>
          </>
        )}

        {step === "submitted" && (
          <div className="py-4 text-center">
            <p className="text-2xl" aria-hidden="true">
              🙌
            </p>
            <DialogTitle className="mt-2 text-lg font-bold text-foreground">
              Recebemos sua resposta!
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              Obrigado por nos contar. Se você deixou seu contato, retornaremos em breve.
            </DialogDescription>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="mt-4"
            >
              Fechar
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
