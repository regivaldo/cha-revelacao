import { useState } from "react";
import type { BetOption } from "@/types";

interface BetAmountModalProps {
  option: BetOption;
  onConfirm: (amount: number) => void;
  onClose: () => void;
  isLoading: boolean;
}

export function BetAmountModal({
  option,
  onConfirm,
  onClose,
  isLoading,
}: BetAmountModalProps) {
  const [amount, setAmount] = useState("10");
  const label = option === "alice" ? "Alice" : "Lucas";
  const colorClass = option === "alice" ? "text-pink-600" : "text-blue-600";
  const btnClass =
    option === "alice"
      ? "bg-pink-500 hover:bg-pink-600"
      : "bg-blue-500 hover:bg-blue-600";

  const numericAmount = parseFloat(amount.replace(",", "."));
  const isValid = !isNaN(numericAmount) && numericAmount >= 10;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        <h2 className="text-xl font-bold text-gray-800 mb-1">
          Apostar em <span className={colorClass}>{label}</span>
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Escolha o valor da sua aposta
        </p>

        <div className="relative mb-2">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
            R$
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-lg font-medium focus:outline-none focus:border-gray-400 transition-colors"
            placeholder="10,00"
            autoFocus
          />
        </div>
        <p className="text-xs text-gray-400 mb-6">Valor minimo: R$ 10,00</p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={() => isValid && onConfirm(numericAmount)}
            disabled={!isValid || isLoading}
            className={`flex-1 py-3 rounded-xl text-white font-medium transition-colors cursor-pointer disabled:opacity-50 ${btnClass}`}
          >
            {isLoading ? "Gerando..." : "Confirmar"}
          </button>
        </div>
      </div>
    </div>
  );
}
