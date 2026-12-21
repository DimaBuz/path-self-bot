import { guideSuggestions } from "../../data/guide";

interface GuideSuggestionsProps {
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
}

export function GuideSuggestions({
  onSelect,
  disabled = false,
}: GuideSuggestionsProps) {
  return (
    <div className="flex max-w-xl flex-wrap justify-center gap-2">
      {guideSuggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(suggestion)}
          className="rounded-full border border-line bg-paper/55 px-4 py-2 text-xs font-medium text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-paper hover:text-ink disabled:pointer-events-none disabled:opacity-50"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
