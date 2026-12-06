import { Book, PlusCircle, X } from 'lucide-react';

export default function HistoryPanel({
  threads,
  currentThreadId,
  onSelectThread,
  onNewChat,
  isOpen,
  setIsOpen,
}) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/70 z-10 lg:hidden ${isOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsOpen(false)}
      />
      <div
        className={`flex flex-col bg-[#FCFCFB] border-r border-[#525250] w-72 shrink-0 absolute lg:static inset-y-0 left-0 z-20 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-4 border-b border-[#525250] flex justify-between items-center">
          <h2 className="font-semibold text-lg uppercase font-mono tracking-wider text-[#191919]">History</h2>
          <button onClick={() => setIsOpen(false)} className="p-1 text-[#3D3D3A] hover:text-[#191919] lg:hidden transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {threads.map((thread) => (
            <button
              key={thread.id}
              onClick={() => onSelectThread(thread.id)}
              className={`w-full text-left text-sm p-2 truncate font-mono transition-colors ${
                thread.id === currentThreadId
                  ? 'bg-[#007D74]/10 text-[#007D74] border-l-2 border-[#007D74]'
                  : 'text-[#3D3D3A] hover:bg-[#FFFFFF] hover:text-[#191919]'
              }`}
            >
              {thread.title}
            </button>
          ))}
        </div>
        <div className="p-2 border-t border-[#525250]">
          <button
            onClick={onNewChat}
            className="w-full flex items-center justify-center gap-2 text-sm p-2 text-[#007D74] hover:bg-[#007D74]/10 transition-colors uppercase font-mono tracking-wider border border-transparent hover:border-[#007D74]"
          >
            <PlusCircle size={16} /> New Chat
          </button>
        </div>
      </div>
    </>
  );
}
