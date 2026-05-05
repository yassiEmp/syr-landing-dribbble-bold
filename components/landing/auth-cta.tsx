import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

interface AuthCtaProps {
  variant?: Variant;
  size?: "sm" | "lg" | "default";
  className?: string;
  label?: string;
  authedLabel?: string;
  showArrow?: boolean;
}

export function AuthCta({
  variant = "primary",
  size = "lg",
  className,
  label = "Start free",
  showArrow = true,
}: AuthCtaProps) {
  const styles =
    variant === "primary"
      ? "bg-foreground text-background hover:bg-foreground/90 border border-foreground"
      : variant === "outline"
        ? "bg-transparent text-foreground border border-foreground/30 hover:border-foreground hover:bg-foreground/5"
        : "bg-transparent text-foreground hover:bg-foreground/5";

  return (
    <Button
      asChild
      size={size}
      className={cn(
        "rounded-none font-bold uppercase tracking-tight gap-2",
        styles,
        className,
      )}
    >
      <Link href="#get-started">
        {label}
        {showArrow && <ArrowRight className="h-4 w-4" />}
      </Link>
    </Button>
  );
}
