export function SiteFooter() {
  return (
    <footer className="w-full bg-background px-4 py-8 sm:px-10 sm:py-10">
      <p className="mx-auto max-w-6xl font-dmsans text-center text-xs text-muted">
        © {new Date().getFullYear()} JEEPlanner · Free JEE study tools
      </p>
    </footer>
  );
}
