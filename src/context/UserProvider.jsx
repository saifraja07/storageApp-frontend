import { useEffect, useState, useCallback, useMemo } from "react";
import { UserContext } from "./UserContext";
import { fetchUser } from "../api/userApi";
import { hasAuthHint, setAuthHint, clearAuthHint } from "../utils/authHint";

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Read once on first render: did this browser have a session last time?
  // Used by PublicRoute so logged-out visitors skip the "checking" screen.
  const [hadHint] = useState(hasAuthHint);

  // Stable reference — won't cause child re-renders when parent re-renders
  const refreshUser = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const data = await fetchUser();
      setUser(data);
    } catch {
      setUser(null);
    } finally {
      if (showLoader) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  // Keep the localStorage hint in sync with the real auth state. Covers every
  // setUser(null) (logout, logout-all, disable/delete account) and every
  // successful login/refresh without touching those call sites.
  useEffect(() => {
    if (loading) return;
    if (user) setAuthHint();
    else clearAuthHint();
  }, [user, loading]);

  // Stable context value — only changes when user/loading actually change
  const value = useMemo(
    () => ({ user, setUser, loading, refreshUser, hadHint }),
    [user, loading, refreshUser, hadHint]
  );

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}