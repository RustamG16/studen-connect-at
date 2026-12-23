import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFrame, { Field, SignedIn } from "@/components/public/AuthFrame";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { byMode } from "@/lib/byMode";
import { useReturnTo } from "@/hooks/useReturnTo";
import { publicText } from "@/i18n/en/public";

const a = publicText.auth;
const t = a.login;
const link = "font-bold text-primary-text underline underline-offset-4";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const returnTo = useReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(email, password);
      navigate(returnTo, { replace: true });
    } catch {
      setError(t.failed);
      setBusy(false);
    }
  };

  return (
    <AuthFrame title={t.title} lead={t.lead} libi={t.libi}>
      {isAuthenticated && !busy ? (
        <SignedIn text={a.signedIn} action={a.goOn} to={returnTo} />
      ) : (
        <>
          <form onSubmit={submit} className="space-y-4">
            <Field id="email" label={a.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <Field id="password" label={a.password} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>
            <Button type="submit" variant="warm" size="lg" className="w-full" disabled={busy}>{t.submit}</Button>
          </form>
          <p className="flex flex-wrap justify-between gap-3 text-sm">
            <Link to="/forgot-password" className={link}>{t.forgot}</Link>
            <span>
              {t.noAccount} <Link to="/signup" state={{ from: returnTo }} className={link}>{t.signup}</Link>
            </span>
          </p>
          <p className="rounded-2xl bg-accent p-3 text-sm">{byMode(t.notice)}</p>
        </>
      )}
    </AuthFrame>
  );
}
