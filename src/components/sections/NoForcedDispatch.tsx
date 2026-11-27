export function NoForcedDispatch() {
  return (
    <div className="border-y border-gold/40 bg-gold/[0.12]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2.5 px-5 py-3.5 text-center sm:px-7">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest font-sans text-[10px] font-bold text-paper">
          ✓
        </span>
        <span className="font-sans text-[14px] font-bold leading-tight text-ink">
          100% No Forced Dispatch
        </span>
        <span className="font-sans text-[14px] font-medium leading-tight text-muted">
          — You approve every load.
        </span>
      </div>
    </div>
  );
}
