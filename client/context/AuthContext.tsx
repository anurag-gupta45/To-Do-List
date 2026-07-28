import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { hashText } from "@/lib/crypto";

export interface User { id: string; name: string; email: string; passwordHash: string; createdAt: number }
interface Session { userId: string | null }

interface AuthContextValue {
  user: User | null;
  signIn: (email: string, password: string) => Promise<"ok" | string>;
  signUp: (name: string, email: string, password: string) => Promise<"ok" | string>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useLocalStorage<User[]>("taskflow.users", []);
  const [session, setSession] = useLocalStorage<Session>("taskflow.session", { userId: null });
  const user = useMemo(() => users.find((u) => u.id === session.userId) ?? null, [users, session.userId]);

  useEffect(() => {
    // migrate old session keys if needed
  }, []);

  const signIn: AuthContextValue["signIn"] = async (email, password) => {
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) return "Account not found";
    const hash = await hashText(password);
    if (u.passwordHash !== hash) return "Invalid password";
    setSession({ userId: u.id });
    return "ok";
  };

  const signUp: AuthContextValue["signUp"] = async (name, email, password) => {
    if (users.some((x) => x.email.toLowerCase() === email.toLowerCase())) return "Email already registered";
    const passwordHash = await hashText(password);
    const newUser: User = { id: crypto.randomUUID(), name, email, passwordHash, createdAt: Date.now() };
    setUsers([newUser, ...users]);
    setSession({ userId: newUser.id });
    return "ok";
  };

  const signOut = () => setSession({ userId: null });

  const value = { user, signIn, signUp, signOut };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
