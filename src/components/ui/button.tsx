import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-ink text-background shadow-soft hover:bg-accent hover:text-accent-ink hover:shadow-[0_14px_30px_-14px_var(--accent)]",
        accent: "bg-accent text-accent-ink hover:shadow-[0_14px_30px_-12px_var(--accent)] hover:brightness-110",
        outline: "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-background",
        ghost: "text-ink hover:bg-surface-2",
        link: "px-0 text-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 text-[14px]",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-12 px-6 text-[15px] sm:h-[3.25rem] sm:px-7",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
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
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
