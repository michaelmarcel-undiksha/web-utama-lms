import { CopyButton } from "./CopyButton";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({
  code,
  language = "typescript",
  title,
  className = "",
}: CodeBlockProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-800 bg-[#04070f] shadow-inner ${className}`}
    >
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="ml-1 text-xs font-mono text-slate-400">
            {title || language}
          </span>
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-4 text-xs sm:text-sm leading-relaxed text-slate-200 font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}
