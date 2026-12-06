import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { ArrowRight, BrainCircuit, ChevronDown, ChevronUp, Copy, FileText, Flag, Pencil, RefreshCcw, ShieldAlert, Sparkles, User, X } from 'lucide-react';
import { useState } from 'react';
import { confidenceLabelFor, stripMarkers } from '../chatRuntime';

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') {
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

function formatTimestamp(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function ProcessPanel({ process }) {
  const entries = Object.entries(process || {}).filter(([, value]) => value !== null && value !== undefined && value !== '');
  if (entries.length === 0) return null;
  return (
    <details className="ml-auto text-[10px] font-mono text-[#525250] tracking-wider">
      <summary className="inline-flex items-center gap-1 cursor-pointer list-none hover:text-[#191919] transition-colors">
        Process
      </summary>
      <dl className="mt-2 grid grid-cols-[max-content_1fr] gap-x-3 gap-y-1 text-[10px]">
        {entries.map(([key, value]) => (
          <div key={key} className="contents">
            <dt className="uppercase tracking-[0.12em] text-[#525250]">{key}</dt>
            <dd className="text-[#3D3D3A] truncate">{value}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export function MessageRenderer({
  message,
  isLoading,
  isLastMessage,
  onRepeat,
  onReviseFrom,
  process,
}) {
  const baseClass = 'message-rise';
  switch (message.type) {
    case 'user':
      return (
        <ChatMessage
          message={message}
          onReviseFrom={onReviseFrom}
          baseClass={baseClass}
        />
      );
    case 'guru':
      return (
        <ChatMessage
          message={message}
          isLoading={isLoading}
          isLastMessage={isLastMessage}
          process={process}
          baseClass={baseClass}
        />
      );
    case 'tool_personas':
      return <PersonaMessage personas={message.personas} />;
    case 'tool_critique':
      return <CritiqueMessage text={message.text} />;
    case 'stage_marker':
      return <StageMarker text={message.text} />;
    case 'score_card':
      return <ScoreCard data={message} onRepeat={onRepeat} />;
    case 'workflow_card':
      return <WorkflowCard data={message} />;
    default:
      return null;
  }
}

function StageMarker({ text }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-[#007D74]/40" />
      <span className="text-xs uppercase font-mono tracking-[0.15em] text-[#007D74]">{text}</span>
      <div className="h-px flex-1 bg-[#007D74]/40" />
    </div>
  );
}

function MarkdownRenderer({ text, isStreaming }) {
  const cleanText = stripMarkers(text || '');
  const html = DOMPurify.sanitize(marked.parse(cleanText || '', { async: false }));

  return (
    <div
      className={`prose-styles ${isStreaming ? 'blinking-cursor' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function AttachmentList({ attachments }) {
  if (!attachments?.length) return null;

  return (
    <div className="mt-3 border-t border-[#C8C8C4] pt-2 text-xs text-[#3D3D3A] space-y-1 font-mono">
      {attachments.map((attachment) => (
        <div key={`${attachment.name}-${attachment.label || 'attachment'}`} className="flex items-center gap-2">
          <FileText size={14} className="text-[#007D74]" />
          <span className="truncate">
            {attachment.label ? `${attachment.label}: ` : ''}
            {attachment.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChatMessage({ message, isLoading, isLastMessage, onReviseFrom, process, baseClass }) {
  const isGuru = message.type === 'guru';
  const Icon = isGuru ? BrainCircuit : User;
  const isStreaming = isGuru && isLoading && isLastMessage;
  const attachments = message.attachments || (message.file ? [message.file] : []);

  if (isGuru) {
    return (
      <div className={`flex items-start gap-3 my-6 ${baseClass || ''}`}>
        <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center border border-[#525250] bg-[#FCFCFB]">
          <Icon size={20} className="text-[#191919]" />
        </div>
        <div className="flex flex-1 min-w-0 items-stretch gap-3">
          <div
            aria-hidden="true"
            className="field-vector flex-shrink-0 self-stretch"
          />
          <div className="flex-1 min-w-0 border border-[#C8C8C4] bg-[#FFFFFF] p-4">
            {isStreaming ? (
              <div className="flex items-center gap-2 text-[#525250] text-sm font-mono uppercase tracking-wider">
                <span className="inline-block w-2 h-2 bg-[#007D74] animate-pulse" />
                {message.phase === 'queued'
                  ? 'Draft queued…'
                  : message.phase === 'reading'
                    ? 'Reading your turn…'
                    : message.phase === 'generating'
                      ? 'Drafting response…'
                      : message.phase === 'checking'
                        ? 'Checking stage markers…'
                        : 'Drafting response…'}
              </div>
            ) : (
              <MarkdownRenderer text={message.text} isStreaming={isStreaming} />
            )}
            <AttachmentList attachments={attachments} />
            <div className="mt-3 flex items-center justify-between gap-3 text-[10px] font-mono text-[#525250] tracking-wider">
              <span>{formatTimestamp(message.timestamp)}</span>
              {process && <ProcessPanel process={process} />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative my-4 border-l-2 border-[#007D74] bg-[#FCFCFB] pl-4 py-3 pr-3 ${baseClass || ''}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center border border-[#525250]">
          <Icon size={14} className="text-[#007D74]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#191919] whitespace-pre-wrap text-base leading-relaxed">{message.text}</p>
          <AttachmentList attachments={attachments} />
        </div>
      </div>
      <div className="mt-2 flex items-center gap-3 text-[10px] font-mono text-[#525250] tracking-wider">
        <span>{formatTimestamp(message.timestamp)}</span>
        {onReviseFrom && (
          <button
            type="button"
            onClick={() => onReviseFrom(message)}
            className="inline-flex items-center gap-1 hover:text-[#007D74] transition-colors underline-offset-2 hover:underline"
            aria-label="Revise from this turn"
            title="Copy this turn into the composer as the next message"
          >
            <Pencil size={12} /> Revise
          </button>
        )}
      </div>
    </div>
  );
}

function ScoreCard({ data, onRepeat }) {
  const { score, rationale, strengths, weaknesses, suggestedImprovement, stageIndex = 0 } = data;
  const passed = score >= 80;
  const scoreColor = passed ? 'text-[#007D74] border-[#007D74]' : 'text-[#3D3D3A] border-[#3D3D3A]';
  const stageLabel = data.stageLabel || (stageIndex === 0 ? 'Problem statement score' : `Stage ${stageIndex + 1} score`);
  const confidence = confidenceLabelFor(score);

  return (
    <div className={`my-6 border-2 ${scoreColor} bg-[#E6F3F1]/30 p-5`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase font-mono tracking-[0.15em] text-[#525250] mb-1">
            {stageLabel}
          </div>
          <div className="flex items-baseline gap-3">
            <span className={`text-5xl font-bold font-mono ${passed ? 'text-[#007D74]' : 'text-[#3D3D3A]'}`}>
              {score}
            </span>
            <span className="text-sm text-[#3D3D3A] font-mono">/ 100</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={`border px-3 py-1 text-[10px] uppercase font-mono tracking-wider ${passed ? 'border-[#007D74] text-[#007D74]' : 'border-[#3D3D3A] text-[#3D3D3A]'}`}>
            {passed ? 'Good to go' : 'Needs work'}
          </div>
          <div
            className="border border-[#525250] px-3 py-1 text-[10px] uppercase font-mono tracking-wider text-[#3D3D3A]"
            title="Confidence label derived from the score band"
          >
            {confidence}
          </div>
        </div>
      </div>

      <p className="mt-4 text-[#191919] text-sm leading-relaxed">{rationale}</p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-2">Strengths</h4>
          <ul className="list-disc list-inside text-[#3D3D3A] space-y-1">
            {strengths.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-2">Weaknesses</h4>
          <ul className="list-disc list-inside text-[#3D3D3A] space-y-1">
            {weaknesses.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 border-t border-[#C8C8C4] pt-4">
        <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-1">Suggested improvement</h4>
        <p className="text-[#191919] text-sm">{suggestedImprovement}</p>
      </div>

      {!passed && onRepeat && (
        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={onRepeat}
            className="group flex items-center gap-2 border border-[#3D3D3A] bg-[#3D3D3A]/10 px-4 py-2 text-sm uppercase font-mono text-[#191919] transition-all hover:border-[#007D74] hover:text-[#007D74]"
          >
            <RefreshCcw size={14} className="group-hover:-rotate-180 transition-transform duration-500" /> Repeat for a better statement
          </button>
        </div>
      )}
    </div>
  );
}

function WorkflowCard({ data }) {
  const { workflow, nextMilestone, risks, openQuestions } = data;
  const html = DOMPurify.sanitize(marked.parse(workflow || '', { async: false }));

  return (
    <div className="my-6 border-2 border-[#007D74] bg-[#E6F3F1]/40 p-5">
      <div className="flex items-center gap-2 text-[#007D74] uppercase font-mono text-[10px] tracking-[0.15em] mb-4">
        <Flag size={16} /> Proposed workflow
      </div>

      <div className="prose-styles text-[#191919] text-sm" dangerouslySetInnerHTML={{ __html: html }} />

      <div className="mt-5 border-t border-[#C8C8C4] pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-2">Next milestone</h4>
          <p className="text-[#191919]">{nextMilestone}</p>
        </div>
        <div>
          <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-2">Risks</h4>
          <ul className="list-disc list-inside text-[#3D3D3A] space-y-1">
            {risks.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 text-sm">
        <h4 className="uppercase font-mono text-[10px] tracking-[0.15em] text-[#525250] mb-2">Open questions</h4>
        <ul className="list-disc list-inside text-[#3D3D3A] space-y-1">
          {openQuestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PersonaMessage({ personas }) {
  return (
    <div className="my-6 border border-[#007D74]/40 bg-[#FFFFFF] p-4">
      <h3 className="text-lg font-semibold text-[#191919] mb-4 flex items-center gap-2 uppercase font-mono tracking-wider">
        <Sparkles size={18} className="text-[#007D74]" /> Draft Personas
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {personas.map((persona) => (
          <div key={persona.name} className="relative border border-[#C8C8C4] bg-[#FCFCFB] p-4 hover:border-[#007D74] transition-colors">
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#007D74]"
            />
            <h4 className="font-bold text-[#191919] text-lg uppercase font-mono tracking-wider">{persona.name}</h4>
            <p className="text-base text-[#3D3D3A] mb-2 font-mono text-sm">{persona.demographic}</p>
            <p className="text-base italic text-[#191919] my-3 font-serif-reading">&quot;{persona.quote}&quot;</p>
            <div className="text-base">
              <strong className="text-[#191919] block mt-2 uppercase font-mono text-xs tracking-wider">Needs:</strong>
              <ul className="list-disc list-inside text-[#3D3D3A]">
                {persona.needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
              <strong className="text-[#191919] block mt-2 uppercase font-mono text-xs tracking-wider">Frustrations:</strong>
              <ul className="list-disc list-inside text-[#3D3D3A]">
                {persona.frustrations.map((frustration) => (
                  <li key={frustration}>{frustration}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CritiqueMessage({ text }) {
  return (
    <div className="my-6 border-l-2 border-[#3D3D3A] bg-[#FFFFFF] p-4">
      <h3 className="text-sm font-semibold text-[#3D3D3A] mb-2 flex items-center gap-2 uppercase font-mono tracking-wider">
        <ShieldAlert size={18} /> Bias Check
      </h3>
      <div className="text-[#191919] whitespace-pre-wrap text-base">{text}</div>
    </div>
  );
}

export function LoadingIndicator() {
  return (
    <div className="flex items-start gap-3 my-6">
      <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center border border-[#525250]">
        <BrainCircuit size={20} className="text-[#191919] animate-pulse" />
      </div>
      <div className="flex-1 border border-[#C8C8C4] bg-[#FFFFFF] p-4">
        <div className="flex items-center gap-2 text-[#525250] text-sm font-mono uppercase tracking-wider">
          <span className="inline-block w-2 h-2 bg-[#007D74] animate-pulse" />
          Thinking…
        </div>
      </div>
    </div>
  );
}

export function ToolActivity({ phase }) {
  if (!phase) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="my-4 border border-dashed border-[#007D74] bg-[#E6F3F1]/40 px-4 py-3"
    >
      <span className="tool-activity">{phase}</span>
    </div>
  );
}

export function ErrorMessage({ error, onClose }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!error) return null;

  const message = typeof error === 'string' ? error : error.message;
  const refId = error && typeof error === 'object' ? error.refId : null;

  const handleCopy = async () => {
    if (!refId) return;
    try {
      await navigator.clipboard.writeText(refId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="alert"
      className="mb-2 border border-[#9E2424] bg-[#9E2424]/10 text-sm text-[#191919]"
    >
      <div className="flex items-start justify-between gap-3 px-3 py-2">
        <div className="flex-1 min-w-0">
          <p className="leading-relaxed">{message}</p>
          <div className="mt-1 flex items-center gap-3 text-[10px] font-mono tracking-[0.12em] text-[#3D3D3A]">
            {refId && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 hover:text-[#191919] transition-colors"
                aria-label={`Copy error reference ${refId}`}
              >
                <Copy size={12} /> {copied ? 'Copied' : refId}
              </button>
            )}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 hover:text-[#191919] transition-colors"
              aria-expanded={expanded}
            >
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {expanded ? 'Hide details' : 'Show details'}
            </button>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-[#3D3D3A] hover:text-[#191919]"
          aria-label="Dismiss error"
        >
          <X size={16} />
        </button>
      </div>
      {expanded && (
        <pre className="border-t border-[#9E2424]/40 px-3 py-2 text-[10px] font-mono text-[#3D3D3A] whitespace-pre-wrap break-words">
          {message}
        </pre>
      )}
    </div>
  );
}
