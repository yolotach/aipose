import { Slot, Slottable } from "@radix-ui/react-slot";
import * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "flex items-center justify-center border font-medium enabled:cursor-pointer transition-colors focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 [&>svg]:mr-1.5 [&>svg]:opacity-60 [&>svg+svg]:hidden",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
        error: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-secondary/15 bg-transparent text-secondary hover:bg-secondary/10",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90",
        light: "border-transparent bg-secondary/5 text-foreground hover:bg-secondary/10",
        ghost: "border-transparent text-primary hover:bg-primary/10 hover:text-primary",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
        gradient:
          "border-transparent bg-gradient-to-br from-[#EEFF02] to-[#25FF29] text-[#161616] hover:opacity-90",
        gradientPrimary:
          "border-0 bg-gradient-to-br from-[#fff792] to-[#4be826] text-[#161616] shadow-[0_0_15px_rgba(180,230,80,0.3)] hover:shadow-[0_0_25px_rgba(180,230,80,0.5),0_0_40px_rgba(180,230,80,0.3)] hover:scale-[1.02] transition-all duration-300",
      },
      size: {
        md: "h-12 rounded-md px-4 text-sm",
        sm: "h-10 rounded-md px-3 text-xs",
        lg: "h-14 rounded-md px-6 text-md",
        icon: "size-10 rounded-md [&>svg]:m-0 [&>svg]:opacity-100",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

export type ButtonProps = {
  asChild?: boolean;
  loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      variant,
      size,
      asChild = false,
      loading,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="mr-1.5 size-4 animate-spin text-inherit" />}
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
