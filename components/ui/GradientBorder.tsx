import { cn } from "@/lib/cn";

export default function GradientBorder({
  children,
  className,
  innerClassName,
  rounded = "rounded-2xl",
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  rounded?: string;
}) {
  return (
    <div
      className={cn(
        "relative p-px",
        rounded,
        "bg-[linear-gradient(135deg,rgba(125,211,252,0.5),rgba(167,139,250,0.5)_50%,rgba(255,255,255,0.06))]",
        className
      )}
    >
      <div className={cn("h-full w-full bg-surface", rounded, innerClassName)}>{children}</div>
    </div>
  );
}
