import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type KoraBrandProps = {
  className?: string;
  size?: "sm" | "md";
  suffix?: string;
};

export function KoraBrand({ className, size = "sm", suffix }: KoraBrandProps) {
  const emblemSize = size === "md" ? "h-8 w-8 text-[10px]" : "h-7 w-7 text-[9px]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        aria-hidden
        className={cn(
          "kora-emblem flex shrink-0 items-center justify-center rounded-full font-semibold tracking-[0.04em] text-ceramic",
          emblemSize,
        )}
      >
        K
      </span>
      <span className="inline-flex items-baseline gap-1.5">
        <span className="text-[15px] font-semibold tracking-[0.22em] text-foreground">
          {site.brandName}
        </span>
        {suffix ? (
          <span className="text-xs font-medium tracking-normal text-foreground-subtle">
            {suffix}
          </span>
        ) : null}
      </span>
    </span>
  );
}
