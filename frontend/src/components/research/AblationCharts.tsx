"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AblationRow, SiameseComparisonRow } from "@/types/portfolio";

export function EmbraceAblationChart({ rows }: { rows: AblationRow[] }) {
  const data = rows.map((r) => ({
    name: r.config.replace(" (EMBRACE-MTL)", ""),
    Dice: r.dice,
    IoU: r.iou,
    SymBalAcc: r.symBalAcc,
    QWK: r.qwk,
  }));

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h4 className="text-sm font-semibold text-foreground">
        EMBRACE-MTL Ablation Comparison (EXP1–EXP6)
      </h4>
      <p className="mt-1 text-xs text-muted">
        Measured on the identical 80/10/10 split (n=914 test; EXP5 reported per-hospital TCVGH/CSMUH).
        Missing bars denote metrics marked NA in the thesis ablation summary.
      </p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <YAxis domain={[0.5, 1.0]} tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0d1424",
                borderColor: "#1e293b",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#f1f5f9",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="Dice" name="Seg. Dice" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="IoU" name="Seg. IoU" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            <Bar dataKey="SymBalAcc" name="Sym. Bal. Acc" fill="#818cf8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="QWK" name="Sym. QWK" fill="#a78bfa" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function SiameseComparisonChart({ rows }: { rows: SiameseComparisonRow[] }) {
  const data = rows.map((r) => ({
    name: r.configuration.replace("EXP", "E"),
    Dice: r.dice,
    IoU: r.iou,
  }));

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h4 className="text-sm font-semibold text-foreground">
        SiameseCV Development Architecture Comparison
      </h4>
      <p className="mt-1 text-xs text-muted">
        Development-evaluation overlap metrics (Dice &amp; IoU) across comparative designs.
      </p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 10 }}
              interval={0}
              angle={-15}
              textAnchor="end"
            />
            <YAxis domain={[0.45, 0.8]} tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0d1424",
                borderColor: "#1e293b",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#f1f5f9",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="Dice" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="IoU" fill="#818cf8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
