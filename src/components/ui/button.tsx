import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-[#C8A45D] text-[#0A0A0A] hover:bg-[#DFC286] shadow-sm",
        obsidian: "bg-[#0A0A0A] text-[#FAF9F6] hover:bg-[#1F1F1F] border border-[#0A0A0A]",
        outlineLight:
          "border border-[#FAF9F6]/35 bg-transparent text-[#FAF9F6] hover:border-[#C8A45D] hover:text-[#DFC286]",
        outlineDark:
          "border border-[#0A0A0A]/25 bg-transparent text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF9F6]",
        ghost: "bg-transparent text-current hover:text-[#C8A45D]",
      },
      size: {
        default: "h-12 px-7 py-3",
        sm: "h-10 px-5 py-2 text-[11px]",
        lg: "h-14 px-9 py-4 text-xs",
      },
    },
    defaultVariants: {
      variant: "gold",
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
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
