import React from 'react';
import { Layout, Breadcrumb } from 'antd';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { HomeOutlined } from '@ant-design/icons';
import { Sidebar } from '../Sidebar';
import { Header } from '../Header';
import { useThemeStore } from '@/stores';
import styles from './AppLayout.module.css';

const { Content } = Layout;

const breadcrumbNameMap: Record<string, string> = {
  '/': 'Dashboard',
  '/assets': 'Aset Kendaraan',
  '/assets/new': 'Tambah Aset',
  '/peminjaman': 'Peminjaman',
  '/peminjaman/new': 'Ajukan Peminjaman',
  '/tracking': 'Pelacakan',
  '/maintenance': 'Pemeliharaan',
  '/maintenance/new': 'Tambah Jadwal',
  '/reports': 'Laporan',
  '/users': 'Pengguna',
  '/settings': 'Pengaturan',
  '/profile': 'Profil Saya',
};

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const { sidebarCollapsed } = useThemeStore();
  
  const pathSnippets = location.pathname.split('/').filter(i => i);
  
  const breadcrumbItems = [
    {
      key: 'home',
      title: (
        <Link to="/">
          <HomeOutlined />
        </Link>
      ),
    },
    ...pathSnippets.map((_, index) => {
      const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
      const isLast = index === pathSnippets.length - 1;
      const name = breadcrumbNameMap[url] || pathSnippets[index];
      
      return {
        key: url,
        title: isLast ? (
          <span>{name}</span>
        ) : (
          <Link to={url}>{name}</Link>
        ),
      };
    }),
  ];

  return (
    <Layout className={styles.layout}>
      <Sidebar />
      <Layout 
        className={styles.mainLayout}
        style={{ marginLeft: sidebarCollapsed ? 80 : 280 }}
      >
        <Header />
        <Content className={styles.content}>
          {location.pathname !== '/' && (
            <Breadcrumb
              items={breadcrumbItems}
              className={styles.breadcrumb}
            />
          )}
          <div className={styles.pageContent}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
