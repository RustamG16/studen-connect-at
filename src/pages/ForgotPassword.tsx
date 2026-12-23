import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import AuthFrame, { Field, emailOk, firstError } from "@/components/public/AuthFrame";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { isDemo } from "@/data/store";
import { publicText } from "@/i18n/en/public";

const a = publicText.auth;
const t = a.forgot;

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string>();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const bad = emailOk(email) ? undefined : a.errors.email;
    setError(bad);
    if (!firstError({ email: bad })) return;
    setBusy(true);
    try {
      setMessage((await resetPassword(email)) === "sent" ? t.sent : t.demo);
    } catch {
      setMessage(t.failed);
    }
    setBusy(false);
  };

  return (
    <AuthFrame title={t.title} lead={isDemo ? undefined : t.lead} libi={t.libi} pose="think" backdrop="desk-window">
      {isDemo ? (
        <p>{t.demo}</p>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <Field id="email" error={error} label={a.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" variant="warm" size="lg" className="w-full" disabled={busy}>{t.submit}</Button>
          <p role="status" className="text-sm font-semibold">{message}</p>
        </form>
      )}
      <Button asChild variant="outline" className="w-full">
        <Link to="/login">{t.back}</Link>
      </Button>
    </AuthFrame>
  );
}
