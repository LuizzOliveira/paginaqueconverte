import { useEffect } from "react";

export default function ObrigadoInstagramRedirect() {
  useEffect(() => {
    window.location.replace("/obrigado-guia-pratico.html");
  }, []);

  return null;
}
