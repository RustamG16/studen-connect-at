import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFrame, { Field, SignedIn } from "@/components/public/AuthFrame";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { byMode } from "@/lib/byMode";
import { useReturnTo } from "@/hooks/useReturnTo";
import { publicText } from "@/i18n/en/public";

const a = publicText.auth;
const t = a.signup;

export default function Signup() {
  const { signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const returnTo = useReturnTo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { needsConfirmation } = await signup(email, password, name);
      if (needsConfirmation) {
        setConfirm(true);
        setBusy(false);
      } else navigate(returnTo, { replace: true });
    } catch {
      setError(t.failed);
      setBusy(false);
    }
  };

  return (
    <AuthFrame title={t.title} lead={t.lead} libi={t.libi}>
      {isAuthenticated && !busy ? (
        <SignedIn text={a.signedIn} action={a.goOn} to={returnTo} />
      ) : confirm ? (
        <SignedIn text={t.confirm} action={t.login} to="/login" />
      ) : (
        <>
          <form onSubmit={submit} className="space-y-4">
            <Field id="name" label={a.name} hint={a.nameHint} autoComplete="given-name" required value={name} onChange={(e) => setName(e.target.value)} />
            <Field id="email" label={a.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <Field id="password" label={a.password} type="password" autoComplete="new-password" required minLength={6} hint={t.passwordHint} value={password} onChange={(e) => setPassword(e.target.value)} />
            <p className="text-sm text-ink-2">{t.age}</p>
            <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>
            <Button type="submit" variant="warm" size="lg" className="w-full" disabled={busy}>{t.submit}</Button>
          </form>
          <p className="text-sm">
            {t.haveAccount}{" "}
            <Link to="/login" state={{ from: returnTo }} className="font-bold text-primary-text underline underline-offset-4">{t.login}</Link>
          </p>
          <p className="text-sm text-ink-2">
            {t.legal} <Link to="/legal" className="font-bold text-primary-text underline underline-offset-4">{t.legalLink}</Link>.
          </p>
          <p className="rounded-2xl bg-accent p-3 text-sm">{byMode(t.notice)}</p>
        </>
      )}
    </AuthFrame>
  );
}
