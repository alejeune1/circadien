const modes = [
  { value: 'wake', label: 'R\u00e9veil' },
  { value: 'bed', label: 'Coucher' },
];

export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
      {modes.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            mode === item.value
              ? 'bg-cream text-night-950 shadow-sm'
              : 'text-cream/70 hover:text-cream'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
