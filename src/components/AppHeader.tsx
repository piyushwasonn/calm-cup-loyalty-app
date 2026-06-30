import { Bell, LogOut, User } from "lucide-react";

interface AppHeaderProps {
  userName: string;
  userPhoto?: string | null;
  onSignOut?: () => void;
}

const AppHeader = ({ userName, userPhoto, onSignOut }: AppHeaderProps) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <header className="flex items-center justify-between py-4">
      <div>
        <p className="text-sm text-muted-foreground">{getGreeting()}</p>
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {userName}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-card shadow-soft transition-all hover:shadow-card">
          <Bell className="h-5 w-5 text-coffee-medium" />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
            2
          </span>
        </button>
        <button
          onClick={onSignOut}
          title="Sign out"
          aria-label="Sign out"
          className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-espresso-gradient shadow-soft transition-all hover:shadow-card"
        >
          {userPhoto ? (
            <img src={userPhoto} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <User className="h-5 w-5 text-primary-foreground" />
          )}
          <span className="absolute inset-0 hidden items-center justify-center bg-coffee-dark/70 group-hover:flex">
            <LogOut className="h-5 w-5 text-primary-foreground" />
          </span>
        </button>
      </div>
    </header>
  );
};

export default AppHeader;
