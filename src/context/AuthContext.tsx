import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * DEMONSTRATION AUTHENTICATION ONLY.
 * Accounts live in this browser's localStorage. Passwords are hashed with SHA-256 when the
 * Web Crypto API is available, but this is NOT production security (no server, no salt, no
 * rate limiting, no sessions). Replace with a real backend (e.g. Django REST Framework) before launch.
 */

export type Role = 'customer' | 'partner';

export interface User {
  role: Role;
  name: string;
  identifier: string;
  restaurant?: string;
  demo?: boolean;
}

interface StoredAccount extends User {
  hash: string;
}

type AuthError = 'invalid' | 'exists' | 'short';
type Result = { ok: true } | { ok: false; error: AuthError };

interface AuthCtx {
  user: User | null;
  signUp: (input: {
    role: Role;
    name: string;
    identifier: string;
    password: string;
    restaurant?: string;
    email?: string;
    phone?: string;
  }) => Promise<Result>;
  login: (identifier: string, password: string) => Promise<Result>;
  loginDemo: (role: Role) => void;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);
const ACCOUNTS = 'uc_accounts';
const SESSION = 'uc_user';

async function hash(value: string): Promise<string> {
  try {
    if (globalThis.crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    /* fall through */
  }
  let h = 5381;
  for (let i = 0; i < value.length; i++) h = ((h << 5) + h + value.charCodeAt(i)) | 0;
  return `weak-${h}`;
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[\s()-]/g, '');

function readAccounts(): StoredAccount[] {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS) ?? '[]') as StoredAccount[];
  } catch {
    return [];
  }
}

function readSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function persistSession(u: User | null) {
  try {
    if (u) localStorage.setItem(SESSION, JSON.stringify(u));
    else localStorage.removeItem(SESSION);
  } catch {
    /* ignore */
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readSession);

  const signUp = useCallback<AuthCtx['signUp']>(async (input) => {
    if (input.password.length < 8) return { ok: false, error: 'short' };
    const accounts = readAccounts();
    const ids = [input.identifier, input.email, input.phone].filter(Boolean).map((x) => norm(x as string));
    if (accounts.some((a) => ids.includes(norm(a.identifier)))) return { ok: false, error: 'exists' };
    const account: StoredAccount = {
      role: input.role,
      name: input.name.trim(),
      identifier: input.identifier.trim(),
      restaurant: input.restaurant?.trim(),
      hash: await hash(input.password),
    };
    try {
      localStorage.setItem(ACCOUNTS, JSON.stringify([...accounts, account]));
    } catch {
      /* ignore */
    }
    const { hash: _h, ...session } = account;
    void _h;
    setUser(session);
    persistSession(session);
    return { ok: true };
  }, []);

  const login = useCallback<AuthCtx['login']>(async (identifier, password) => {
    const h = await hash(password);
    const found = readAccounts().find((a) => norm(a.identifier) === norm(identifier) && a.hash === h);
    if (!found) return { ok: false, error: 'invalid' };
    const { hash: _h, ...session } = found;
    void _h;
    setUser(session);
    persistSession(session);
    return { ok: true };
  }, []);

  const loginDemo = useCallback((role: Role) => {
    const session: User =
      role === 'customer'
        ? { role, name: 'Demo Customer', identifier: 'demo.customer@example.com', demo: true }
        : {
            role,
            name: 'Demo Owner',
            identifier: 'demo.partner@example.com',
            restaurant: 'Demo Restaurant',
            demo: true,
          };
    setUser(session);
    persistSession(session);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persistSession(null);
  }, []);

  const value = useMemo(() => ({ user, signUp, login, loginDemo, logout }), [user, signUp, login, loginDemo, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
