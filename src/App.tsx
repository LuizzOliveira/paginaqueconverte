import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { QuoteModal } from "@/components/QuoteModal";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import Index from "./pages/Index";

// Rotas secundárias carregadas sob demanda (reduz o JS inicial)
const Links = lazy(() => import("./pages/Links"));
const Instagram30Dias = lazy(() => import("./pages/Instagram30DiasRedirect"));
const ObrigadoInstagram = lazy(() => import("./pages/ObrigadoInstagramRedirect"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-[100dvh] bg-background" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/links" element={<Links />} />
          <Route path="/instagram-30-dias" element={<Instagram30Dias />} />
          <Route path="/obrigado" element={<ObrigadoInstagram />} />
          <Route path="/privacidade" element={<PrivacyPolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <QuoteModal />
      <CookieConsentBanner />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
