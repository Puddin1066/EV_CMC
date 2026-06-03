import { EvidenceLibraryClient } from "./EvidenceLibraryClient";
import { PageHeader } from "@/components/PageHeader";
import { data } from "@/lib/data";

export default function EvidencePage() {
  return (
    <div>
      <PageHeader
        title="Evidence library"
        description="Searchable citations with linked URLs (DOI, FDA, SEC, ClinicalTrials.gov, PMC). All atlas facts trace to these sources."
      />
      <EvidenceLibraryClient evidence={data.evidence} />
    </div>
  );
}
