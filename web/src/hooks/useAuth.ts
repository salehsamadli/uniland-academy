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
  // Allow for different field name variations
  access_token?: string;
  refresh_token?: string;
  token?: string;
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
      
      // Store tokens with robust field name handling
      const accessToken = data.accessToken ?? data.access_token ?? data.token;
      const refreshToken = data.refreshToken ?? data.refresh_token;
      
      if (accessToken) {
        localStorage.setItem('access_token', accessToken);
        // Set HTTP-only cookie for middleware
        document.cookie = `access_token=${accessToken}; Path=/; SameSite=Lax`;
      }
      
      if (refreshToken) {
        localStorage.setItem('refresh_token', refreshToken);
      }

      // Set user state immediately
      setUser(data.user);
      
      // Hydrate auth state by calling /auth/me to ensure consistency
      try {
        const meResponse = await fetch(`${API_BASE}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        });
        
        if (meResponse.ok) {
          const freshUserData = await meResponse.json();
          setUser(freshUserData);
        }
      } catch (error) {
        console.warn('Failed to hydrate user data from /me endpoint:', error);
      }
      
      // Redirect based on role
      const userRole = data.user?.role;
      if (typeof window !== 'undefined') {
        // Small delay to ensure state is set before redirect
        setTimeout(() => {
          window.location.replace(getPostLoginRoute(userRole));
        }, 100);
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