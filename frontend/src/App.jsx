import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import SignupPage from './pages/auth/SignupPage.jsx';
import AccountSettingsPage from './pages/auth/AccountSettingsPage.jsx';
import ClubDirectoryPage from './pages/clubs/ClubDirectoryPage.jsx';
import StaffClubManagementPage from './pages/clubs/StaffClubManagementPage.jsx';
import MyMembershipsPage from './pages/memberships/MyMembershipsPage.jsx';
import BoardMembershipQueuePage from './pages/memberships/BoardMembershipQueuePage.jsx';
import BoardSurveyBuilderPage from './pages/surveys/BoardSurveyBuilderPage.jsx';
import StudentSurveysPage from './pages/surveys/StudentSurveysPage.jsx';
import EventsListPage from './pages/events/EventsListPage.jsx';
import MyRegistrationsPage from './pages/events/MyRegistrationsPage.jsx';
import BoardEventsAttendancePage from './pages/events/BoardEventsAttendancePage.jsx';
import SummaryReportsPage from './pages/reports/SummaryReportsPage.jsx';

const ROLE_META = {
  staff: {
    badge: 'SKS / Personel',
    subtitle:
      'Tüm öğrenci kulüplerini yönetin, yönetim kurulu yetkilendirmelerini düzenleyin ve genel katılım raporlarını tek ekrandan takip edin.',
    actions: [
      {
        to: '/staff/clubs',
        title: 'SKS Kulüp Yönetimi',
        desc: 'Yeni kulüp kaydı oluşturun, profilleri güncelleyin ve yönetim kurulu atayın.',
        accent: 'blue',
        icon: '🏛️',
      },
      {
        to: '/reports',
        title: 'Tüm Kulüpler Raporu',
        desc: 'Aktif üye, etkinlik ve anket özetlerini inceleyip Excel uyumlu CSV indirin.',
        accent: 'indigo',
        icon: '📊',
      },
      {
        to: '/clubs',
        title: 'Kulüp Rehberi',
        desc: 'Kampüsteki tüm aktif öğrenci kulüplerini ve faaliyet alanlarını görüntüleyin.',
        accent: 'teal',
        icon: '🧭',
      },
      {
        to: '/account',
        title: 'Hesabım & KVKK',
        desc: 'Hesap bilgilerinizi, AB sunucu onayınızı ve KVKK veri haklarınızı yönetin.',
        accent: 'slate',
        icon: '🛡️',
      },
    ],
  },
  board_member: {
    badge: 'Kulüp Yönetimi',
    subtitle:
      'Kulübünüzün üyelik başvurularını onaylayın, 5 dakikanın altında anket yayınlayın, etkinlik yoklaması alın ve canlı raporlara ulaşın.',
    actions: [
      {
        to: '/board/members',
        title: 'Üye Başvuruları',
        desc: 'Bekleyen öğrenci başvurularını onaylayın/reddedin ve aktif üye listesini yönetin.',
        accent: 'blue',
        icon: '👥',
      },
      {
        to: '/board/surveys',
        title: 'Anket Oluştur',
        desc: 'Çoktan seçmeli, puanlama ve kısa metin sorularıyla anonim/kimlikli anket yayınlayın.',
        accent: 'indigo',
        icon: '📝',
      },
      {
        to: '/board/events',
        title: 'Etkinlik & Yoklama',
        desc: 'Doğrudan yeni etkinlik oluşturun ve etkinlik sonrası katılımcı yoklaması alın.',
        accent: 'teal',
        icon: '📅',
      },
      {
        to: '/reports',
        title: 'Raporlar & CSV',
        desc: 'Kulüp katılım özetlerini görüntüleyin ve Türkçe karakter uyumlu CSV indirin.',
        accent: 'slate',
        icon: '📊',
      },
    ],
  },
  student: {
    badge: 'Öğrenci',
    subtitle:
      'Kampüsteki öğrenci kulüplerini keşfedin, etkinliklere tek tıkla kayıt olun ve aktif kulüp anketlerine katılarak görüş bildirin.',
    actions: [
      {
        to: '/events',
        title: 'Yaklaşan Etkinlikler',
        desc: 'Kulüp etkinliklerini arayın ve 1 dakikanın altında tek tıkla kayıt olun.',
        accent: 'blue',
        icon: '🎉',
      },
      {
        to: '/surveys',
        title: 'Aktif Anketler',
        desc: 'Anonim veya kimlikli kulüp anketlerini görüntüleyin ve güvenle yanıtlayın.',
        accent: 'indigo',
        icon: '📋',
      },
      {
        to: '/clubs',
        title: 'Kulüp Rehberi',
        desc: 'İlgi alanlarınıza göre kulüpleri inceleyin ve hemen üyelik başvurusu yapın.',
        accent: 'teal',
        icon: '🧭',
      },
      {
        to: '/memberships',
        title: 'Üyeliklerim',
        desc: 'Başvuru durumlarınızı, aktif kulüp üyeliklerinizi ve katılım tarihlerinizi izleyin.',
        accent: 'slate',
        icon: '🎓',
      },
    ],
  },
};

function DashboardHome() {
  const { user } = useAuth();
  const meta = ROLE_META[user.role] || ROLE_META.student;

  return (
    <main className="container page-content stack-lg">
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-eyebrow-row">
            <span className="hero-pill">{meta.badge}</span>
            <span className="hero-pill hero-pill-subtle">KVKK · Supabase EU</span>
          </div>
          <h2>Hoş geldiniz, {user.full_name}</h2>
          <p className="hero-subtitle">{meta.subtitle}</p>
        </div>
      </section>

      <section className="stack-md">
        <div className="section-heading-row">
          <h3>Hızlı İşlemler</h3>
          <span className="text-muted">Rolünüze özel kısayollar</span>
        </div>

        <div className="quick-grid">
          {meta.actions.map((item) => (
            <Link key={item.to} to={item.to} className={`quick-card quick-accent-${item.accent}`}>
              <div className="quick-card-top">
                <span className="quick-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="quick-arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" aria-hidden="true" />
        <p>ClubHub yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar />

      <div className="app-main">
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
          <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignupPage />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountSettingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/clubs"
            element={
              <ProtectedRoute>
                <ClubDirectoryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff/clubs"
            element={
              <ProtectedRoute allowedRoles={['staff']}>
                <StaffClubManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/memberships"
            element={
              <ProtectedRoute allowedRoles={['student', 'board_member']}>
                <MyMembershipsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/board/members"
            element={
              <ProtectedRoute allowedRoles={['board_member']}>
                <BoardMembershipQueuePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/surveys"
            element={
              <ProtectedRoute allowedRoles={['student', 'board_member']}>
                <StudentSurveysPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/board/surveys"
            element={
              <ProtectedRoute allowedRoles={['board_member']}>
                <BoardSurveyBuilderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/events"
            element={
              <ProtectedRoute allowedRoles={['student', 'board_member']}>
                <EventsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-registrations"
            element={
              <ProtectedRoute allowedRoles={['student', 'board_member']}>
                <MyRegistrationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/board/events"
            element={
              <ProtectedRoute allowedRoles={['board_member']}>
                <BoardEventsAttendancePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute allowedRoles={['board_member', 'staff']}>
                <SummaryReportsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
        </Routes>
      </div>

      <footer className="app-footer">
        <div className="container footer-inner">
          <span>ClubHub v1.0 · Öğrenci Kulüp Yönetim Platformu</span>
          <span>KVKK Uyumlu · Supabase EU (eu-central-1)</span>
        </div>
      </footer>
    </div>
  );
}
