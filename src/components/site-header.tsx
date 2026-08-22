import Image from "next/image";
import Link from "next/link";

type SiteHeaderProps = {
  active?: "waitlist" | "mission";
};

export function SiteHeader({ active = "waitlist" }: SiteHeaderProps) {
  return (
    <header className="w-full bg-background">
      <div className="relative mx-auto flex max-w-5xl min-w-0 items-center justify-between gap-3 px-8 pb-3 pt-1 sm:px-10 sm:pb-5 sm:pt-1">
        <Link href="/" className="min-w-0 shrink">
          <Image
            src="/logo1.png"
            alt="JEEPlanner"
            width={100}
            height={100}
            className="h-14 w-auto max-w-[112px] object-contain sm:h-20 sm:max-w-[140px] md:h-32 md:w-32 md:max-w-none"
            priority
          />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          <Link
            href="/"
            className={`font-dmsans text-sm transition ${
              active === "waitlist"
                ? "font-medium text-foreground"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            Waitlist
          </Link>
          <Link
            href="/mission"
            className={`font-dmsans text-sm transition ${
              active === "mission"
                ? "font-medium text-foreground"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            Mission
          </Link>
        </nav>

        <Link
          href="/#waitlist"
          className="shrink-0 rounded-lg border border-foreground/80 px-3 py-1.5 font-dmsans text-xs font-medium text-foreground transition hover:bg-foreground hover:text-background sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="sm:hidden">Join</span>
          <span className="hidden sm:inline">Join waitlist</span>
        </Link>
      </div>

      <nav className="flex items-center justify-center gap-6 border-t border-border/60 px-4 py-2.5 md:hidden">
        <Link
          href="/"
          className={`font-dmsans text-sm ${
            active === "waitlist"
              ? "font-medium text-foreground"
              : "text-foreground/70"
          }`}
        >
          Waitlist
        </Link>
        <Link
          href="/mission"
          className={`font-dmsans text-sm ${
            active === "mission"
              ? "font-medium text-foreground"
              : "text-foreground/70"
          }`}
        >
          Mission
        </Link>
      </nav>
    </header>
  );
}
