import { forwardRef, type MouseEvent } from "react";
import { Link, useNavigate, type LinkProps } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { store } from "@/data/store";
import { common } from "@/i18n/en/common";
import { runIntent, savePending, type Intent } from "@/lib/intent";

type AuthCtaProps = Omit<LinkProps, "to"> & {
  /** Where the visitor wants to end up. */
  to?: string;
  /** What they clicked; done after sign-up. */
  intent?: Intent;
};

/** A link that needs an account: signed out it goes through sign-up and keeps the clicked item. */
const AuthCta = forwardRef<HTMLAnchorElement, AuthCtaProps>(({ to = "/dashboard", intent, onClick, ...props }, ref) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!isAuthenticated) {
      savePending(intent, to);
    } else if (intent) {
      event.preventDefault();
      runIntent(store, intent).then(
        () => navigate(to),
        () => toast.error(common.auth.intentFailed),
      );
    }
  };

  return <Link ref={ref} to={isAuthenticated ? to : "/signup"} state={isAuthenticated ? undefined : { from: to }} onClick={click} {...props} />;
});
AuthCta.displayName = "AuthCta";

export default AuthCta;
