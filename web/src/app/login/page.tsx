'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { login, user } = useAuth();

  useEffect(() => {
    // If already logged in, redirect to appropriate page
    if (user) {
      const role = user.role;
      if (role === 'ADMIN') {
        window.location.replace('/admin');
      } else if (role === 'TEACHER') {
        window.location.replace('/teacher');
      } else {
        window.location.replace('/');
      }
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email və parol daxil edin');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await login(email, password);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Giriş zamanı xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="text-3xl font-bold text-primary">
            UniLand Academy
          </Link>
          <h2 className="mt-6 text-2xl font-bold text-gray-900">
            Hesabınıza daxil olun
          </h2>
          <p className="mt-2 text-gray-600">
            İmtahan hazırlığına davam etmək üçün daxil olun
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
              Giriş uğurla tamamlandı! Yönləndirilirsiniz...
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email ünvanı
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="email@uniland.az"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Parol
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Parolunuzu daxil edin"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-accent text-white py-3 px-4 rounded-lg font-medium hover:bg-accent-600 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Daxil olunur...' : success ? 'Uğurla daxil oldunuz!' : 'Daxil ol'}
          </button>

          <div className="text-center">
            <Link href="/" className="text-accent hover:text-accent-600">
              Ana səhifəyə qayıt
            </Link>
          </div>
        </form>

        {/* Quick Login for Demo */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-center mb-4 text-gray-800">
            Sürətli Giriş (Demo)
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => quickLogin('admin@uniland.az', 'AdminPassword123!')}
              className="w-full text-left px-4 py-2 bg-red-50 hover:bg-red-100 rounded border border-red-200 transition-colors"
            >
              <div className="font-medium text-red-800">👑 Admin</div>
              <div className="text-sm text-red-600">admin@uniland.az</div>
            </button>
            <button
              onClick={() => quickLogin('teacher1@uniland.az', 'TeacherPass123!')}
              className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 transition-colors"
            >
              <div className="font-medium text-blue-800">🎓 Müəllim</div>
              <div className="text-sm text-blue-600">teacher1@uniland.az</div>
            </button>
            <button
              onClick={() => quickLogin('student1@uniland.az', 'StudentPass123!')}
              className="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded border border-green-200 transition-colors"
            >
              <div className="font-medium text-green-800">👨‍🎓 Tələbə</div>
              <div className="text-sm text-green-600">student1@uniland.az</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}