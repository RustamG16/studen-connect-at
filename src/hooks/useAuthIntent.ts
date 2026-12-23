import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { store } from "@/data/store";
import { runIntent, savePending, type Intent } from "@/lib/intent";

/**
 * Do something that needs an account. Signed in: does it and returns "done".
 * Signed out: remembers it, goes to sign-up and returns "redirected".
 */
export function useAuthIntent() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  return async (intent: Intent | undefined, returnTo = pathname + search): Promise<"done" | "redirected"> => {
    if (!isAuthenticated) {
      savePending(intent, returnTo);
      navigate("/signup", { state: { from: returnTo, why: intent?.type } });
      return "redirected";
    }
    if (intent) await runIntent(store, intent);
    return "done";
  };
}
