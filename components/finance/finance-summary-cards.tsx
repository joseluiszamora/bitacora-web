"use client";

import { TrendingUp, TrendingDown, Wallet, BarChart3 } from "lucide-react";
import type { FinanceRecord } from "@/lib/types/finance";

interface Props {
  records: FinanceRecord[];
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function FinanceSummaryCards({ records }: Props) {
  const totalIncome = records
    .filter((r) => r.type === "INCOME")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  const totalExpense = records
    .filter((r) => r.type === "EXPENSE")
    .reduce((sum, r) => sum + Number(r.amount), 0);

  const balance = totalIncome - totalExpense;

  const cards = [
    {
      label: "Ingresos Totales",
      value: `Bs. ${formatCurrency(totalIncome)}`,
      icon: TrendingUp,
      color: "text-[#15803D]",
      bg: "bg-green-50 dark:bg-green-900/20",
      iconBg: "bg-green-100 dark:bg-green-900/30",
    },
    {
      label: "Egresos Totales",
      value: `Bs. ${formatCurrency(totalExpense)}`,
      icon: TrendingDown,
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-50 dark:bg-red-900/20",
      iconBg: "bg-red-100 dark:bg-red-900/30",
    },
    {
      label: "Balance",
      value: `Bs. ${formatCurrency(Math.abs(balance))}`,
      icon: Wallet,
      color: balance >= 0 ? "text-[#15803D]" : "text-red-600 dark:text-red-400",
      bg:
        balance >= 0
          ? "bg-green-50 dark:bg-green-900/20"
          : "bg-red-50 dark:bg-red-900/20",
      iconBg:
        balance >= 0
          ? "bg-green-100 dark:bg-green-900/30"
          : "bg-red-100 dark:bg-red-900/30",
      prefix: balance < 0 ? "- " : "",
    },
    {
      label: "Total Registros",
      value: records.length.toString(),
      icon: BarChart3,
      color: "text-[#1E5A9E] dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-900/20",
      iconBg: "bg-blue-100 dark:bg-blue-900/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-[15px] border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#1E293B]"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-[15px] ${card.iconBg}`}
              >
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#475569] dark:text-gray-400">
                  {card.label}
                </p>
                <p className={`text-lg font-bold ${card.color}`}>
                  {"prefix" in card ? card.prefix : ""}
                  {card.value}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
