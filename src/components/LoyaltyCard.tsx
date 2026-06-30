import { Coffee } from "lucide-react";

interface LoyaltyCardProps {
  points: number;
  tier: string;
  memberSince: string;
  userName: string;
}

const LoyaltyCard = ({ points, tier, memberSince, userName }: LoyaltyCardProps) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-espresso-gradient p-6 shadow-elevated">
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/10 blur-2xl" />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-gold/5 blur-3xl" />
      
      {/* Card content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 backdrop-blur-sm">
              <Coffee className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground">
                Brew & Bond
              </h3>
              <p className="text-sm text-gold-soft">Loyalty Member</p>
            </div>
          </div>
          <div className="rounded-full bg-gold-shimmer px-3 py-1">
            <span className="text-xs font-semibold text-coffee-dark">{tier}</span>
          </div>
        </div>

        {/* Points display */}
        <div className="mt-8">
          <p className="text-sm font-medium text-gold-soft">Your Points</p>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-bold text-primary-foreground">
              {points.toLocaleString()}
            </span>
            <span className="text-lg text-gold-soft">pts</span>
          </div>
        </div>

        {/* Member info */}
        <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4">
          <div>
            <p className="text-xs text-gold-soft">Member</p>
            <p className="font-medium text-primary-foreground">{userName}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gold-soft">Since</p>
            <p className="font-medium text-primary-foreground">{memberSince}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyCard;
