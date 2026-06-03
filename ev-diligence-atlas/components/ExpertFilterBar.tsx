"use client";

interface ExpertFilterBarProps {
  categories: string[];
  selected: string | null;
  onSelect: (c: string | null) => void;
}

export function ExpertFilterBar({ categories, selected, onSelect }: ExpertFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={`rounded-full px-3 py-1 text-sm ${
          selected === null ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"
        }`}
      >
        All
      </button>
      {categories.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onSelect(c)}
          className={`rounded-full px-3 py-1 text-sm ${
            selected === c ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
