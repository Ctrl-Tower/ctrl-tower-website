import { cn } from "@/lib/cn";
import Eyebrow from "./Eyebrow";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={cn("flex flex-col gap-5 max-w-3xl", alignCls, className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-display-lg text-balance">{title}</h2>
      {subtitle && (
        <p className="text-base md:text-lg text-white/60 text-pretty leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
