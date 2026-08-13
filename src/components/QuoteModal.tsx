import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { sendLeadToGoogleSheets } from "@/lib/googleSheets";
import { getUtmParams, trackLeadConversion } from "@/lib/tracking";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "5567999344020";
const QUOTE_MODAL_EVENT = "open-quote-modal";

type QuoteModalEventDetail = {
  service?: string;
};

type FormState = {
  name: string;
  email: string;
  whatsapp: string;
  work: string;
  objective: string;
  termsAccepted: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export function openQuoteModal(service?: string) {
  const selectedService = service?.trim();

  window.dispatchEvent(
    new CustomEvent<QuoteModalEventDetail>(QUOTE_MODAL_EVENT, {
      detail: selectedService ? { service: selectedService } : {},
    }),
  );
}

const initialForm: FormState = {
  name: "",
  email: "",
  whatsapp: "",
  work: "",
  objective: "",
  termsAccepted: false,
};

export function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const detail = (event as CustomEvent<QuoteModalEventDetail>).detail;
      setSelectedService(detail?.service?.trim() || undefined);
      setForm(initialForm);
      setErrors({});
      setSubmitStatus(null);
      setOpen(true);
    };

    window.addEventListener(QUOTE_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(QUOTE_MODAL_EVENT, handleOpen);
  }, []);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Informe seu nome.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Informe seu e-mail.";
    }

    if (!form.whatsapp.trim()) {
      nextErrors.whatsapp = "Informe seu WhatsApp.";
    }

    if (!form.work.trim()) {
      nextErrors.work = "Informe com o que você trabalha.";
    }

    if (!form.objective.trim()) {
      nextErrors.objective = "Informe o objetivo do site.";
    }

    if (!form.termsAccepted) {
      nextErrors.termsAccepted = "Você precisa aceitar os termos de uso e a política de privacidade.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const name = form.name.trim();
    const email = form.email.trim();
    const whatsapp = form.whatsapp.trim();
    const work = form.work.trim();
    const objective = form.objective.trim();

    const service = selectedService?.trim();
    const utm = getUtmParams();

    const message = service
      ? `Olá, meu nome é ${name}, trabalho com ${work}, tenho interesse no serviço ${service} e preciso de um site para ${objective}. Gostaria de fazer um orçamento!`
      : `Olá, meu nome é ${name}, trabalho com ${work}, preciso de um site para ${objective}. Gostaria de fazer um orçamento!`;

    try {
      // Executa de forma assíncrona (sem await) para não travar a tela
      sendLeadToGoogleSheets({
        nome: name,
        email,
        whatsapp,
        empresa: work,
        mensagem: objective,
        servico: service || "CTA geral",
        ...utm,
      }).catch(e => console.error("Erro na planilha:", e));

      // Dispara o evento de conversão para Google Ads / GTM
      trackLeadConversion(undefined, {
        servico: service || "CTA geral",
        nome: name,
        email: email,
      });
    } catch (e) {
      console.error("Erro no rastreamento/planilha:", e);
      // Ignora erro para não bloquear o WhatsApp
    }

    setForm(initialForm);
    setErrors({});
    setSubmitStatus("success");

    // Reduzido o tempo de espera para ficar quase instantâneo
    window.setTimeout(() => {
      window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }, 200);
    
    setIsSubmitting(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      setSelectedService(undefined);
      setForm(initialForm);
      setErrors({});
      setIsSubmitting(false);
      setSubmitStatus(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-primary/25 bg-card p-0 shadow-[0_30px_120px_-32px_hsl(var(--primary)/0.8)] [&>button]:hidden">
        <div className="relative bg-gradient-to-b from-card via-card to-secondary/35 p-6 sm:p-8">
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-secondary/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            aria-label="Fechar modal"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="mb-6 pr-10">
            <span className="section-eyebrow mb-4">Conversa inicial</span>
            <DialogTitle className="text-2xl font-black leading-tight text-foreground sm:text-3xl">
              Conte um pouco sobre o seu projeto
            </DialogTitle>
            {selectedService && (
              <div className="mt-4 rounded-2xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">
                Serviço escolhido: {selectedService}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="quote-name">Nome</Label>
              <Input
                id="quote-name"
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                placeholder="Seu nome"
                className="h-12 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-primary/40"
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="quote-email">E-mail</Label>
                <Input
                  id="quote-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="Seu e-mail"
                  className="h-12 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-primary/40"
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="quote-whatsapp">WhatsApp</Label>
                <Input
                  id="quote-whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={(event) => handleChange("whatsapp", event.target.value)}
                  placeholder="Seu WhatsApp"
                  className="h-12 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-primary/40"
                />
                {errors.whatsapp && <p className="text-sm text-destructive">{errors.whatsapp}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quote-work">Trabalho com:</Label>
              <Input
                id="quote-work"
                value={form.work}
                onChange={(event) => handleChange("work", event.target.value)}
                placeholder="Ex: estética, advocacia, loja, saúde, serviços..."
                className="h-12 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-primary/40"
              />
              {errors.work && <p className="text-sm text-destructive">{errors.work}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="quote-objective">Preciso de um site para:</Label>
              <Textarea
                id="quote-objective"
                value={form.objective}
                onChange={(event) => handleChange("objective", event.target.value)}
                placeholder="Ex: vender meus produtos, captar clientes, apresentar meus serviços..."
                className="min-h-28 resize-none rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground/65 focus-visible:ring-primary/40"
              />
              {errors.objective && <p className="text-sm text-destructive">{errors.objective}</p>}
            </div>

            <div className="space-y-3">
              <div className="flex flex-row items-start space-x-3 rounded-md py-1">
                <Checkbox 
                  id="termsAccepted" 
                  checked={form.termsAccepted}
                  onCheckedChange={(checked) => handleChange("termsAccepted", checked === true)}
                  className="mt-1"
                />
                <div className="space-y-1 leading-none">
                  <Label htmlFor="termsAccepted" className="text-sm font-medium leading-normal text-muted-foreground">
                    Eu autorizo o contato e concordo com a{" "}
                    <Link to="/privacidade" onClick={() => handleOpenChange(false)} className="text-primary underline hover:text-primary/80">
                      política de privacidade
                    </Link>{" "}
                    e{" "}
                    <Link to="/termos-de-uso" onClick={() => handleOpenChange(false)} className="text-primary underline hover:text-primary/80">
                      termos de uso
                    </Link>.
                  </Label>
                </div>
              </div>
              {errors.termsAccepted && <p className="text-sm text-destructive">{errors.termsAccepted}</p>}
            </div>

            {submitStatus === "success" && (
              <div className="rounded-2xl border border-whatsapp/25 bg-whatsapp/10 px-4 py-3 text-sm font-medium text-whatsapp">
                Dados enviados com sucesso. Abrindo WhatsApp...
              </div>
            )}

            {submitStatus === "error" && (
              <div className="rounded-2xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                Não foi possível enviar seus dados agora. Tente novamente em alguns instantes.
              </div>
            )}

            <Button
              type="submit"
              variant="whatsapp"
              size="xl"
              className="button-shine w-full"
              disabled={isSubmitting}
            >
              <WhatsAppIcon className="h-5 w-5" />
              {isSubmitting ? "Enviando..." : "Continuar no WhatsApp"}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
