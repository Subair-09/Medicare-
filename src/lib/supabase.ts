import { createClient } from "@supabase/supabase-js";

// Grab the client-side VITE_ environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * Mock database and auth state when Supabase key environment variables aren't provided.
 * This guarantees the application remains 100% functional, responsive, and testable.
 */
export interface MockUser {
  id: string;
  email: string;
  user_metadata: {
    full_name?: string;
    avatar_url?: string;
  };
}

class MockAuthStore {
  private user: MockUser | null = null;
  private listeners: Array<(user: MockUser | null) => void> = [];

  constructor() {
    // Attempt local storage persistence for simulation
    try {
      const saved = localStorage.getItem("medicore_mock_user");
      if (saved) {
        this.user = JSON.parse(saved);
      }
    } catch (e) {
      console.error("Local storage not accessible:", e);
    }
  }

  getCurrentUser() {
    return this.user;
  }

  onAuthStateChange(callback: (user: MockUser | null) => void) {
    this.listeners.push(callback);
    callback(this.user);
    return {
      unsubscribe: () => {
        this.listeners = this.listeners.filter((cb) => cb !== callback);
      },
    };
  }

  signup(email: string, fullName: string) {
    this.user = {
      id: "mock-user-" + Math.random().toString(36).substring(2, 9),
      email: email,
      user_metadata: {
        full_name: fullName,
        avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
      },
    };
    this.persist();
    this.notify();
    return { user: this.user };
  }

  login(email: string) {
    this.user = {
      id: "mock-user-" + Math.random().toString(36).substring(2, 9),
      email: email,
      user_metadata: {
        full_name: email.split("@")[0].toUpperCase(),
        avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(email)}`,
      },
    };
    this.persist();
    this.notify();
    return { user: this.user };
  }

  logout() {
    this.user = null;
    this.persist();
    this.notify();
  }

  private persist() {
    try {
      if (this.user) {
        localStorage.setItem("medicore_mock_user", JSON.stringify(this.user));
      } else {
        localStorage.removeItem("medicore_mock_user");
      }
    } catch (e) {
      console.error(e);
    }
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.user);
    }
  }
}

export const mockAuth = new MockAuthStore();
