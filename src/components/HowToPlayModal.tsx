import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SERVER_INFO } from '../data/smpData';

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  const [edition, setEdition] = useState<'java' | 'bedrock'>('java');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyValue = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback ignored in restricted frames
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06030C]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl border border-purple-500/35 bg-[#120B21] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.8),0_0_40px_rgba(147,51,234,0.2)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="how-to-play-title"
              className="font-display text-2xl font-bold text-white"
            >
              How to join STAR SMP
            </h2>
            <p className="mt-1.5 text-sm text-[#9F96B8]">
              Connect in under a minute on Java or Bedrock Edition.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close connection guide"
            className="flex h-9 w-9 items-center justify-center rounded border border-purple-500/25 text-zinc-300 transition-colors hover:border-amber-400/60 hover:text-amber-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Edition Tabs */}
        <div
          className="mt-6 inline-flex gap-1 rounded border border-purple-500/20 bg-[#0B0714] p-1"
          role="tablist"
          aria-label="Minecraft edition"
        >
          <button
            type="button"
            role="tab"
            aria-selected={edition === 'java'}
            onClick={() => setEdition('java')}
            className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
              edition === 'java'
                ? 'bg-purple-600/35 text-amber-300 border border-purple-400/40'
                : 'text-[#9F96B8] hover:text-white border border-transparent'
            }`}
          >
            Java Edition
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={edition === 'bedrock'}
            onClick={() => setEdition('bedrock')}
            className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
              edition === 'bedrock'
                ? 'bg-purple-600/35 text-amber-300 border border-purple-400/40'
                : 'text-[#9F96B8] hover:text-white border border-transparent'
            }`}
          >
            Bedrock Edition
          </button>
        </div>

        {/* Address Copy Box */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-3 border border-purple-500/25 bg-[#0B0714] px-4 py-3">
            <div>
              <div className="text-xs text-[#9F96B8]">Server Address</div>
              <div className="mt-0.5 font-mono text-sm font-medium text-amber-300">
                {edition === 'java' ? SERVER_INFO.ip : SERVER_INFO.bedrockIp}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                copyValue(
                  edition === 'java' ? SERVER_INFO.ip : SERVER_INFO.bedrockIp,
                  'ip'
                )
              }
              className="inline-flex items-center gap-1.5 rounded border border-purple-500/35 bg-purple-950/50 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap"
            >
              {copiedKey === 'ip' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-amber-300" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {edition === 'bedrock' && (
            <div className="flex items-center justify-between gap-3 border border-purple-500/25 bg-[#0B0714] px-4 py-3">
              <div>
                <div className="text-xs text-[#9F96B8]">Port</div>
                <div className="mt-0.5 font-mono text-sm font-medium text-amber-300">
                  {SERVER_INFO.bedrockPort}
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(SERVER_INFO.bedrockPort, 'port')}
                className="inline-flex items-center gap-1.5 rounded border border-purple-500/35 bg-purple-950/50 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap"
              >
                {copiedKey === 'port' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-amber-300" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Steps */}
        <ol className="mt-6 space-y-3 border-t border-purple-500/15 pt-5 text-sm text-[#C7BFE0]">
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-amber-300 pt-0.5">01</span>
            <span>
              {edition === 'java'
                ? `Launch Minecraft Java (${SERVER_INFO.javaVersion}) and open Multiplayer.`
                : `Launch Minecraft Bedrock (${SERVER_INFO.bedrockVersion}) and open the Servers tab.`}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-amber-300 pt-0.5">02</span>
            <span>
              {edition === 'java'
                ? 'Click Add Server, name it STAR SMP, and paste the address above.'
                : `Scroll to Add Server, enter STAR SMP, and paste the address and port ${SERVER_INFO.bedrockPort}.`}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-semibold text-amber-300 pt-0.5">03</span>
            <span>
              Join the realm and run <span className="font-mono text-purple-200">/kit starter</span> to claim your tools and land shovel.
            </span>
          </li>
        </ol>
      </div>
    </div>
  );
}
