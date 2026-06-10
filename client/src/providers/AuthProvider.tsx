'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Cookies from '../../node_modules/@types/js-cookie';
import api from '@/lib/axios';
import { User, AuthResponse } from '@/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const token = Cookies.get('token');
      if (!token) {
        setIsLoading(false);
        return;
      }
      const res = await api.get('/auth/me');
      setUser(res.data.data);
    } catch {
      Cookies.remove('token');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ success: boolean; data: AuthResponse }>('/auth/login', { email, password });
    const { token, ...userData } = res.data.data;
    Cookies.set('token', token, { expires: 7 });
    setUser(userData as unknown as User);
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    const res = await api.post<{ success: boolean; data: AuthResponse }>('/auth/register', { name, email, password, role });
    const { token, ...userData } = res.data.data;
    Cookies.set('token', token, { expires: 7 });
    setUser(userData as unknown as User);
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
    window.location.href = '/';
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
