"use client";

import { useState } from "react";
import { buildExpertOutreach } from "@/lib/exportExpertPacket";
import { downloadTextFile } from "@/lib/download";
import { expertsUrl } from "@/lib/shareLinks";
import { ShareLinkButton } from "./ShareLinkButton";
import type { Expert } from "@/lib/types";

export function ReviewRequestGenerator({ expert }: { expert: Expert }) {
  const [copied, setCopied] = useState(false);
  const packet = buildExpertOutreach(expert);

  const copy = async () => {
    await navigator.clipboard.writeText(packet.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPacket = () => {
    const slug = expert.id;
    downloadTextFile(`ev-expert-packet-${slug}.md`, packet.markdown);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <pre className="max-h-48 overflow-auto whitespace-pre-wrap text-xs text-slate-700">
        {packet.body}
      </pre>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          className="rounded bg-blue-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-800"
        >
          {copied ? "Copied" : "Copy outreach text"}
        </button>
        <button
          type="button"
          onClick={downloadPacket}
          className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Download packet (.md)
        </button>
        <ShareLinkButton url={expertsUrl(expert.id)} label="Share expert link" />
      </div>
    </div>
  );
}
