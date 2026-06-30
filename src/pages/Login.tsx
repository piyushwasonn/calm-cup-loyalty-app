import { Coffee, Sparkles } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/auth/AuthContext";

const Login = () => {
  const { user, loading, signIn, isConfigured } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  const handleGoogleSignIn = async () => {
    setError(null);
    setIsSigningIn(true);
    try {
      await signIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in with Google.");
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-gradient px-5 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-espresso-gradient shadow-elevated">
            <Coffee className="h-10 w-10 text-gold" />
          </div>
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.24em] text-coffee-medium">
            The Calm Cup
          </p>
          <h1 className="font-display text-4xl font-semibold text-foreground">
            Welcome back
          </h1>
          <p className="mt-3 text-muted-foreground">
            Sign in to view rewards, points, and your coffee journey.
          </p>
        </div>

        <Card className="overflow-hidden rounded-3xl border-border/70 bg-card/90 shadow-elevated backdrop-blur">
          <CardContent className="p-6">
            <div className="mb-5 rounded-2xl bg-secondary p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-coffee-medium shadow-soft">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Google sign-in only</p>
                  <p className="text-sm text-muted-foreground">
                    No password, no OTP, no extra login options.
                  </p>
                </div>
              </div>
            </div>

            <Button
              className="h-14 w-full rounded-2xl bg-espresso-gradient text-base font-semibold text-primary-foreground shadow-card hover:shadow-elevated"
              onClick={handleGoogleSignIn}
              disabled={!isConfigured || isSigningIn}
            >
              {isSigningIn ? "Signing in..." : "Continue with Google"}
            </Button>

            {!isConfigured && (
              <p className="mt-4 rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">
                Firebase is not configured yet. Add your Firebase web app keys to
                .env.local before deploying.
              </p>
            )}

            {error && (
              <p className="mt-4 rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
