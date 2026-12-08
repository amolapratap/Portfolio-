export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading portfolio"
      className="flex min-h-screen items-center justify-center bg-[#08090b] text-[#f4f5f7]"
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#a1a7b3] uppercase">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8ff2e]" />
        Loading amolpratap.com
      </div>
    </div>
  );
}
