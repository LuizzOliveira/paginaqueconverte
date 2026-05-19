import { Moon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  return (
    <Button variant="outline" size="icon" aria-label="Tema escuro" disabled>
      <Moon className="h-[1.2rem] w-[1.2rem]" />
    </Button>
  );
}
