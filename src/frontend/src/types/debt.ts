export interface Debt {
  id: string;
  name: string;
  balance: number;
  rate: number;
  min: number;
}

export interface MonthlySnapshot {
  month: number;
  debts: Record<string, number>;
  totalBalance: number;
}

export interface SimulationResult {
  months: number;
  freedomDate: Date;
  totalInterestPaid: number;
  minimumsOnlyInterest: number;
  totalOriginalBalance: number;
  monthlySnapshots: MonthlySnapshot[];
}

export type Strategy = "snowball" | "avalanche";

export interface Windfall {
  amount: number;
  month: number;
}
