import { Check, Flag } from 'lucide-react';
import { getFlowStages } from '../chatRuntime';

export default function QuestTracker({ stage, flow = 'start_project' }) {
  const stages = getFlowStages(flow);
  if (!stages.length) return null;

  const questClear = stage >= stages.length - 1;

  return (
    <div className="select-none border border-[#007D74]/40 bg-[#FFFFFF] p-3">
      <div className="flex items-center justify-center">
        {stages.map((label, index) => {
          const complete = index < stage || questClear;
          const active = index === stage && !questClear;

          return (
            <div key={label} className="flex items-center">
              <div
                className={`relative flex items-center gap-2 border-2 px-3 py-1 text-[10px] uppercase font-mono tracking-[0.1em] ${
                  complete
                    ? 'border-[#007D74] bg-[#007D74]/10 text-[#007D74]'
                    : active
                      ? 'border-[#007D74] text-[#191919]'
                      : 'border-[#C8C8C4] text-[#525250]'
                }`}
              >
                {complete && <Check size={12} />}
                {label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-[#007D74]"
                  />
                )}
              </div>
              {index < stages.length - 1 && (
                <div className={`h-0.5 w-4 md:w-6 ${index < stage ? 'bg-[#007D74]' : 'bg-[#C8C8C4]'}`} />
              )}
            </div>
          );
        })}
      </div>
      {questClear && (
        <div className="mt-2 flex items-center justify-center gap-2 text-[10px] uppercase font-mono tracking-[0.15em] text-[#007D74]">
          <Flag size={12} /> Quest clear
        </div>
      )}
    </div>
  );
}
