"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  DashboardAuthenticationError,
  getVerifiedDashboardSession,
} from "@/lib/dashboard-api";

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [state, setState] = useState({
    status: "loading",
    user: null,
    accessToken: null,
    error: false,
  });
  const retryCount = useRef(0);
  const retryTimer = useRef(null);
  const refreshRef = useRef(null);

  const refresh = useCallback(async () => {
    try {
      const session = await getVerifiedDashboardSession();
      retryCount.current = 0;
      setState({
        status: "authenticated",
        user: session.user,
        accessToken: session.accessToken,
        error: false,
      });
      return session;
    } catch (error) {
      if (error instanceof DashboardAuthenticationError) {
        setState({ status: "unauthenticated", user: null, accessToken: null, error: false });
        return null;
      }
      setState((current) => {
        if (!current.user && retryCount.current < 3) {
          retryCount.current += 1;
          retryTimer.current = window.setTimeout(
            () => void refreshRef.current?.(),
            5000,
          );
        }
        return {
          ...current,
          status: current.user ? "authenticated" : "unauthenticated",
          error: true,
        };
      });
      return null;
    }
  }, []);
  useEffect(() => {
    refreshRef.current = refresh;
  }, [refresh]);

  const updateUser = useCallback((user) => {
    setState((current) => ({ ...current, status: "authenticated", user, error: false }));
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => refresh());
    const handleSessionUpdated = () => void refresh();
    const handleSignedOut = () =>
      setState({ status: "unauthenticated", user: null, accessToken: null, error: false });
    const handleFocus = () => void refresh();
    window.addEventListener("mentorlagbe:session-updated", handleSessionUpdated);
    window.addEventListener("mentorlagbe:session-signed-out", handleSignedOut);
    window.addEventListener("focus", handleFocus);
    return () => {
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
      window.removeEventListener("mentorlagbe:session-updated", handleSessionUpdated);
      window.removeEventListener("mentorlagbe:session-signed-out", handleSignedOut);
      window.removeEventListener("focus", handleFocus);
    };
  }, [refresh]);

  return (
    <SessionContext.Provider value={{ ...state, refresh, updateUser }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useAppSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useAppSession must be used within SessionProvider.");
  return context;
}
