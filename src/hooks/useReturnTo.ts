import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { readReturnTo } from "@/lib/intent";

/** Where Log in and Sign up go afterwards. Read once, when the page opens. */
export function useReturnTo(): string {
  const location = useLocation();
  const { role } = useAuth();
  const [from] = useState<string | null>(() => (location.state as { from?: string } | null)?.from ?? readReturnTo());
  return from ?? (role === "realtor" ? "/realtor" : "/dashboard");
}
