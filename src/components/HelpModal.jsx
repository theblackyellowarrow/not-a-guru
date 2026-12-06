import { X, Trash2 } from 'lucide-react';
import { clearAllAppData } from '../storage';

export default function HelpModal({ isOpen, onClose, onClearData }) {
  if (!isOpen) return null;

  const handleClear = () => {
    if (typeof window !== 'undefined' && window.confirm('Clear all data? This will remove your username, threads, and progress. Cannot be undone.')) {
      const ok = clearAllAppData();
      if (ok && typeof onClearData === 'function') {
        onClearData();
      }
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl border border-[#191919] bg-[#FCFCFB] text-[#191919] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#525250] px-6 py-4">
          <h2 className="text-xl font-semibold uppercase font-mono tracking-wider">How to Use Not a Guru</h2>
          <button
            onClick={onClose}
            className="text-[#3D3D3A] hover:text-[#191919] transition-colors"
            aria-label="Close help"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5 space-y-5 text-sm leading-relaxed">
          <div>
            <p className="text-[#3D3D3A]">
              Pick a mode on the landing screen. Each mode gives a different kind of critique.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="border border-[#525250] bg-[#FFFFFF] px-4 py-3 hover:border-[#007D74] transition-colors">
              <div className="font-semibold uppercase font-mono tracking-wider text-[#191919]">Build a Problem Statement</div>
              <div className="text-[#3D3D3A] mt-1">
                Talk through a raw idea until it becomes a sharp, scored problem statement, then a solution statement and a future workflow.
              </div>
            </div>
            <div className="border border-[#525250] bg-[#FFFFFF] px-4 py-3 hover:border-[#007D74] transition-colors">
              <div className="font-semibold uppercase font-mono tracking-wider text-[#191919]">Design Process Critique</div>
              <div className="text-[#3D3D3A] mt-1">
                Chat through your process and upload docs or images. The critique traces weak outputs back to shaky research or assumptions.
              </div>
            </div>
            <div className="border border-[#525250] bg-[#FFFFFF] px-4 py-3 hover:border-[#007D74] transition-colors">
              <div className="font-semibold uppercase font-mono tracking-wider text-[#191919]">Final Roast</div>
              <div className="text-[#3D3D3A] mt-1">
                Upload final assets and framing. You'll get a direct critique of the finished work.
              </div>
            </div>
          </div>
          <div className="text-[#3D3D3A]">
            Tip: Keep uploads lean (PDF/DOCX/images). For faster replies, keep messages focused.
          </div>
        </div>
        <div className="border-t border-[#525250] px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 text-[#9E2424] hover:text-[#007D74] transition-colors text-xs uppercase font-mono tracking-wider"
          >
            <Trash2 size={14} /> Clear All Data
          </button>
          <button
            onClick={onClose}
            className="bg-[#191919] text-white px-4 py-2 text-sm font-semibold uppercase font-mono tracking-wider hover:brightness-110 transition-all clip-corner"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
