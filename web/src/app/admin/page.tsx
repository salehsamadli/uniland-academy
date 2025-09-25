'use client';

import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface KPIs {
  totalUsers: number;
  totalLessons: number;
  totalExams: number;
  totalSubscriptions: number;
  usersByRole: Record<string, number>;
}

export default function AdminPage() {
  const { user, logout, loading } = useAuth();
  const [kpis, setKpis] = useState<KPIs | null>(null);
  const [loadingKpis, setLoadingKpis] = useState(true);

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8087';

  useEffect(() => {
    if (!loading && (!user || user.role !== 'ADMIN')) {
      window.location.replace('/login');
      return;
    }

    if (user) {
      fetchKpis();
    }
  }, [user, loading]);

  const fetchKpis = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch(`${API_BASE}/api/admin/kpis`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setKpis(data);
      }
    } catch (error) {
      console.error('Failed to fetch KPIs:', error);
    } finally {
      setLoadingKpis(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
    </div>;
  }

  if (!user || user.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary">
                UniLand Academy
              </Link>
              <span className="ml-4 px-2 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                Admin Panel
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                Xoş gəlmisiniz, {user.name} {user.surname}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
              >
                Çıxış
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Admin Dashboard
          </h1>

          {/* KPIs Grid */}
          {loadingKpis ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : kpis ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Ümumi İstifadəçilər</h3>
                <p className="text-3xl font-bold text-primary">{kpis.totalUsers}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Dərslər</h3>
                <p className="text-3xl font-bold text-accent">{kpis.totalLessons}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500 mb-2">İmtahanlar</h3>
                <p className="text-3xl font-bold text-blue-600">{kpis.totalExams}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Abunəliklər</h3>
                <p className="text-3xl font-bold text-green-600">{kpis.totalSubscriptions}</p>
              </div>
            </div>
          ) : null}

          {/* Role Distribution */}
          {kpis && (
            <div className="bg-white p-6 rounded-lg shadow mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">İstifadəçi Rollər</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">
                    {kpis.usersByRole?.ADMIN || 0}
                  </p>
                  <p className="text-sm text-gray-500">Adminlər</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {kpis.usersByRole?.TEACHER || 0}
                  </p>
                  <p className="text-sm text-gray-500">Müəllimlər</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {kpis.usersByRole?.STUDENT || 0}
                  </p>
                  <p className="text-sm text-gray-500">Tələbələr</p>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Sürətli Əməliyyatlar</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors">
                <h4 className="font-medium text-gray-900">İstifadəçiləri İdarə Et</h4>
                <p className="text-sm text-gray-500 mt-1">
                  İstifadəçi hesablarını yarat, redaktə et və silin
                </p>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors">
                <h4 className="font-medium text-gray-900">Dərsləri İdarə Et</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Dərs məzmununu yarat və dəyişin
                </p>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors">
                <h4 className="font-medium text-gray-900">Hesabatlar</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Təfərrüatlı analitika və hesabatları görün
                </p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}