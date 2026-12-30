import { cn } from "../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  padding?: string;
}

export function Card({
  children,
  className,
  hover = true,
  padding = "",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative",
        padding,
        hover &&
          "group",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
