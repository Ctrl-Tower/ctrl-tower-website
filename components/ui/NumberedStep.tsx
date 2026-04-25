import { cn } from "@/lib/cn";

export default function NumberedStep({
  number,
  title,
  description,
  active,
  className,
}: {
  number: string;
  title: string;
  description: string;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-5 transition-opacity duration-500",
        active ? "opacity-100" : "opacity-40",
        className
      )}
    >
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "text-eyebrow uppercase",
            active ? "grad-text" : "text-white/40"
          )}
        >
          {number}
        </span>
      </div>
      <div className="flex flex-col gap-2 pb-10">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight">{title}</h3>
        <p className="text-white/60 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
