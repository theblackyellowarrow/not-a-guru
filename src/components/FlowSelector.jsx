import { ArrowRight, MessageSquare, BookOpen, Sparkles } from 'lucide-react';
import GeometricBackdrop from './GeometricBackdrop';

const FLOW_CARDS = [
  {
    key: 'start_project',
    number: '1st',
    title: 'Build a Problem Statement',
    description: 'Start from a raw idea. Shape it into a sharp, defensible problem statement, then a focused solution.',
    icon: MessageSquare,
    recommended: true,
  },
  {
    key: 'process_review',
    number: '2nd',
    title: 'Design Process Critique',
    description: 'Interrogate how you got here — research, decisions, dead ends. Upload docs and walk through the process.',
    icon: BookOpen,
    recommended: false,
  },
  {
    key: 'final_review',
    number: '3rd',
    title: 'Final Roast',
    description: 'Put the finished piece on the table. A direct critique of output through desirability, viability, feasibility.',
    icon: Sparkles,
    recommended: false,
  },
];

export default function FlowSelector({ username, onSelectFlow, onOpenHelp }) {
  return (
    <div className="view-enter bg-[#FCFCFB] text-[#191919] min-h-screen antialiased overflow-y-auto">
      <GeometricBackdrop />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col items-center text-center mb-8 md:mb-10">
          <div className="flex items-center gap-3 mb-4">
            <img src="/favicon.svg" alt="dotai" className="h-8 w-auto" />
            <h1 className="text-3xl md:text-4xl font-semibold text-[#191919] uppercase font-mono tracking-[0.12em]">
              Not a Guru
            </h1>
          </div>
          {username && (
            <p className="text-[#007D74] text-lg font-medium tracking-wide">
              Welcome, <span className="text-[#007D74] font-semibold">{username}</span>
            </p>
          )}
        </header>

        {/* Certificate note */}
        <div className="mb-10 border border-[#007D74] bg-[#E6F3F1]/30 px-6 py-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-[#007D74] bg-[#FCFCFB]">
              <Sparkles size={20} className="text-[#007D74]" />
            </div>
            <div>
              <p className="text-sm text-[#191919] leading-relaxed">
                <span className="text-[#007D74] font-semibold">For the full Design Ninja certificate</span>, begin at the{' '}
                <span className="text-[#007D74] font-semibold">1st</span>. Complete all three flows to earn your rank.
              </p>
              <p className="mt-2 text-xs text-[#3D3D3A]">
                But feel free to try anything — each flow stands on its own.
              </p>
            </div>
          </div>
        </div>

        {/* Flow cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FLOW_CARDS.map((flow) => (
            <button
              key={flow.key}
              onClick={() => onSelectFlow(flow.key)}
              className={`group relative text-left border transition-all duration-200 hover:scale-[1.02] focus:outline-none ${
                flow.recommended
                  ? 'border-[#007D74] bg-[#E6F3F1]/20'
                  : 'border-[#525250] bg-[#FCFCFB]/90 hover:border-[#007D74]/60'
              }`}
              style={{
                clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
              }}
            >
              {/* Recommended badge */}
              {flow.recommended && (
                <div className="absolute -top-3 left-4 px-3 py-1 bg-[#007D74] text-white text-[10px] uppercase font-mono tracking-wider">
                  Recommended
                </div>
              )}

              <div className="p-6">
                {/* Number and icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#525250] font-mono text-sm">{flow.number}</span>
                  <div className={`w-10 h-10 flex items-center justify-center border ${
                    flow.recommended ? 'border-[#007D74]' : 'border-[#525250]'
                  }`}>
                    <flow.icon size={18} className={flow.recommended ? 'text-[#007D74]' : 'text-[#3D3D3A]'} />
                  </div>
                </div>

                {/* Title */}
                <h2 className={`text-lg font-semibold mb-2 ${flow.recommended ? 'text-[#007D74]' : 'text-[#191919]'}`}>
                  {flow.title}
                </h2>

                {/* Description */}
                <p className="text-sm text-[#3D3D3A] leading-relaxed mb-6">
                  {flow.description}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-wider">
                  <span className={flow.recommended ? 'text-[#007D74]' : 'text-[#525250] group-hover:text-[#007D74]'}>
                    Begin
                  </span>
                  <ArrowRight size={14} className={`transition-transform group-hover:translate-x-1 ${
                    flow.recommended ? 'text-[#007D74]' : 'text-[#525250] group-hover:text-[#007D74]'
                  }`} />
                </div>
              </div>

              {/* Hover accent line */}
              <div className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                flow.recommended ? 'w-full bg-[#007D74]' : 'w-0 group-hover:w-full bg-[#007D74]/60'
              }`} />
            </button>
          ))}
        </div>

        {/* Help link */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenHelp}
            className="text-xs text-[#525250] hover:text-[#007D74] transition-colors font-mono uppercase tracking-wider"
          >
            Need help choosing?
          </button>
        </div>
      </div>
    </div>
  );
}
