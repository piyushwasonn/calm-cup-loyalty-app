import { Home, Gift, Clock, User } from "lucide-react";

const navItems = [
  { icon: <Home className="h-6 w-6" />, label: "Home", active: true },
  { icon: <Gift className="h-6 w-6" />, label: "Rewards", active: false },
  { icon: <Clock className="h-6 w-6" />, label: "History", active: false },
  { icon: <User className="h-6 w-6" />, label: "Profile", active: false },
];

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-t border-border">
      <div className="mx-auto max-w-md px-6 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex flex-col items-center gap-1 px-4 py-2 transition-all duration-300 ${
                item.active
                  ? "text-coffee-dark"
                  : "text-muted-foreground hover:text-coffee-medium"
              }`}
            >
              <div
                className={`transition-all duration-300 ${
                  item.active ? "scale-110" : ""
                }`}
              >
                {item.icon}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
              {item.active && (
                <div className="absolute -bottom-1 h-1 w-8 rounded-full bg-gold" />
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Safe area for devices with home indicator */}
      <div className="h-safe-area-inset-bottom bg-card/80" />
    </nav>
  );
};

export default BottomNav;
