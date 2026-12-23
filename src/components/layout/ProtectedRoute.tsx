import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import type { Role } from "@/data/types";
import { saveReturnTo } from "@/lib/intent";

/** Sends visitors to log in and brings them back. In test mode, opening an area switches the view to it. */
const ProtectedRoute = ({ children, role }: { children: React.ReactNode; role?: Role }) => {
  const { isAuthenticated, loading, role: current, setRole } = useAuth();
  const { pathname, search } = useLocation();
  const from = pathname + search;

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) saveReturnTo(from);
    else if (role && role !== current) setRole(role);
    // Only the address decides: the menu switch changes the role first and then navigates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, isAuthenticated, from, role]);

  if (loading) return <div className="min-h-screen bg-background" />;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from }} />;
  return <>{children}</>;
};

export default ProtectedRoute;
