import { cn } from "@/lib/cn";

/** Hairline-bordered content card. */
export function Card({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("border-line bg-bg rounded-lg border", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
