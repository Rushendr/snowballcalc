import { useMemo } from "react";
import type {
  Debt,
  MonthlySnapshot,
  SimulationResult,
  Strategy,
  Windfall,
} from "../types/debt";

function runSimulation(
  debts: Debt[],
  extraPayment: number,
  strategy: Strategy,
  windfall: Windfall | null,
): { months: number; totalInterestPaid: number; snapshots: MonthlySnapshot[] } {
  if (debts.length === 0) {
    return { months: 0, totalInterestPaid: 0, snapshots: [] };
  }

  // Sort by strategy
  const sorted = [...debts].sort((a, b) =>
    strategy === "snowball" ? a.balance - b.balance : b.rate - a.rate,
  );

  // Clone balances
  const balances: Record<string, number> = {};
  for (const d of sorted) {
    balances[d.id] = d.balance;
  }

  let snowballPool = extraPayment;
  let totalInterest = 0;
  let month = 0;
  const snapshots: MonthlySnapshot[] = [];

  while (Object.values(balances).some((b) => b > 0) && month < 600) {
    month++;

    // Apply windfall
    if (windfall && windfall.amount > 0 && month === windfall.month) {
      let wfRemaining = windfall.amount;
      for (const d of sorted) {
        if (balances[d.id] > 0) {
          const pay = Math.min(wfRemaining, balances[d.id]);
          balances[d.id] -= pay;
          wfRemaining -= pay;
          if (wfRemaining <= 0) break;
        }
      }
    }

    // Step 1: Apply monthly interest to each active debt
    for (const d of sorted) {
      if (balances[d.id] > 0) {
        const interest = balances[d.id] * (d.rate / 100 / 12);
        totalInterest += interest;
        balances[d.id] += interest;
      }
    }

    // Step 2: Pay minimums on all debts (except first active which gets snowball)
    let available = snowballPool;

    for (let i = 0; i < sorted.length; i++) {
      const d = sorted[i];
      if (balances[d.id] <= 0) continue;

      // First active debt gets snowball + minimum
      const isFirst = sorted.slice(0, i).every((pd) => balances[pd.id] <= 0);
      const payment = isFirst ? d.min + available : d.min;

      if (isFirst) {
        // Apply full available to first active debt
        const actualPayment = Math.min(d.min + available, balances[d.id]);
        const leftover = d.min + available - actualPayment;
        balances[d.id] -= actualPayment;
        available = leftover > 0 ? leftover : 0;
      } else {
        const actualPayment = Math.min(payment, balances[d.id]);
        balances[d.id] -= actualPayment;
      }

      if (balances[d.id] <= 0) {
        balances[d.id] = 0;
        // Roll over this debt's minimum to snowball pool for next month
        snowballPool += d.min;
      }
    }

    // Sample every 3 months for chart performance
    if (month % 3 === 0 || month === 1) {
      const snap: MonthlySnapshot = {
        month,
        debts: { ...balances },
        totalBalance: Object.values(balances).reduce((s, b) => s + b, 0),
      };
      snapshots.push(snap);
    }
  }

  // Ensure final zero snapshot
  if (
    snapshots.length === 0 ||
    snapshots[snapshots.length - 1].totalBalance > 0
  ) {
    snapshots.push({
      month,
      debts: Object.fromEntries(sorted.map((d) => [d.id, 0])),
      totalBalance: 0,
    });
  }

  return { months: month, totalInterestPaid: totalInterest, snapshots };
}

function runMinimumsOnly(debts: Debt[]): number {
  if (debts.length === 0) return 0;

  const balances: Record<string, number> = {};
  for (const d of debts) {
    balances[d.id] = d.balance;
  }

  let totalInterest = 0;
  let month = 0;

  while (Object.values(balances).some((b) => b > 0) && month < 600) {
    month++;
    for (const d of debts) {
      if (balances[d.id] > 0) {
        const interest = balances[d.id] * (d.rate / 100 / 12);
        totalInterest += interest;
        balances[d.id] += interest;
        const payment = Math.min(d.min, balances[d.id]);
        balances[d.id] -= payment;
        if (balances[d.id] < 0.01) balances[d.id] = 0;
      }
    }
  }

  return totalInterest;
}

export function useDebtCalculations(
  debts: Debt[],
  extraPayment: number,
  strategy: Strategy,
  windfall: Windfall | null,
): SimulationResult | null {
  return useMemo(() => {
    if (debts.length === 0) return null;

    const totalOriginalBalance = debts.reduce((s, d) => s + d.balance, 0);
    const { months, totalInterestPaid, snapshots } = runSimulation(
      debts,
      extraPayment,
      strategy,
      windfall,
    );
    const minimumsOnlyInterest = runMinimumsOnly(debts);

    const freedomDate = new Date();
    freedomDate.setMonth(freedomDate.getMonth() + months);

    return {
      months,
      freedomDate,
      totalInterestPaid,
      minimumsOnlyInterest,
      totalOriginalBalance,
      monthlySnapshots: snapshots,
    };
  }, [debts, extraPayment, strategy, windfall]);
}
