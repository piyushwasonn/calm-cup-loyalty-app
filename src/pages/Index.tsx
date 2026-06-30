import AppHeader from "@/components/AppHeader";
import LoyaltyCard from "@/components/LoyaltyCard";
import QuickActions from "@/components/QuickActions";
import RewardTiers from "@/components/RewardTiers";
import PointsHistory from "@/components/PointsHistory";
import BottomNav from "@/components/BottomNav";
import { useAuth } from "@/auth/AuthContext";

// TODO: Replace these loyalty values with data from the owner/admin backend.
const mockLoyalty = {
  points: 1247,
  tier: "Gold",
  memberSince: "Mar 2024",
};

const Index = () => {
  const { user, signOut } = useAuth();
  const firstName = user?.displayName?.split(" ")[0] || "Guest";

  return (
    <div className="min-h-screen bg-warm-gradient pb-28">
      <div className="mx-auto max-w-md px-5">
        {/* Header */}
        <AppHeader userName={firstName} userPhoto={user?.photoURL} onSignOut={signOut} />

        {/* Main Content */}
        <main className="space-y-6 pb-6">
          {/* Loyalty Card */}
          <section className="animate-slide-up">
            <LoyaltyCard
              points={mockLoyalty.points}
              tier={mockLoyalty.tier}
              memberSince={mockLoyalty.memberSince}
              userName={firstName}
            />
          </section>

          {/* Quick Actions */}
          <section className="animate-slide-up" style={{ animationDelay: "100ms" }}>
            <QuickActions />
          </section>

          {/* Reward Tiers */}
          <section className="animate-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Your Journey
              </h2>
              <span className="text-sm text-muted-foreground">
                {mockLoyalty.tier} Member
              </span>
            </div>
            <RewardTiers currentPoints={mockLoyalty.points} />
          </section>

          {/* Points History */}
          <section className="animate-slide-up" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Recent Activity
              </h2>
              <button className="text-sm font-medium text-accent hover:underline">
                See all
              </button>
            </div>
            <PointsHistory />
          </section>
        </main>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Index;
