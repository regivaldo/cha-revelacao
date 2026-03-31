import { useState } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { useCreateBet } from "@/api/use-create-bet";
import { BetOptionCard } from "@/components/bet-option";
import { BetAmountModal } from "@/components/bet-amount-modal";
import { PixQrcodeModal } from "@/components/pix-qrcode-modal";
import { AdminPanel } from "@/components/admin-panel";
import { toast } from "react-toastify";
import type { BetOption } from "@/types";

export function BetScreen() {
  const { user, signOut } = useAuthStore();
  const createBet = useCreateBet();

  const [selectedOption, setSelectedOption] = useState<BetOption | null>(null);
  const [pixData, setPixData] = useState<{
    payload: string;
    amount: number;
  } | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  const handleSelectOption = (option: BetOption) => {
    setSelectedOption(option);
  };

  const handleConfirmBet = (amount: number) => {
    if (!selectedOption) return;
    createBet.mutate(
      { option: selectedOption, amount },
      {
        onSuccess: (data) => {
          setSelectedOption(null);
          setPixData({ payload: data.pixPayload, amount });
          toast.success("Aposta registrada! Faca o pagamento via PIX.");
        },
        onError: () => {
          toast.error("Erro ao criar aposta. Tente novamente.");
        },
      },
    );
  };

  return (
    <div className="min-h-screen p-4">
      <header className="max-w-2xl mx-auto flex items-center justify-between py-4 mb-8">
        <div className="flex items-center gap-3">
          {user?.photoURL && (
            <img
              src={user.photoURL}
              alt=""
              className="w-10 h-10 rounded-full"
            />
          )}
          <span className="text-sm text-gray-600 font-medium">
            {user?.displayName}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAdmin(true)}
            className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer px-3 py-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            Admin
          </button>
          <button
            onClick={signOut}
            className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer px-3 py-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto text-center">
        <div className="mb-10">
          <span className="text-5xl">👶</span>
          <h1 className="text-3xl font-bold text-gray-800 mt-2">
            Quem vai chegar?
          </h1>
          <p className="text-gray-500 mt-2">
            Faca sua aposta no sexo do bebe!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto">
          <BetOptionCard option="alice" onSelect={handleSelectOption} />
          <BetOptionCard option="lucas" onSelect={handleSelectOption} />
        </div>
      </main>

      {selectedOption && (
        <BetAmountModal
          option={selectedOption}
          onConfirm={handleConfirmBet}
          onClose={() => setSelectedOption(null)}
          isLoading={createBet.isPending}
        />
      )}

      {pixData && (
        <PixQrcodeModal
          pixPayload={pixData.payload}
          amount={pixData.amount}
          onClose={() => setPixData(null)}
        />
      )}

      {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
    </div>
  );
}
