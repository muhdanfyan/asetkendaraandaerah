import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout';
import { ProtectedRoute } from './ProtectedRoute';
import { LoadingSpinner } from '@/components/common';

// Lazy load pages for code splitting
const LoginPage = React.lazy(() => import('@/pages/Login'));
const DashboardPage = React.lazy(() => import('@/pages/Dashboard'));
const AssetsPage = React.lazy(() => import('@/pages/Assets'));
const AssetDetailPage = React.lazy(() => import('@/pages/Assets').then(m => ({ default: m.AssetDetailPage })));
const AssetFormPage = React.lazy(() => import('@/pages/Assets').then(m => ({ default: m.AssetFormPage })));
const BorrowingPage = React.lazy(() => import('@/pages/Borrowing').then(m => ({ default: m.BorrowingPage })));
const BorrowingFormPage = React.lazy(() => import('@/pages/Borrowing').then(m => ({ default: m.BorrowingFormPage })));
const TrackingPage = React.lazy(() => import('@/pages/Tracking'));
const MaintenancePage = React.lazy(() => import('@/pages/Maintenance').then(m => ({ default: m.MaintenancePage })));
const MaintenanceFormPage = React.lazy(() => import('@/pages/Maintenance').then(m => ({ default: m.MaintenanceFormPage })));
const UsersPage = React.lazy(() => import('@/pages/Users').then(m => ({ default: m.UsersPage })));
const SettingsPage = React.lazy(() => import('@/pages/Settings').then(m => ({ default: m.SettingsPage })));
const ProfilePage = React.lazy(() => import('@/pages/Profile').then(m => ({ default: m.ProfilePage })));
const NotificationsPage = React.lazy(() => import('@/pages/Notifications').then(m => ({ default: m.NotificationsPage })));
const ReportsPage = React.lazy(() => import('@/pages/Reports').then(m => ({ default: m.ReportsPage })));

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <React.Suspense fallback={<LoadingSpinner fullPage />}>
        <LoginPage />
      </React.Suspense>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <DashboardPage />
          </React.Suspense>
        ),
      },
      {
        path: 'assets',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <AssetsPage />
          </React.Suspense>
        ),
      },
      {
        path: 'assets/:id',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <AssetDetailPage />
          </React.Suspense>
        ),
      },
      {
        path: 'assets/new',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <AssetFormPage />
          </React.Suspense>
        ),
      },
      {
        path: 'assets/edit/:id',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <AssetFormPage />
          </React.Suspense>
        ),
      },
      {
        path: 'peminjaman',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <BorrowingPage />
          </React.Suspense>
        ),
      },
      {
        path: 'peminjaman/new',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <BorrowingFormPage />
          </React.Suspense>
        ),
      },
      {
        path: 'tracking',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <TrackingPage />
          </React.Suspense>
        ),
      },
      {
        path: 'maintenance',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <MaintenancePage />
          </React.Suspense>
        ),
      },
      {
        path: 'maintenance/new',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <MaintenanceFormPage />
          </React.Suspense>
        ),
      },
      {
        path: 'reports',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <ReportsPage />
          </React.Suspense>
        ),
      },
      {
        path: 'users',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <UsersPage />
          </React.Suspense>
        ),
      },
      {
        path: 'settings',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <SettingsPage />
          </React.Suspense>
        ),
      },
      {
        path: 'profile',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <ProfilePage />
          </React.Suspense>
        ),
      },
      {
        path: 'notifications',
        element: (
          <React.Suspense fallback={<LoadingSpinner />}>
            <NotificationsPage />
          </React.Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
