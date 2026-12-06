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
    window.dispatchEvent(new Event("cookieConsentChange"));
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 rounded-2xl border border-primary/20 bg-background/95 p-3.5 shadow-[0_24px_80px_-32px_hsl(var(--foreground)/0.7)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
        <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground sm:max-w-3xl">
          Utilizamos cookies para melhorar sua experiência, analisar tráfego e personalizar conteúdos. Ao continuar, você concorda com o uso de cookies.
        </p>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:items-center">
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
