type Props = {
  examples: readonly string[];
  onPick: (value: string) => void;
  disabled?: boolean;
};

export function ExampleChips({ examples, onPick, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {examples.map((ex) => (
        <button
          key={ex}
          type="button"
          disabled={disabled}
          onClick={() => onPick(ex)}
          className="rounded-full border border-amber-900/25 bg-white/75 px-3 py-1.5 text-xs font-medium text-zinc-800 shadow-sm transition hover:bg-amber-50 disabled:opacity-45"
        >
          {ex}
        </button>
      ))}
    </div>
  );
}
