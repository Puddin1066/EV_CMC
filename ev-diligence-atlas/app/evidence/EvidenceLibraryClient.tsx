"use client";

import { useState } from "react";
import { EvidenceCard } from "@/components/EvidenceCard";
import { searchEvidence } from "@/lib/filters";
import type { Evidence } from "@/lib/types";

export function EvidenceLibraryClient({ evidence }: { evidence: Evidence[] }) {
  const [query, setQuery] = useState("");

  const filtered = searchEvidence(evidence, query);

  return (
    <div>
      <input
        type="search"
        placeholder="Search title, authors, excerpt…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 w-full max-w-md rounded-lg border border-slate-300 px-4 py-2 text-sm"
      />
      <p className="mb-4 text-sm text-slate-500">
        {filtered.length} of {evidence.length} sources
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((e) => (
          <EvidenceCard key={e.id} evidence={e} />
        ))}
      </div>
    </div>
  );
}
