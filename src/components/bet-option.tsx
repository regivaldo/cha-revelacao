import type { BetOption } from "@/types";

interface BetOptionCardProps {
  option: BetOption;
  onSelect: (option: BetOption) => void;
}

const config = {
  alice: {
    label: "Alice",
    emoji: "👧",
    bgClass: "from-pink-400 to-pink-600",
    hoverClass: "hover:from-pink-500 hover:to-pink-700",
    shadowClass: "shadow-pink-200",
  },
  lucas: {
    label: "Lucas",
    emoji: "👦",
    bgClass: "from-blue-400 to-blue-600",
    hoverClass: "hover:from-blue-500 hover:to-blue-700",
    shadowClass: "shadow-blue-200",
  },
};

export function BetOptionCard({ option, onSelect }: BetOptionCardProps) {
  const c = config[option];

  return (
    <button
      onClick={() => onSelect(option)}
      className={`bg-gradient-to-br ${c.bgClass} ${c.hoverClass} text-white rounded-3xl p-8 shadow-xl ${c.shadowClass} hover:shadow-2xl transition-all hover:scale-105 cursor-pointer flex flex-col items-center gap-4 w-full`}
    >
      <span className="text-7xl">{c.emoji}</span>
      <span className="text-3xl font-bold">{c.label}</span>
      <span className="text-white/80 text-sm">Clique para apostar</span>
    </button>
  );
}
