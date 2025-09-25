'use client';

import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';
import Link from 'next/link';

export default function TeacherPage() {
  const { user, logout, loading } = useAuth();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'TEACHER')) {
      window.location.replace('/login');
      return;
    }
  }, [user, loading]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
    </div>;
  }

  if (!user || user.role !== 'TEACHER') {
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
              <span className="ml-4 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                Müəllim Paneli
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
            Müəllim Dashboard
          </h1>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Mənim Dərslərim</h3>
              <p className="text-3xl font-bold text-primary">12</p>
              <p className="text-sm text-gray-500 mt-1">3 yeni</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Aktiv Tələbələr</h3>
              <p className="text-3xl font-bold text-accent">156</p>
              <p className="text-sm text-gray-500 mt-1">+12 bu həftə</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Ortalama Nəticə</h3>
              <p className="text-3xl font-bold text-green-600">87%</p>
              <p className="text-sm text-gray-500 mt-1">+3% artım</p>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <span className="text-primary text-2xl">📚</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-4">Dərslərim</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Mövcud dərslərinizi idarə edin və yenilərini yaradın
              </p>
              <button className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-primary-700 transition-colors">
                Dərslərə Bax
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <span className="text-accent text-2xl">📝</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-4">İmtahanlar</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Test və imtahanları yaradın və nəticələri izləyin
              </p>
              <button className="w-full bg-accent text-white py-2 px-4 rounded hover:bg-accent-600 transition-colors">
                İmtahanlara Bax
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-2xl">👥</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-4">Tələbələr</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Tələbələrinizin irəliləyişini izləyin
              </p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                Tələbələrə Bax
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Son Fəaliyyətlər</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Riyaziyyat: Funksialar dərsi yeniləndi</p>
                  <p className="text-sm text-gray-500">2 saat əvvəl</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  Yeniləndi
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Yeni tələbə qeydiyyatı</p>
                  <p className="text-sm text-gray-500">5 saat əvvəl</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  Yeni
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-900">İmtahan nəticələri emal edildi</p>
                  <p className="text-sm text-gray-500">1 gün əvvəl</p>
                </div>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                  Tamamlandı
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}