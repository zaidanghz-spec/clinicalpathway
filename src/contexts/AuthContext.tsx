import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { supabase } from '../utils/supabase/client';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  name?: string;
  title?: string;
  institution?: string;
  role?: 'user' | 'admin';
  status?: 'pending' | 'approved' | 'rejected';
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (
    name: string,
    email: string,
    password: string,
    title?: string,
    institution?: string
  ) => Promise<boolean>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Restore session
  useEffect(() => {
    const restoreSession = async () => {
      console.log('🔍 Restoring session...');

      const storedToken = localStorage.getItem('auth_token');
      const storedUser = localStorage.getItem('auth_user');

      if (storedToken && storedUser) {
        try {
          setAccessToken(storedToken);
          setUser(JSON.parse(storedUser));
          console.log('✅ Session restored');
        } catch {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
        }
      }

      setLoading(false);
    };

    restoreSession();
  }, []);

  // 🔥 SIGN UP
  const signUp = async (
    name: string,
    email: string,
    password: string,
    title?: string,
    institution?: string
  ): Promise<boolean> => {
    try {
      // Supabase native signup (supaya punya JWT valid)
      await supabase.auth.signUp({
        email,
        password
      });

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/server/auth/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ name, email, password, title, institution })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Sign up failed');
      }

      const data = await response.json();

      if (data.isFirstUser) {
        toast.success('🎉 First admin created! Please sign in.');
      } else if (data.status === 'pending') {
        toast.info('Account created. Waiting admin approval.');
      } else {
        toast.success('Account created successfully.');
      }

      return true;
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Signup failed');
      return false;
    }
  };

  // 🔥 SIGN IN (INI YANG FIX JWT ERROR)
  const signIn = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log('🔐 Signing in...');

      // ✅ LOGIN KE SUPABASE (biar JWT valid)
      const { error: supabaseError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (supabaseError) {
        throw supabaseError;
      }

      // ✅ LOGIN KE BACKEND CUSTOM KAMU
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/server/auth/signin`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ email, password })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Sign in failed');
      }

      const data = await response.json();

      setAccessToken(data.access_token);
      setUser(data.user);

      localStorage.setItem('auth_token', data.access_token);
      localStorage.setItem('auth_user', JSON.stringify(data.user));

      toast.success(`Welcome back, Dr. ${data.user.name}!`);
      return true;
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Invalid credentials');
      return false;
    }
  };

  // 🔥 SIGN OUT
  const signOut = async () => {
    await supabase.auth.signOut();

    setUser(null);
    setAccessToken(null);

    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');

    toast.success('Signed out');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        signIn,
        signUp,
        signOut
      }}
    >
      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
