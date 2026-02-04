import React from 'react';
import { Layout, Button, Badge, Dropdown, Avatar, Space, Typography, Switch, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  SunOutlined,
  MoonOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useThemeStore, useNotificationStore } from '@/stores';
import { roleDisplayNames } from '@/types';
import styles from './Header.module.css';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar, mode, toggleMode } = useThemeStore();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotificationStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profil Saya',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Pengaturan',
      onClick: () => navigate('/settings'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Keluar',
      danger: true,
      onClick: handleLogout,
    },
  ];

  const notificationItems: MenuProps['items'] = [
    {
      key: 'header',
      label: (
        <div className={styles.notificationHeader}>
          <Text strong>Notifikasi</Text>
          {unreadCount > 0 && (
            <Button type="link" size="small" onClick={markAllAsRead}>
              Tandai semua dibaca
            </Button>
          )}
        </div>
      ),
      disabled: true,
    },
    { type: 'divider' },
    ...notifications.slice(0, 5).map((notif) => ({
      key: notif.id,
      label: (
        <div 
          className={`${styles.notificationItem} ${!notif.read ? styles.unread : ''}`}
          onClick={() => {
            markAsRead(notif.id);
            if (notif.link) navigate(notif.link);
          }}
        >
          <div className={styles.notificationContent}>
            <Text strong className={styles.notificationTitle}>{notif.title}</Text>
            <Text type="secondary" className={styles.notificationMessage}>{notif.message}</Text>
            <Text type="secondary" className={styles.notificationTime}>
              {formatTimeAgo(notif.timestamp)}
            </Text>
          </div>
        </div>
      ),
    })),
    { type: 'divider' },
    {
      key: 'viewAll',
      label: (
        <div className={styles.viewAllNotifications}>
          <Button type="link" onClick={() => navigate('/notifications')}>
            Lihat semua notifikasi
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AntHeader className={styles.header}>
      <div className={styles.leftSection}>
        <Button
          type="text"
          icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleSidebar}
          className={styles.triggerButton}
        />
      </div>

      <div className={styles.rightSection}>
        {/* Dark Mode Toggle */}
        <Tooltip title={mode === 'light' ? 'Mode Gelap' : 'Mode Terang'}>
          <div className={styles.themeToggle}>
            <SunOutlined className={mode === 'light' ? styles.activeIcon : ''} />
            <Switch 
              size="small" 
              checked={mode === 'dark'} 
              onChange={toggleMode}
              className={styles.themeSwitch}
            />
            <MoonOutlined className={mode === 'dark' ? styles.activeIcon : ''} />
          </div>
        </Tooltip>

        {/* Notifications */}
        <Dropdown
          menu={{ items: notificationItems }}
          trigger={['click']}
          placement="bottomRight"
          classNames={{ root: styles.notificationDropdown }}
        >
          <Badge count={unreadCount} size="small" offset={[-2, 2]}>
            <Button
              type="text"
              icon={<BellOutlined />}
              className={styles.iconButton}
            />
          </Badge>
        </Dropdown>

        {/* User Menu */}
        <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
          <Space className={styles.userMenu}>
            <Avatar 
              src={user?.avatar} 
              icon={<UserOutlined />}
              size={36}
              style={{ backgroundColor: '#1E3A8A' }}
            />
            <div className={styles.userInfo}>
              <Text strong className={styles.userName}>{user?.name}</Text>
              <Text type="secondary" className={styles.userRole}>
                {user?.role ? roleDisplayNames[user.role] : ''}
              </Text>
            </div>
          </Space>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

// Helper function
function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit yang lalu`;
  if (hours < 24) return `${hours} jam yang lalu`;
  return `${days} hari yang lalu`;
}

export default Header;
