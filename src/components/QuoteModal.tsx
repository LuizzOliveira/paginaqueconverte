import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { sendLeadToGoogleSheets } from "@/lib/googleSheets";
import { QRCodeSVG } from "qrcode.react";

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
  acceptTerms: boolean;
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
  acceptTerms: false,
};

export function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
  const [showNextSteps, setShowNextSteps] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");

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

    if (!form.acceptTerms) {
      nextErrors.acceptTerms = "Você precisa aceitar os Termos de Uso e a Política de Privacidade.";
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

    const message = service
      ? `Olá, meu nome é ${name}, trabalho com ${work}, tenho interesse no serviço ${service} e preciso de um site para ${objective}. Gostaria de fazer um orçamento!`
      : `Olá, meu nome é ${name}, trabalho com ${work}, preciso de um site para ${objective}. Gostaria de fazer um orçamento!`;

    try {
      await sendLeadToGoogleSheets({
        nome: name,
        email,
        whatsapp,
        empresa: work,
        mensagem: objective,
        servico: service || "CTA geral",
      });

      setForm(initialForm);
      setErrors({});
      setSubmitStatus("success");
      setWhatsappLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
      setShowNextSteps(true);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      setSelectedService(undefined);
      setForm(initialForm);
      setErrors({});
      setIsSubmitting(false);
      setSubmitStatus(null);
      setShowNextSteps(false);
      setWhatsappLink("");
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

          {showNextSteps ? (
            <div className="flex flex-col items-center justify-center py-2 px-2 sm:px-4 text-center animate-in fade-in zoom-in duration-300">
              <div className="mb-3 rounded-full bg-whatsapp/10 p-3 border border-whatsapp/20 shadow-[0_0_20px_-5px_hsl(var(--whatsapp)/0.3)]">
                <WhatsAppIcon className="h-8 w-8 text-whatsapp" />
              </div>
              <DialogTitle className="text-2xl font-black leading-tight text-foreground sm:text-3xl mb-2">
                Quase lá!
              </DialogTitle>
              <p className="text-muted-foreground mb-6 text-sm sm:text-base max-w-sm mx-auto">
                Como você prefere continuar para o WhatsApp?
              </p>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch max-w-lg mx-auto">
                <div className="flex flex-col items-center justify-center bg-card/50 p-4 rounded-2xl border border-border/50 h-full">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    No Computador
                  </h4>
                  <Button 
                    variant="whatsapp" 
                    size="default" 
                    className="w-full button-shine py-6" 
                    onClick={() => window.open(whatsappLink, '_blank')}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Abrir WhatsApp
                  </Button>
                </div>

                <div className="flex flex-col items-center justify-center bg-card/50 p-4 rounded-2xl border border-border/50 h-full">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    Pelo Celular
                  </h4>
                  <p className="text-[11px] text-muted-foreground/80 text-center mb-3 leading-tight">
                    Leia o QR Code com a câmera
                  </p>
                  <div className="bg-white p-2.5 rounded-xl border border-border/50 shadow-md inline-block">
                    <QRCodeSVG value={whatsappLink} size={110} level="M" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 pr-10">
                <span className="section-eyebrow mb-4">Solicite seu orçamento</span>
                <DialogTitle className="text-2xl font-black leading-tight text-foreground sm:text-3xl">
                  Vamos criar seu site?
                </DialogTitle>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Conte um pouco sobre seu projeto. Vou analisar suas necessidades e entrar em contato.
                </p>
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
                    className="h-12 rounded-xl border-border/80 !bg-white !text-black placeholder:text-gray-400 focus-visible:ring-primary/40"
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
                      className="h-12 rounded-xl border-border/80 !bg-white !text-black placeholder:text-gray-400 focus-visible:ring-primary/40"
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
                      className="h-12 rounded-xl border-border/80 !bg-white !text-black placeholder:text-gray-400 focus-visible:ring-primary/40"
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
                    className="h-12 rounded-xl border-border/80 !bg-white !text-black placeholder:text-gray-400 focus-visible:ring-primary/40"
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
                    className="min-h-28 resize-none rounded-xl border-border/80 !bg-white !text-black placeholder:text-gray-400 focus-visible:ring-primary/40"
                  />
                  {errors.objective && <p className="text-sm text-destructive">{errors.objective}</p>}
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="quote-terms"
                      checked={form.acceptTerms}
                      onChange={(event) => handleChange("acceptTerms", event.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-border/80 text-primary focus:ring-primary/40"
                    />
                    <Label htmlFor="quote-terms" className="text-sm font-normal leading-relaxed text-muted-foreground cursor-pointer">
                      Concordo com os{" "}
                      <a href="/termos" target="_blank" className="text-foreground underline underline-offset-4 hover:text-primary transition-colors">Termos de Uso</a>
                      {" "}e a{" "}
                      <a href="/privacidade" target="_blank" className="text-foreground underline underline-offset-4 hover:text-primary transition-colors">Política de Privacidade</a>
                      , em conformidade com a LGPD.
                    </Label>
                  </div>
                  {errors.acceptTerms && <p className="text-sm text-destructive">{errors.acceptTerms}</p>}
                </div>

                {submitStatus === "error" && (
                  <div className="rounded-2xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    Não foi possível enviar seus dados agora. Tente novamente em instantes.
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
                  {isSubmitting ? "Enviando..." : "Quero solicitar meu orçamento"}
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
