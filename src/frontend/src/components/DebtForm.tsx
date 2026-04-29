import { useState } from "react";
import type { Debt, Strategy, Windfall } from "../types/debt";

interface DebtFormProps {
  extraPayment: number;
  strategy: Strategy;
  windfall: Windfall | null;
  onAddDebt: (debt: Debt) => void;
  onExtraPaymentChange: (val: number) => void;
  onStrategyChange: (s: Strategy) => void;
  onWindfallChange: (w: Windfall | null) => void;
}

export function DebtForm({
  extraPayment,
  strategy,
  windfall,
  onAddDebt,
  onExtraPaymentChange,
  onStrategyChange,
  onWindfallChange,
}: DebtFormProps) {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [min, setMin] = useState("");
  const [wfAmount, setWfAmount] = useState(
    windfall ? String(windfall.amount) : "",
  );
  const [wfMonth, setWfMonth] = useState(
    windfall ? String(windfall.month) : "3",
  );
  const [errors, setErrors] = useState<string[]>([]);

  function handleAdd() {
    const errs: string[] = [];
    if (!name.trim()) errs.push("Debt name is required.");
    if (!balance || Number(balance) <= 0)
      errs.push("Balance must be greater than 0.");
    if (!min || Number(min) <= 0)
      errs.push("Minimum payment must be greater than 0.");
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    onAddDebt({
      id: crypto.randomUUID(),
      name: name.trim(),
      balance: Number(balance),
      rate: Number(rate) || 0,
      min: Number(min),
    });
    setName("");
    setBalance("");
    setRate("");
    setMin("");
    setErrors([]);
  }

  function handleWindfallApply() {
    const amt = Number(wfAmount);
    const mo = Number(wfMonth);
    if (amt > 0 && mo > 0) {
      onWindfallChange({ amount: amt, month: mo });
    }
  }

  function handleWindfallClear() {
    setWfAmount("");
    setWfMonth("3");
    onWindfallChange(null);
  }

  return (
    <div className="space-y-5">
      {/* Add Debt Card */}
      <div className="bg-card border border-border rounded-3xl shadow-xs p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Add New Debt</h2>
        <div className="space-y-3">
          {errors.length > 0 && (
            <div
              data-ocid="debt_form.error_state"
              className="bg-destructive/10 border border-destructive/30 rounded-xl p-3 text-sm text-destructive space-y-1"
            >
              {errors.map((e) => (
                <p key={e}>{e}</p>
              ))}
            </div>
          )}
          <input
            type="text"
            id="debt-name"
            placeholder="Name (e.g. Credit Card)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-ocid="debt_form.name.input"
            className="input-field w-full text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Balance ($)"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              data-ocid="debt_form.balance.input"
              className="input-field text-sm"
              min="0"
            />
            <input
              type="number"
              placeholder="APR (%)"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              data-ocid="debt_form.rate.input"
              className="input-field text-sm"
              min="0"
              step="0.01"
            />
          </div>
          <input
            type="number"
            placeholder="Min. Monthly Payment ($)"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            data-ocid="debt_form.min.input"
            className="input-field w-full text-sm"
            min="0"
          />
          <button
            type="button"
            onClick={handleAdd}
            data-ocid="debt_form.add_button"
            className="btn-primary w-full text-sm"
          >
            + Add to List
          </button>
        </div>
      </div>

      {/* Strategy Toggle */}
      <div className="bg-card border border-border rounded-3xl shadow-xs p-5">
        <h3 className="text-sm font-bold text-foreground mb-3">
          Payoff Strategy
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onStrategyChange("snowball")}
            data-ocid="strategy.snowball.toggle"
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-smooth border ${
              strategy === "snowball"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:bg-muted/80"
            }`}
          >
            ❄️ Snowball
          </button>
          <button
            type="button"
            onClick={() => onStrategyChange("avalanche")}
            data-ocid="strategy.avalanche.toggle"
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-smooth border ${
              strategy === "avalanche"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:bg-muted/80"
            }`}
          >
            🏔️ Avalanche
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {strategy === "snowball"
            ? "Attack smallest balance first for quick wins."
            : "Attack highest interest rate first to minimize total cost."}
        </p>
      </div>

      {/* Snowball Amount */}
      <div className="rounded-3xl p-6 bg-blue-900">
        <label
          htmlFor="extra-payment"
          className="block text-xs font-bold uppercase mb-2 text-blue-300"
        >
          Extra Monthly Snowball ($)
        </label>
        <input
          id="extra-payment"
          type="number"
          value={extraPayment}
          onChange={(e) => onExtraPaymentChange(Number(e.target.value) || 0)}
          data-ocid="extra_payment.input"
          className="w-full rounded-2xl p-4 text-2xl font-extrabold outline-none focus:ring-2 focus:ring-blue-400 transition-smooth bg-blue-800 text-white border-none"
          min="0"
        />
        <p className="text-xs mt-3 text-blue-300">
          Extra cash added to your first-priority debt every month.
        </p>
      </div>

      {/* Windfall */}
      <div className="bg-card border border-border rounded-3xl shadow-xs p-5">
        <h3 className="text-sm font-bold text-foreground mb-3">
          💰 One-Time Windfall
        </h3>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Amount ($)"
              value={wfAmount}
              onChange={(e) => setWfAmount(e.target.value)}
              data-ocid="windfall.amount.input"
              className="input-field text-sm"
              min="0"
            />
            <input
              type="number"
              placeholder="In month #"
              value={wfMonth}
              onChange={(e) => setWfMonth(e.target.value)}
              data-ocid="windfall.month.input"
              className="input-field text-sm"
              min="1"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleWindfallApply}
              data-ocid="windfall.apply_button"
              className="btn-secondary flex-1 text-sm"
            >
              Apply Windfall
            </button>
            {windfall && (
              <button
                type="button"
                onClick={handleWindfallClear}
                data-ocid="windfall.clear_button"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-destructive hover:bg-destructive/10 transition-smooth border border-destructive/20"
              >
                Clear
              </button>
            )}
          </div>
          {windfall && (
            <p className="text-xs text-primary font-medium">
              ✓ ${windfall.amount.toLocaleString()} applied in month{" "}
              {windfall.month}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
