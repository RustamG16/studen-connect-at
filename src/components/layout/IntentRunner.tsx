import { useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { isDemo, store } from "@/data/store";
import { common } from "@/i18n/en/common";
import { runIntent, takePending } from "@/lib/intent";

/** Does what the visitor wanted, once they are signed in. Says "saved" only after it was. */
export default function IntentRunner() {
  const { user } = useAuth();
  useEffect(() => {
    if (!user) return;
    const intent = takePending();
    if (!intent) return;
    runIntent(store, intent).then(
      () => toast.success(isDemo ? common.demo.saved : common.auth.intentDone),
      () => toast.error(common.auth.intentFailed),
    );
  }, [user]);
  return null;
}
