'use client';

import { useState, useEffect } from 'react';
import { getPostLoginRoute } from '@/lib/routes';

interface User {
  id: string;
  email: string;
  role: string;
  name: string;
  surname: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8087';

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('access_token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_BASE}/api/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        document.cookie = 'access_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string, role?: string) => {
    try {
      // Determine login endpoint based on role or email domain
      let endpoint = '/api/auth/student/login';
      if (role === 'TEACHER' || email.includes('teacher')) {
        endpoint = '/api/auth/teacher/login';
      } else if (role === 'ADMIN' || email.includes('admin')) {
        endpoint = '/api/auth/admin/login';
      }

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
      }

      const data: LoginResponse = await response.json();
      
      // Store tokens
      localStorage.setItem('access_token', data.accessToken);
      localStorage.setItem('refresh_token', data.refreshToken);
      
      // Set HTTP-only cookie for middleware
      if (data.accessToken) {
        document.cookie = `access_token=${data.accessToken}; Path=/; SameSite=Lax`;
      }

      setUser(data.user);
      
      // Redirect based on role
      if (typeof window !== 'undefined') {
        window.location.replace(getPostLoginRoute(data.user?.role));
      }

      return data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    document.cookie = 'access_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    setUser(null);
    
    if (typeof window !== 'undefined') {
      window.location.replace('/login');
    }
  };

  return {
    user,
    loading,
    login,
    logout,
    checkAuth,
  };
}