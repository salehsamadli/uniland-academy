'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">UniLand Academy</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="#courses" className="text-gray-600 hover:text-primary">
                Kurslar
              </Link>
              <Link href="#about" className="text-gray-600 hover:text-primary">
                Haqqımızda
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-primary">
                Əlaqə
              </Link>
            </nav>
            <div className="flex space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    Xoş gəlmisiniz, {user.name} {user.surname}
                  </span>
                  {user.role === 'STUDENT' && (
                    <Link
                      href="#my-courses"
                      className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors"
                    >
                      Mənim Dərslərim
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Çıxış
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Daxil ol
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
            İmtahan Hazırlığının
            <span className="text-accent block">Ən Yaxşı Platforması</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            UniLand Academy ilə imtahanlara keyfiyyətli hazırlıq. Peşəkar müəllimlər, 
            müasir metodlar və fərdi yanaşma ilə uğura doğru addım at.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <div className="text-center">
                <p className="text-lg text-gray-600 mb-4">
                  Sizin üçün hazırlanmış dərslər və imtahanlar!
                </p>
                <Link
                  href="#my-courses"
                  className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-accent-600 transition-colors inline-block"
                >
                  Dərslərə Başla
                </Link>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-accent-600 transition-colors"
                >
                  İndi Başla
                </Link>
                <Link
                  href="#courses"
                  className="bg-white text-primary px-8 py-3 rounded-lg text-lg font-semibold border border-primary hover:bg-primary-50 transition-colors"
                >
                  Kursları Gör
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Features Section */}
        <section id="courses" className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">Xüsusiyyətlərimiz</h2>
            <p className="text-gray-600 text-lg">Niyə UniLand Academy seçməlisiniz?</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-accent text-2xl">🎓</span>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Peşəkar Müəllimlər</h3>
              <p className="text-gray-600">
                Sahələrində mütəxəssis, təcrübəli müəllimlər tərəfindən hazırlanmış dərslər.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-accent text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Müasir Test Sistemi</h3>
              <p className="text-gray-600">
                İnteraktiv testlər və real imtahan şəraitində hazırlıq imkanları.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-accent text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">Çevik Təhsil</h3>
              <p className="text-gray-600">
                İstədiyiniz vaxt və yerdə öyrənin. 24/7 platform çıxışı.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-24 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-gray-600">Uğurlu Tələbə</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Kurs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">25+</div>
              <div className="text-gray-600">Müəllim</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600">Uğur Nisbəti</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white mt-24 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">UniLand Academy</h3>
              <p className="text-primary-200">
                İmtahan hazırlığında ən etibarlı tərəfdaşınız.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kurslar</h4>
              <ul className="space-y-2 text-primary-200">
                <li>Riyaziyyat</li>
                <li>Fizika</li>
                <li>Kimya</li>
                <li>İngilis dili</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Şirkət</h4>
              <ul className="space-y-2 text-primary-200">
                <li>Haqqımızda</li>
                <li>Komanda</li>
                <li>Karyera</li>
                <li>Xəbərlər</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Əlaqə</h4>
              <ul className="space-y-2 text-primary-200">
                <li>info@uniland.az</li>
                <li>+994 50 123 45 67</li>
                <li>Bakı, Azərbaycan</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-700 mt-8 pt-8 text-center text-primary-200">
            <p>&copy; 2025 UniLand Academy. Bütün hüquqlar qorunur.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}