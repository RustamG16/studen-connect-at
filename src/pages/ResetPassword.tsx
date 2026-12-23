import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import AuthFrame, { Field, SignedIn } from "@/components/public/AuthFrame";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { common } from "@/i18n/en/common";
import { publicText } from "@/i18n/en/public";

const t = publicText.auth.reset;

/** Where the Supabase reset link lands. The route exists only in Supabase mode. */
export default function ResetPassword() {
  const { isAuthenticated, loading, updatePassword } = useAuth();
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed">("idle");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setState("busy");
    try {
      await updatePassword(password);
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <AuthFrame title={common.pageTitles.resetPassword} pose="key" backdrop="desk-window">
      {loading ? (
        <p role="status">{common.loader.loading}</p>
      ) : state === "done" ? (
        <SignedIn text={t.done} action={publicText.auth.goOn} to="/dashboard" />
      ) : !isAuthenticated ? (
        <>
          <p>{t.invalid}</p>
          <Button asChild variant="warm" size="lg" className="w-full">
            <Link to="/forgot-password">{t.again}</Link>
          </Button>
        </>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field id="password" label={t.password} hint={publicText.auth.signup.passwordHint} type="password" autoComplete="new-password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" variant="warm" size="lg" className="w-full" disabled={state === "busy"}>{t.submit}</Button>
          <p role="status" className="text-sm font-semibold">{state === "failed" ? t.failed : ""}</p>
        </form>
      )}
    </AuthFrame>
  );
}
