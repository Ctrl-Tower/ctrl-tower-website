import { cn } from "@/lib/cn";

export default function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-eyebrow uppercase text-white/60",
        className
      )}
    >
      <span className="h-px w-6 bg-white/20" />
      {children}
    </span>
  );
}
