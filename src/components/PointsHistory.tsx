import { Coffee, Gift, Cake, Plus, Minus } from "lucide-react";

interface Transaction {
  id: string;
  type: "earn" | "redeem";
  points: number;
  description: string;
  date: string;
  icon: "coffee" | "gift" | "cake";
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "earn",
    points: 45,
    description: "Caramel Latte + Croissant",
    date: "Today, 9:30 AM",
    icon: "coffee",
  },
  {
    id: "2",
    type: "redeem",
    points: 150,
    description: "Free Medium Drink",
    date: "Yesterday",
    icon: "gift",
  },
  {
    id: "3",
    type: "earn",
    points: 32,
    description: "Iced Americano",
    date: "Jan 7, 2026",
    icon: "coffee",
  },
  {
    id: "4",
    type: "earn",
    points: 100,
    description: "Birthday Bonus",
    date: "Jan 5, 2026",
    icon: "cake",
  },
  {
    id: "5",
    type: "earn",
    points: 28,
    description: "Flat White",
    date: "Jan 4, 2026",
    icon: "coffee",
  },
];

const PointsHistory = () => {
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "coffee":
        return <Coffee className="h-4 w-4" />;
      case "gift":
        return <Gift className="h-4 w-4" />;
      case "cake":
        return <Cake className="h-4 w-4" />;
      default:
        return <Coffee className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-3">
      {mockTransactions.map((transaction, index) => (
        <div
          key={transaction.id}
          className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-soft transition-all duration-300 hover:shadow-card animate-fade-in"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          {/* Icon */}
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              transaction.type === "earn"
                ? "bg-secondary text-coffee-medium"
                : "bg-accent/10 text-accent"
            }`}
          >
            {getIcon(transaction.icon)}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">
              {transaction.description}
            </p>
            <p className="text-sm text-muted-foreground">{transaction.date}</p>
          </div>

          {/* Points */}
          <div
            className={`flex items-center gap-1 font-semibold ${
              transaction.type === "earn" ? "text-coffee-medium" : "text-accent"
            }`}
          >
            {transaction.type === "earn" ? (
              <Plus className="h-4 w-4" />
            ) : (
              <Minus className="h-4 w-4" />
            )}
            <span>{transaction.points}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PointsHistory;
