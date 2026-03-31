import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { useAuthStore } from "@/stores/auth-store";
import { generatePixPayload, generateTxId } from "@/lib/pix";
import type { BetOption } from "@/types";

interface CreateBetParams {
  option: BetOption;
  amount: number;
}

interface CreateBetResult {
  betId: string;
  pixPayload: string;
  txid: string;
}

export function useCreateBet() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  return useMutation({
    mutationFn: async ({
      option,
      amount,
    }: CreateBetParams): Promise<CreateBetResult> => {
      if (!user) throw new Error("Usuário não autenticado");
      if (amount < 10) throw new Error("Valor mínimo é R$ 10,00");

      const txid = generateTxId();
      const pixPayload = generatePixPayload(amount, txid);

      const docRef = await addDoc(collection(db, "bets"), {
        userId: user.uid,
        userName: user.displayName ?? "Anônimo",
        userEmail: user.email ?? "",
        userPhoto: user.photoURL ?? "",
        option,
        amount,
        status: "pending",
        txid,
        pixPayload,
        createdAt: serverTimestamp(),
      });

      return { betId: docRef.id, pixPayload, txid };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bets"] });
    },
  });
}
