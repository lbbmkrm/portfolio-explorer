import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "outline";
type Size = "md" | "sm";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}

const variants: Record<Variant, string> = {
    primary: "bg-accent font-semibold text-bg hover:brightness-110",
    outline: "border border-border font-medium text-text hover:bg-surface",
};

const sizes: Record<Size, string> = {
    md: "h-11 px-4 text-sm md:px-6",
    sm: "h-11 px-4 text-xs md:h-8 md:px-3",
};

export function Button({
    variant = "primary",
    size = "md",
    type = "button",
    className,
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={cn(
                "inline-flex items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-60",
                variants[variant],
                sizes[size],
                className,
            )}
            {...props}
        />
    );
}
