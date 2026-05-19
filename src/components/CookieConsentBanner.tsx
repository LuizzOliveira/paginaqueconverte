import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const COOKIE_CONSENT_KEY = "cookieConsent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    setVisible(!savedConsent);
  }, []);

  const handleConsent = (value: "accepted" | "rejected") => {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-primary/20 bg-background/95 p-4 shadow-[0_24px_80px_-32px_hsl(var(--foreground)/0.7)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="text-sm leading-relaxed text-muted-foreground sm:max-w-3xl">
          Utilizamos cookies para melhorar sua experiência, analisar tráfego e personalizar conteúdos. Ao continuar, você concorda com o uso de cookies.
        </p>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => handleConsent("rejected")}
          >
            Recusar
          </Button>
          <Button
            type="button"
            variant="hero"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => handleConsent("accepted")}
          >
            Aceitar cookies
          </Button>
        </div>
      </div>
    </div>
  );
}
