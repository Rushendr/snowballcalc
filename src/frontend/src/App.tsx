import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useCallback, useEffect, useState } from "react";

import { AdBanner } from "./components/AdBanner";
import { AmortizationTable } from "./components/AmortizationTable";
import { Charts } from "./components/Charts";
import { DebtCard } from "./components/DebtCard";
import { DebtForm } from "./components/DebtForm";
import { Footer } from "./components/Footer";
import { NavBar } from "./components/NavBar";
import { useDebtCalculations } from "./hooks/useDebtCalculations";
import type { Debt, Strategy, Windfall } from "./types/debt";

const STORAGE_KEY = "snowball_calc_v1";

const SAMPLE_DEBTS: Debt[] = [
  { id: "1", name: "Visa Card", balance: 1200, rate: 22, min: 35 },
  { id: "2", name: "Car Loan", balance: 8500, rate: 5, min: 210 },
  { id: "3", name: "Student Loan", balance: 15000, rate: 6.5, min: 180 },
];

interface StoredState {
  debts: Debt[];
  extraPayment: number;
  strategy: Strategy;
}

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as StoredState;
  } catch {
    /* ignore */
  }
  return { debts: SAMPLE_DEBTS, extraPayment: 200, strategy: "snowball" };
}

const fmt = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

export default function App() {
  const initial = loadState();
  const [debts, setDebts] = useState<Debt[]>(initial.debts);
  const [extraPayment, setExtraPayment] = useState(initial.extraPayment);
  const [strategy, setStrategy] = useState<Strategy>(initial.strategy);
  const [windfall, setWindfall] = useState<Windfall | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ debts, extraPayment, strategy }),
    );
  }, [debts, extraPayment, strategy]);

  const simulation = useDebtCalculations(
    debts,
    extraPayment,
    strategy,
    windfall,
  );

  const addDebt = useCallback((debt: Debt) => {
    setDebts((prev) => [...prev, debt]);
  }, []);

  const deleteDebt = useCallback((id: string) => {
    setDebts((prev) => prev.filter((d) => d.id !== id));
  }, []);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setDebts((prev) => {
        const oldIdx = prev.findIndex((d) => d.id === active.id);
        const newIdx = prev.findIndex((d) => d.id === over.id);
        return arrayMove(prev, oldIdx, newIdx);
      });
    }
  }

  const totalOriginalBalance = debts.reduce((s, d) => s + d.balance, 0);
  const totalPaid = simulation
    ? Math.max(
        0,
        totalOriginalBalance -
          (simulation.monthlySnapshots.at(-1)?.totalBalance ?? 0),
      )
    : 0;
  const progressPct =
    totalOriginalBalance > 0
      ? Math.min(100, (totalPaid / totalOriginalBalance) * 100)
      : 0;
  const interestSavings = simulation
    ? Math.max(
        0,
        simulation.minimumsOnlyInterest - simulation.totalInterestPaid,
      )
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />

      {/* Top Ad Banner */}
      <AdBanner position="top" />

      {/* Main Content */}
      <main className="flex-1 pb-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-1">
            <DebtForm
              extraPayment={extraPayment}
              strategy={strategy}
              windfall={windfall}
              onAddDebt={addDebt}
              onExtraPaymentChange={setExtraPayment}
              onStrategyChange={setStrategy}
              onWindfallChange={setWindfall}
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                data-ocid="freedom_date.card"
                className="bg-card border border-border rounded-3xl shadow-xs p-6 text-center"
              >
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                  🗓 Debt-Free Date
                </p>
                <p className="text-3xl font-extrabold text-primary leading-tight">
                  {simulation
                    ? simulation.freedomDate.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })
                    : "—"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {simulation
                    ? `${simulation.months} months away`
                    : "Add debts to calculate"}
                </p>
              </div>
              <div
                data-ocid="total_interest.card"
                className="bg-card border border-border rounded-3xl shadow-xs p-6 text-center"
              >
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                  💸 Total Interest Cost
                </p>
                <p className="text-3xl font-extrabold text-foreground leading-tight">
                  {simulation ? fmt(simulation.totalInterestPaid) : "$0"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  with {strategy} strategy
                </p>
              </div>
            </div>

            {/* Interest Savings Callout */}
            {simulation && interestSavings > 0 && (
              <div
                data-ocid="interest_savings.card"
                className="rounded-3xl p-5 border bg-emerald-50 border-emerald-200"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🎉</div>
                  <div>
                    <p className="font-bold text-foreground text-base">
                      You're saving{" "}
                      <span className="text-emerald-700 font-extrabold">
                        {fmt(interestSavings)}
                      </span>{" "}
                      in interest!
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Compared to paying minimums only (
                      {fmt(simulation.minimumsOnlyInterest)} total interest)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Bar */}
            {debts.length > 0 && (
              <div className="bg-card border border-border rounded-3xl shadow-xs p-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-foreground">
                    Total Debt Progress
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {progressPct.toFixed(1)}% paid
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-700"
                    style={{ width: `${progressPct}%` }}
                    data-ocid="debt_progress.bar"
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-muted-foreground">
                    {fmt(totalPaid)} paid
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {fmt(totalOriginalBalance)} total
                  </span>
                </div>
              </div>
            )}

            {/* Debt List */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                  Your Snowball Order
                </h3>
                <span className="text-xs text-muted-foreground">
                  {debts.length} debt{debts.length !== 1 ? "s" : ""}
                </span>
              </div>

              {debts.length === 0 ? (
                <div
                  data-ocid="debt_list.empty_state"
                  className="bg-card border border-dashed border-border rounded-3xl p-10 text-center"
                >
                  <p className="text-4xl mb-3">💳</p>
                  <p className="font-bold text-foreground">
                    No debts added yet
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add your first debt using the form to get started.
                  </p>
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={debts.map((d) => d.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div data-ocid="debt_list.list" className="space-y-3">
                      {debts.map((debt, idx) => (
                        <DebtCard
                          key={debt.id}
                          debt={debt}
                          index={idx}
                          onDelete={deleteDebt}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>

            {/* Charts */}
            {simulation && simulation.monthlySnapshots.length > 0 && (
              <Charts snapshots={simulation.monthlySnapshots} debts={debts} />
            )}

            {/* Amortization Table */}
            {simulation && (
              <AmortizationTable
                snapshots={simulation.monthlySnapshots}
                debts={debts}
              />
            )}
          </div>
        </div>
      </main>

      {/* Bottom Ad Banner */}
      <AdBanner position="bottom" />

      <Footer />
    </div>
  );
}
