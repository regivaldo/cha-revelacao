import type { Timestamp } from "firebase/firestore";

export type BetOption = "alice" | "lucas";

export type BetStatus = "pending" | "paid";

export interface Bet {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhoto: string;
  option: BetOption;
  amount: number;
  status: BetStatus;
  txid: string;
  pixPayload: string;
  createdAt: Timestamp;
  paidAt?: Timestamp;
}
