import { Navigate } from "react-router-dom";
import { Coffee } from "lucide-react";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-warm-gradient px-6">
        <div className="rounded-3xl bg-card p-8 text-center shadow-card">
          <div className="mx-auto mb-4 flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-secondary text-coffee-medium">
            <Coffee className="h-7 w-7" />
          </div>
          <p className="font-display text-xl font-semibold text-foreground">
            Opening your Calm Cup...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
