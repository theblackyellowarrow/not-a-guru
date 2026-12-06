export default function EnterButton({ onClick, label = 'Enter', disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center justify-center h-14 px-12 rounded-full bg-[#191919] text-white text-sm uppercase font-semibold tracking-[0.2em] hover:brightness-110 focus:outline-none disabled:opacity-50 transition-all"
    >
      {label}
    </button>
  );
}
