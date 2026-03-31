import { useQuery } from "@tanstack/react-query";
import {
  collection,
  query,
  orderBy,
  getDocs,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import type { Bet } from "@/types";

export function useGetBets() {
  return useQuery({
    queryKey: ["bets"],
    queryFn: async (): Promise<Bet[]> => {
      const q = query(collection(db, "bets"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as Bet,
      );
    },
  });
}
