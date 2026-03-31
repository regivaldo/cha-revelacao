import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/config/firebase";
import { useGetBets } from "@/api/use-get-bets";
import { useQueryClient } from "@tanstack/react-query";
import type { Bet } from "@/types";

function BetRow({ bet }: { bet: Bet }) {
  const queryClient = useQueryClient();

  const confirmPayment = async () => {
    await updateDoc(doc(db, "bets", bet.id), {
      status: "paid",
      paidAt: serverTimestamp(),
    });
    queryClient.invalidateQueries({ queryKey: ["bets"] });
  };

  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 px-4 text-sm">{bet.userName}</td>
      <td className="py-3 px-4 text-sm">
        <span
          className={`font-medium ${bet.option === "alice" ? "text-pink-600" : "text-blue-600"}`}
        >
          {bet.option === "alice" ? "Alice" : "Lucas"}
        </span>
      </td>
      <td className="py-3 px-4 text-sm">R$ {bet.amount.toFixed(2)}</td>
      <td className="py-3 px-4 text-sm">
        {bet.status === "paid" ? (
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
            Pago
          </span>
        ) : (
          <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-medium">
            Pendente
          </span>
        )}
      </td>
      <td className="py-3 px-4 text-sm">
        {bet.status === "pending" && (
          <button
            onClick={confirmPayment}
            className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded-lg cursor-pointer transition-colors"
          >
            Confirmar
          </button>
        )}
      </td>
    </tr>
  );
}

interface AdminPanelProps {
  onClose: () => void;
}

export function AdminPanel({ onClose }: AdminPanelProps) {
  const { data: bets = [], isLoading } = useGetBets();

  const totalAlice = bets
    .filter((b) => b.option === "alice" && b.status === "paid")
    .reduce((acc, b) => acc + b.amount, 0);
  const totalLucas = bets
    .filter((b) => b.option === "lucas" && b.status === "paid")
    .reduce((acc, b) => acc + b.amount, 0);
  const countAlice = bets.filter(
    (b) => b.option === "alice" && b.status === "paid",
  ).length;
  const countLucas = bets.filter(
    (b) => b.option === "lucas" && b.status === "paid",
  ).length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-auto">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Painel Admin</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-pink-50 rounded-xl p-4 text-center">
            <p className="text-sm text-pink-600 font-medium">Alice</p>
            <p className="text-2xl font-bold text-pink-700">
              R$ {totalAlice.toFixed(2)}
            </p>
            <p className="text-xs text-pink-400">{countAlice} apostas pagas</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-sm text-blue-600 font-medium">Lucas</p>
            <p className="text-2xl font-bold text-blue-700">
              R$ {totalLucas.toFixed(2)}
            </p>
            <p className="text-xs text-blue-400">{countLucas} apostas pagas</p>
          </div>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-400 py-8">Carregando...</p>
        ) : bets.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            Nenhuma aposta ainda
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                    Nome
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                    Aposta
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                    Valor
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                    Acao
                  </th>
                </tr>
              </thead>
              <tbody>
                {bets.map((bet) => (
                  <BetRow key={bet.id} bet={bet} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
