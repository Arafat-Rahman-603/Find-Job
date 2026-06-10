'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import Cookies from 'js-cookie';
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
  const isLoggingIn = useRef(false);

  const fetchUser = useCallback(async () => {
    try {
      const token = Cookies.get('token');
      if (!token) {
        setIsLoading(false);
        return;
      }
      const res = await api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
      setUser(res.data.data);
    } catch {
      // Only clear token if we're not in the middle of a login/register flow
      if (!isLoggingIn.current) {
        Cookies.remove('token');
        Cookies.remove('token', { path: '/' });
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string) => {
    isLoggingIn.current = true;
    setIsLoading(true);
    try {
      const res = await api.post<{ success: boolean; data: AuthResponse }>('/auth/login', { email, password });
      const { token } = res.data.data;
      Cookies.set('token', token, { expires: 7, path: '/' });

      // Fetch the full user profile so we have complete data (savedJobs, timestamps, etc.)
      try {
        const meRes = await api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
        setUser(meRes.data.data);
      } catch (err) {
        Cookies.remove('token');
        Cookies.remove('token', { path: '/' });
        setUser(null);
        throw err;
      }
    } finally {
      isLoggingIn.current = false;
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    isLoggingIn.current = true;
    setIsLoading(true);
    try {
      const res = await api.post<{ success: boolean; data: AuthResponse }>('/auth/register', { name, email, password, role });
      const { token } = res.data.data;
      Cookies.set('token', token, { expires: 7, path: '/' });

      // Fetch the full user profile
      try {
        const meRes = await api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
        setUser(meRes.data.data);
      } catch (err) {
        Cookies.remove('token');
        Cookies.remove('token', { path: '/' });
        setUser(null);
        throw err;
      }
    } finally {
      isLoggingIn.current = false;
      setIsLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove('token');
    Cookies.remove('token', { path: '/' });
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
