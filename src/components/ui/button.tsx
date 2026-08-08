import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-tight ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline: "border border-border/70 bg-background/60 text-foreground hover:border-accent/45 hover:bg-accent/10 hover:text-foreground",
          secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-accent underline-offset-4 hover:underline",
          hero: "bg-gradient-to-r from-accent to-[hsl(var(--accent-glow))] text-primary-foreground shadow-[0_20px_50px_-18px_hsl(var(--accent)/0.55)] hover:-translate-y-0.5 hover:shadow-[0_26px_65px_-20px_hsl(var(--accent)/0.65)] active:translate-y-0",
          whatsapp: "bg-gradient-to-r from-whatsapp to-whatsapp-glow text-white shadow-[0_18px_45px_-16px_hsl(var(--whatsapp)/0.75)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_24px_60px_-18px_hsl(var(--whatsapp)/0.85)] active:translate-y-0",
          heroOutline: "border-2 border-accent/60 text-foreground hover:border-accent hover:bg-accent/10 backdrop-blur-sm",
          glass: "glass-card text-foreground hover:bg-white/5",
        },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 px-6 text-sm sm:px-7 sm:text-base",
        xl: "h-[52px] min-h-[52px] px-7 text-base sm:h-14 sm:px-9 sm:text-lg",
        "2xl": "h-14 px-8 text-base sm:h-16 sm:px-12 sm:text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
