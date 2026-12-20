import { concept } from "../data/gymDetails";

function ConceptBar() {
  return (
    <div
      role="note"
      aria-label={concept.label}
      className="h-8 border-b border-white/10 bg-zinc-950 text-[10px] sm:text-[11px] text-gray-400"
    >
      <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-10 lg:px-12 flex items-center justify-between gap-4">
        <p className="truncate">
          <span className="md:hidden">{concept.shortLabel}</span>
          <span className="hidden md:inline">{concept.label}</span>
        </p>

        <div className="flex shrink-0 items-center gap-4 font-bold uppercase tracking-[0.12em]">
          <a
            href={concept.exitUrl}
            className="transition-colors hover:text-white"
          >
            Exit<span className="hidden sm:inline"> preview</span>
          </a>

          <a
            href={concept.requestUrl}
            className="hidden lg:inline text-orange-500 transition-colors hover:text-orange-400"
          >
            Get a website like this
          </a>
        </div>
      </div>
    </div>
  );
}

export default ConceptBar;
