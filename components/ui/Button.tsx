import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "lucide-react";

const button = cva(
  "group inline-flex items-center justify-center gap-2 border font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent1/60",
  {
    variants: {
      variant: {
        primary:
          "border-white bg-white text-ink hover:border-accent1 hover:bg-accent1 hover:shadow-glow",
        ghost:
          "border-white/10 bg-white/[0.02] text-white hover:bg-white/[0.06] hover:border-white/20",
        accent:
          "border-transparent bg-grad-accent text-ink hover:shadow-glow",
      },
      size: {
        sm: "px-4 py-2 text-[13px]",
        md: "px-5 py-2.5 text-[13px]",
        lg: "px-6 py-3 text-[15px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type Props = VariantProps<typeof button> & {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
  type?: "button" | "submit";
};

export default function Button({
  href,
  external,
  onClick,
  children,
  variant,
  size,
  className,
  arrow,
  type = "button",
}: Props) {
  const cls = cn(button({ variant, size }), className);
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
