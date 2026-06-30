import { Star, Crown, Gem } from "lucide-react";

interface Tier {
  name: string;
  pointsRequired: number;
  icon: React.ReactNode;
  benefits: string[];
  isActive: boolean;
}

interface RewardTiersProps {
  currentPoints: number;
}

const RewardTiers = ({ currentPoints }: RewardTiersProps) => {
  const tiers: Tier[] = [
    {
      name: "Bronze",
      pointsRequired: 0,
      icon: <Star className="h-5 w-5" />,
      benefits: ["1 pt per $1 spent", "Birthday reward"],
      isActive: currentPoints >= 0 && currentPoints < 500,
    },
    {
      name: "Silver",
      pointsRequired: 500,
      icon: <Star className="h-5 w-5" />,
      benefits: ["1.5x points", "Free drink monthly", "Early access"],
      isActive: currentPoints >= 500 && currentPoints < 1500,
    },
    {
      name: "Gold",
      pointsRequired: 1500,
      icon: <Crown className="h-5 w-5" />,
      benefits: ["2x points", "Free pastry weekly", "Priority queue"],
      isActive: currentPoints >= 1500 && currentPoints < 3000,
    },
    {
      name: "Platinum",
      pointsRequired: 3000,
      icon: <Gem className="h-5 w-5" />,
      benefits: ["3x points", "VIP events", "Personal barista"],
      isActive: currentPoints >= 3000,
    },
  ];

  const getProgressToNextTier = () => {
    for (let i = 0; i < tiers.length - 1; i++) {
      if (currentPoints < tiers[i + 1].pointsRequired) {
        const current = tiers[i].pointsRequired;
        const next = tiers[i + 1].pointsRequired;
        return {
          progress: ((currentPoints - current) / (next - current)) * 100,
          pointsNeeded: next - currentPoints,
          nextTier: tiers[i + 1].name,
        };
      }
    }
    return { progress: 100, pointsNeeded: 0, nextTier: null };
  };

  const progressInfo = getProgressToNextTier();

  return (
    <div className="space-y-6">
      {/* Progress to next tier */}
      {progressInfo.nextTier && (
        <div className="rounded-2xl bg-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Progress to {progressInfo.nextTier}
            </p>
            <p className="text-sm font-semibold text-accent">
              {progressInfo.pointsNeeded} pts to go
            </p>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-espresso-gradient transition-all duration-700 ease-out"
              style={{ width: `${progressInfo.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Tier cards */}
      <div className="grid gap-3">
        {tiers.map((tier, index) => (
          <div
            key={tier.name}
            className={`relative overflow-hidden rounded-2xl p-4 transition-all duration-300 ${
              tier.isActive
                ? "bg-espresso-gradient shadow-card"
                : currentPoints >= tier.pointsRequired
                ? "bg-secondary"
                : "bg-muted/50 opacity-60"
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    tier.isActive
                      ? "bg-gold/20 text-gold"
                      : currentPoints >= tier.pointsRequired
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {tier.icon}
                </div>
                <div>
                  <h4
                    className={`font-display font-semibold ${
                      tier.isActive ? "text-primary-foreground" : "text-foreground"
                    }`}
                  >
                    {tier.name}
                  </h4>
                  <p
                    className={`text-xs ${
                      tier.isActive ? "text-gold-soft" : "text-muted-foreground"
                    }`}
                  >
                    {tier.pointsRequired.toLocaleString()} pts
                  </p>
                </div>
              </div>
              {tier.isActive && (
                <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-coffee-dark">
                  Current
                </span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tier.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className={`rounded-full px-2.5 py-1 text-xs ${
                    tier.isActive
                      ? "bg-gold/10 text-gold-soft"
                      : "bg-background/50 text-muted-foreground"
                  }`}
                >
                  {benefit}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RewardTiers;
