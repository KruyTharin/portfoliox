import { cn } from "../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "outline";
}

export function Badge({
  children,
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "w-fit text-sm",
        variant === "default" &&
          "bg-secondary text-foreground/70 hover:text-foreground",
        variant === "outline" &&
          "text-foreground/65",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
