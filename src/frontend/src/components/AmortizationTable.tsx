import { useState } from "react";
import type { Debt, MonthlySnapshot } from "../types/debt";

interface AmortizationTableProps {
  snapshots: MonthlySnapshot[];
  debts: Debt[];
}

const fmt = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

export function AmortizationTable({
  snapshots,
  debts,
}: AmortizationTableProps) {
  const [show, setShow] = useState(false);
  const [showAll, setShowAll] = useState(false);

  if (snapshots.length === 0) return null;

  const displayRows = showAll ? snapshots : snapshots.slice(0, 8);

  return (
    <div className="bg-card border border-border rounded-3xl shadow-xs overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h3 className="font-bold text-foreground">📋 Amortization Schedule</h3>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          data-ocid="amortization.toggle_button"
          className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          {show ? "Hide" : "Show"} Table
        </button>
      </div>

      {show && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40">
                <tr>
                  <th className="text-left px-4 py-3 font-bold text-muted-foreground text-xs uppercase tracking-wide">
                    Month
                  </th>
                  {debts.map((d) => (
                    <th
                      key={d.id}
                      className="text-right px-4 py-3 font-bold text-muted-foreground text-xs uppercase tracking-wide whitespace-nowrap"
                    >
                      {d.name}
                    </th>
                  ))}
                  <th className="text-right px-4 py-3 font-bold text-muted-foreground text-xs uppercase tracking-wide">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayRows.map((snap, i) => (
                  <tr
                    key={snap.month}
                    data-ocid={`amortization.row.${i + 1}`}
                    className="border-t border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {snap.month}
                    </td>
                    {debts.map((d) => (
                      <td
                        key={d.id}
                        className="px-4 py-3 text-right text-muted-foreground"
                      >
                        {(snap.debts[d.id] ?? 0) > 0 ? (
                          fmt(snap.debts[d.id])
                        ) : (
                          <span className="text-emerald-600 font-bold">
                            ✓ Paid
                          </span>
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right font-bold text-foreground">
                      {fmt(snap.totalBalance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {snapshots.length > 8 && (
            <div className="px-6 py-4 border-t border-border">
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                data-ocid="amortization.show_more_button"
                className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                {showAll
                  ? "Show Less"
                  : `Show All ${snapshots.length} months \u2192`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
