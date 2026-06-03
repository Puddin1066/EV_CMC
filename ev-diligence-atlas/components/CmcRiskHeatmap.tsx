"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Label,
} from "recharts";
import type { CmcRisk } from "@/lib/types";

export function CmcRiskHeatmap({ risks }: { risks: CmcRisk[] }) {
  const data = risks.map((r) => ({
    name: r.bottleneck,
    severity: r.severity,
    tractability: r.tractability,
    id: r.id,
    size: 120,
  }));

  const color = (severity: number, tractability: number) => {
    const risk = severity * (11 - tractability);
    if (risk > 60) return "#dc2626";
    if (risk > 40) return "#ea580c";
    return "#ca8a04";
  };

  return (
    <div className="h-80 min-h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 40 }}>
          <XAxis type="number" dataKey="tractability" domain={[0, 10]} name="Tractability">
            <Label value="Tractability (higher = easier to mitigate)" offset={-5} position="insideBottom" />
          </XAxis>
          <YAxis type="number" dataKey="severity" domain={[0, 10]} name="Severity">
            <Label value="Severity" angle={-90} position="insideLeft" />
          </YAxis>
          <ZAxis type="number" dataKey="size" range={[80, 400]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            content={({ payload }) => {
              if (!payload?.[0]) return null;
              const p = payload[0].payload as (typeof data)[0];
              return (
                <div className="rounded border bg-white p-2 text-xs shadow">
                  <p className="font-semibold">{p.name}</p>
                  <p>Severity: {p.severity}</p>
                  <p>Tractability: {p.tractability}</p>
                </div>
              );
            }}
          />
          <Scatter data={data}>
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={color(entry.severity, entry.tractability)}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
