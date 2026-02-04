import React from 'react';
import { Layout, Menu, Typography, Avatar, Divider, Button, Tooltip } from 'antd';
import {
  DashboardOutlined,
  CarOutlined,
  SwapOutlined,
  EnvironmentOutlined,
  ToolOutlined,
  BarChartOutlined,
  TeamOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore, useThemeStore } from '@/stores';
import { roleDisplayNames } from '@/types';
import type { UserRole } from '@/types';
import styles from './Sidebar.module.css';

const { Sider } = Layout;
const { Text, Title } = Typography;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  path: string;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
    path: '/',
    roles: ['super_admin', 'walikota', 'kepala_opd', 'admin_opd', 'pemohon', 'operator', 'bendahara', 'mekanik', 'auditor'],
  },
  {
    key: 'assets',
    icon: <CarOutlined />,
    label: 'Aset Kendaraan',
    path: '/assets',
    roles: ['super_admin', 'walikota', 'kepala_opd', 'admin_opd', 'pemohon', 'operator', 'bendahara', 'mekanik', 'auditor'],
  },
  {
    key: 'peminjaman',
    icon: <SwapOutlined />,
    label: 'Peminjaman',
    path: '/peminjaman',
    roles: ['super_admin', 'kepala_opd', 'admin_opd', 'pemohon', 'operator', 'auditor'],
  },
  {
    key: 'tracking',
    icon: <EnvironmentOutlined />,
    label: 'Pelacakan',
    path: '/tracking',
    roles: ['super_admin', 'walikota', 'kepala_opd', 'admin_opd', 'operator', 'auditor'],
  },
  {
    key: 'maintenance',
    icon: <ToolOutlined />,
    label: 'Pemeliharaan',
    path: '/maintenance',
    roles: ['super_admin', 'kepala_opd', 'admin_opd', 'operator', 'bendahara', 'mekanik', 'auditor'],
  },
  {
    key: 'reports',
    icon: <BarChartOutlined />,
    label: 'Laporan',
    path: '/reports',
    roles: ['super_admin', 'walikota', 'kepala_opd', 'admin_opd', 'bendahara', 'auditor'],
  },
  {
    key: 'users',
    icon: <TeamOutlined />,
    label: 'Pengguna',
    path: '/users',
    roles: ['super_admin'],
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Pengaturan',
    path: '/settings',
    roles: ['super_admin'],
  },
];

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { sidebarCollapsed, setSidebarCollapsed } = useThemeStore();

  const filteredMenuItems = menuItems.filter(
    item => user && item.roles.includes(user.role)
  );

  const selectedKey = menuItems.find(
    item => location.pathname === item.path || 
    (item.path !== '/' && location.pathname.startsWith(item.path))
  )?.path || '/';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Sider
      collapsible
      collapsed={sidebarCollapsed}
      onCollapse={setSidebarCollapsed}
      width={280}
      collapsedWidth={80}
      className={styles.sidebar}
      trigger={null}
    >
      <div className={styles.sidebarContent}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <div className={styles.logoIcon}>
            <CarOutlined />
          </div>
          {!sidebarCollapsed && (
            <div className={styles.logoText}>
              <Title level={4} className={styles.appName}>SIMAKA-D</Title>
              <Text className={styles.appSubtitle}>KOTA BAUBAU</Text>
            </div>
          )}
        </div>

        <Divider className={styles.divider} />

        {/* User Profile Section - Moved to Top */}
        <div className={styles.profileSection}>
          <div className={styles.profileContainer}>
            <Avatar 
              src={user?.avatar} 
              icon={<UserOutlined />} 
              size={sidebarCollapsed ? 40 : 64}
              className={styles.avatar}
            />
            {!sidebarCollapsed && (
              <div className={styles.profileInfo}>
                <Text strong className={styles.userName}>{user?.name}</Text>
                <Text className={styles.userRole}>
                  {user?.role ? roleDisplayNames[user.role] : ''}
                </Text>
              </div>
            )}
          </div>
        </div>

        <div className={styles.menuWrapper}>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            items={filteredMenuItems.map(item => ({
              key: item.path,
              icon: item.icon,
              label: <Link to={item.path}>{item.label}</Link>,
            }))}
            className={styles.menu}
          />
        </div>

        <div className={styles.sidebarFooter}>
          <Tooltip title={sidebarCollapsed ? 'Keluar' : ''} placement="right">
            <Button 
              type="text" 
              icon={<LogoutOutlined />} 
              onClick={handleLogout}
              className={styles.logoutButton}
              block
            >
              {!sidebarCollapsed && 'Keluar'}
            </Button>
          </Tooltip>
        </div>
      </div>
    </Sider>
  );
};

export default Sidebar;
