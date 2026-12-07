import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Lang } from '../data/landingData';

interface CodeEditorProps {
  code: string;
  title?: string;
  language?: string;
  lang: Lang;
  showHeader?: boolean;
}

const KEYWORDS = new Set([
  'import', 'from', 'export', 'const', 'let', 'var', 'function', 'async', 'await',
  'return', 'throw', 'new', 'if', 'else', 'true', 'false', 'null', 'undefined',
  'public', 'private', 'protected', 'static', 'final', 'class', 'interface',
  'implements', 'extends', 'void', 'package', 'mvn', 'npx', 'npm', 'install',
]);

const TYPES = new Set([
  'CatchKit', 'CatchKitClient', 'CatchKitConfig', 'CatchKitConfiguration',
  'CatchKitErrorCatalog', 'CatchKitSetup', 'AppErrors', 'Ensure', 'Severity',
  'ExceptionRegistry', 'ExceptionGroup', 'ExceptionDefinition', 'CatchKitException',
  'JavaIntegration', 'OrderErrors', 'OrderService', 'Error', 'Result',
  'String', 'ResponseEntity', 'Map', 'Alert', 'Button', 'Stage', 'Scene',
]);

const TOKEN_REGEX =
  /(\/\/.*$|#.*$|`[^`]*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

function highlightLine(line: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let cls = 'text-[#E4E4E7]';

    if (token.startsWith('//') || token.startsWith('#')) {
      cls = 'text-[#71717A] italic';
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      cls = 'text-emerald-400';
    } else if (token.startsWith('@')) {
      cls = 'text-amber-400';
    } else if (/^\d/.test(token)) {
      cls = 'text-violet-300';
    } else if (KEYWORDS.has(token)) {
      cls = 'text-rose-400 font-medium';
    } else if (TYPES.has(token)) {
      cls = 'text-sky-300';
    }

    nodes.push(
      <span key={`${match.index}-${token}`} className={cls}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [' '];
}

export function CodeEditor({
  code,
  title,
  language,
  lang,
  showHeader = true,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      dir="ltr"
      className="catchkit-code-editor overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0B0B0F] shadow-xl"
    >
      {showHeader && (
        <div className="flex items-center justify-between gap-3 border-b border-zinc-800/80 bg-[#121218] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="truncate font-mono text-xs text-[#D4D4D8]">
              {title ?? 'snippet'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {language && (
              <span className="hidden rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#A1A1AA] sm:inline-block">
                {language}
              </span>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0B0B0F] px-2.5 py-1 text-[11px] font-medium text-[#D4D4D8] transition-colors hover:border-zinc-700 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  {lang === 'ar' ? 'تم النسخ' : 'Copied'}
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  {lang === 'ar' ? 'نسخ' : 'Copy'}
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto py-4 font-mono text-xs leading-6 sm:text-[13px] selection:bg-rose-500/30 selection:text-white">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02]">
                <td className="w-11 select-none border-r border-zinc-800/60 pr-3 text-right text-[11px] text-[#71717A]">
                  {idx + 1}
                </td>
                <td
                  style={{ color: '#E4E4E7' }}
                  className="whitespace-pre pl-4 pr-5 text-left text-[#E4E4E7]"
                >
                  {highlightLine(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
