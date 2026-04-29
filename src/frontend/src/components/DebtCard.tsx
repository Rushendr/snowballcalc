import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import type { Debt } from "../types/debt";

interface DebtCardProps {
  debt: Debt;
  index: number;
  onDelete: (id: string) => void;
}

export function DebtCard({ debt, index, onDelete }: DebtCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: debt.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const formatCurrency = (n: number) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-ocid={`debt_list.item.${index + 1}`}
      className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3 transition-smooth shadow-xs hover:shadow-card"
    >
      {/* Drag Handle */}
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
        className="text-muted-foreground hover:text-primary cursor-grab active:cursor-grabbing p-1 rounded-lg hover:bg-muted transition-smooth"
      >
        <GripVertical className="h-5 w-5" />
      </button>

      {/* Step Badge + Info */}
      <div className="flex-1 min-w-0">
        <span className="text-xs font-bold text-primary uppercase tracking-wide">
          Step {index + 1}
        </span>
        <h4 className="font-bold text-foreground text-base truncate">
          {debt.name}
        </h4>
        <p className="text-sm text-muted-foreground">
          {formatCurrency(debt.balance)} at {debt.rate}% APR
        </p>
      </div>

      {/* Payment Info */}
      <div className="text-right shrink-0">
        <p className="text-xs font-semibold text-muted-foreground">Min/month</p>
        <p className="font-bold text-foreground">{formatCurrency(debt.min)}</p>
      </div>

      {/* Delete */}
      <button
        type="button"
        onClick={() => onDelete(debt.id)}
        aria-label={`Delete ${debt.name}`}
        data-ocid={`debt_list.delete_button.${index + 1}`}
        className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
