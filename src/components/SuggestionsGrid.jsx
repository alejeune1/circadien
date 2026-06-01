import SuggestionCard from './SuggestionCard.jsx';

export default function SuggestionsGrid({ suggestions, mode }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2">
      {suggestions.map((suggestion) => (
        <SuggestionCard key={suggestion.cycles} suggestion={suggestion} mode={mode} />
      ))}
    </section>
  );
}
