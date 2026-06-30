import { QrCode, Gift, MapPin, Clock } from "lucide-react";

const actions = [
  {
    icon: <QrCode className="h-6 w-6" />,
    label: "Scan",
    description: "Earn points",
  },
  {
    icon: <Gift className="h-6 w-6" />,
    label: "Rewards",
    description: "Redeem now",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    label: "Locations",
    description: "Find us",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    label: "Order",
    description: "Skip the line",
  },
];

const QuickActions = () => {
  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action, index) => (
        <button
          key={action.label}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-4 shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-1 active:scale-95 animate-scale-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-coffee-medium">
            {action.icon}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">{action.label}</p>
            <p className="text-xs text-muted-foreground">{action.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
