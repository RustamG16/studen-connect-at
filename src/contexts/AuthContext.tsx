import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { supabase } from "@/data/store/supabaseClient";
import { store } from "@/data/store";
import { SESSION_KEY } from "@/data/store/localStore";
import type { Role } from "@/data/types";
import { clearPending } from "@/lib/intent";

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<{ needsConfirmation: boolean }>;
  logout: () => Promise<void>;
  loading: boolean;
  /** Test-mode view. Also usable signed out. */
  role: Role;
  setRole: (role: Role) => void;
  /** "sent" only with Supabase; on-device there is no password to reset. */
  resetPassword: (email: string) => Promise<"sent" | "unavailable">;
  updateName: (name: string) => Promise<void>;
  /** True after a password-reset link was opened (Supabase only). */
  recovering: boolean;
  updatePassword: (password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const ROLE_KEY = "c4s.v2.role";

function readLocalUser(): User | null {
  try {
    return JSON.parse(window.localStorage.getItem(SESSION_KEY) ?? "null");
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function readRole(): Role {
  try {
    return JSON.parse(window.localStorage.getItem(ROLE_KEY) ?? '"student"') === "realtor" ? "realtor" : "student";
  } catch {
    return "student";
  }
}

const fromSupabase = (user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null | undefined): User | null =>
  user ? { id: user.id, email: user.email ?? "", name: (user.user_metadata?.name as string) || (user.email ?? "").split("@")[0] } : null;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => (supabase ? null : readLocalUser()));
  const [loading, setLoading] = useState(!!supabase);
  const [role, setRoleState] = useState<Role>(readRole);
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUser(fromSupabase(data.session?.user));
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
      setUser(fromSupabase(session?.user));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  /* The on-device mock: any email and password. The id comes from the email, so data survives logging out. */
  const startLocalSession = (email: string, name?: string) => {
    const id = `demo-${email.trim().toLowerCase()}`;
    let savedName: string | undefined;
    try {
      savedName = JSON.parse(window.localStorage.getItem(`c4s.v2.u.${id}.account`) ?? "{}").name;
    } catch {
      savedName = undefined;
    }
    const next: User = { id, email: email.trim(), name: name?.trim() || savedName || email.split("@")[0] };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    if (name?.trim()) window.localStorage.setItem(`c4s.v2.u.${id}.account`, JSON.stringify({ name: name.trim() }));
    setUser(next);
  };

  const login = async (email: string, password: string) => {
    if (!email || !password) throw new Error("Invalid credentials");
    if (!supabase) return startLocalSession(email);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    setUser(fromSupabase(data.user));
  };

  const signup = async (email: string, password: string, name?: string) => {
    if (!email || !password || password.length < 6) throw new Error("Invalid input or password too short");
    if (!supabase) {
      startLocalSession(email, name);
      return { needsConfirmation: false };
    }
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
    if (error) throw new Error(error.message);
    if (!data.session) return { needsConfirmation: true };
    setUser(fromSupabase(data.user));
    return { needsConfirmation: false };
  };

  const logout = async () => {
    clearPending();
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
    if (supabase) await supabase.auth.signOut();
  };

  const setRole = useCallback((next: Role) => {
    window.localStorage.setItem(ROLE_KEY, JSON.stringify(next));
    setRoleState(next);
  }, []);

  const resetPassword = async (email: string) => {
    if (!supabase) return "unavailable" as const;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}reset-password` });
    if (error) throw new Error(error.message);
    return "sent" as const;
  };

  const updatePassword = async (password: string) => {
    if (!supabase) throw new Error("no-password-on-device");
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw new Error(error.message);
    setRecovering(false);
  };

  const updateName = async (name: string) => {
    await store.account.save({ name });
    setUser((current) => (current ? { ...current, name } : current));
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, signup, logout, loading, role, setRole, resetPassword, updateName, recovering, updatePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
