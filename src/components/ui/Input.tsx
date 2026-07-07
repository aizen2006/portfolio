import { cn } from "@/lib/cn";

/** Ember input: white surface, line border, coral focus ring. */
export function Input({
  icon,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }) {
  return (
    <div
      className={cn(
        "bg-surface border-line-strong flex items-center gap-2.5 rounded-[10px] border px-3.5 py-[11px]",
        "focus-within:border-accent focus-within:shadow-[0_0_0_3px_var(--color-accent-tint)]",
        className,
      )}
    >
      {icon && <span className="text-ink-400 text-[14px]">{icon}</span>}
      <input
        className="text-ink-900 placeholder:text-ink-400 w-full border-none bg-transparent text-[14px] outline-none"
        {...rest}
      />
    </div>
  );
}
