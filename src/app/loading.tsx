export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading portfolio"
      className="flex min-h-screen items-center justify-center bg-canvas text-ink"
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-ink-muted uppercase">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
        Loading amolpratap.com
      </div>
    </div>
  );
}
