import React, { useState } from 'react';
import { 
  Card, Typography, Space, Button, Divider,
  Row, Col, Empty, App
} from 'antd';
import { 
  CheckCircleOutlined, 
  InfoCircleOutlined,
  WarningOutlined,
  DeleteOutlined,
  InboxOutlined,
  EyeOutlined
} from '@ant-design/icons';
import styles from './Notifications.module.css';

const { Title, Text, Paragraph } = Typography;

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'success' | 'task';
  read: boolean;
}

export const NotificationsPage: React.FC = () => {
  const { message: antdMessage } = App.useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Jadwal Pemeliharaan DT 1234 BA',
      message: 'Kendaraan Toyota Hilux dijadwalkan untuk servis rutin dalam 2 hari kedepan.',
      time: '10 menit yang lalu',
      type: 'warning',
      read: false,
    },
    {
      id: '2',
      title: 'Peminjaman Disetujui',
      message: 'Permohonan peminjaman Anda untuk Mobil Pick-up Carry telah disetujui oleh Kepala UPTD.',
      time: '1 jam yang lalu',
      type: 'success',
      read: false,
    },
    {
      id: '3',
      title: 'Tagihan Baru (e-Billing)',
      message: 'Kode billing SIPD untuk peminjaman aset telah diterbitkan. Segera lakukan pembayaran.',
      time: '3 jam yang lalu',
      type: 'task',
      read: true,
    },
    {
      id: '4',
      title: 'Update Sistem v2.1.0',
      message: 'SIMAKA-D telah diperbarui. Lihat daftar perubahan pada halaman pengaturan.',
      time: '1 hari yang lalu',
      type: 'info',
      read: true,
    },
  ]);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    antdMessage.success('Semua notifikasi ditandai telah dibaca');
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    antdMessage.info('Notifikasi dihapus');
  };

  const filtered = notifications.filter(n => {
    if (activeTab === 'unread') return !n.read;
    return true;
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title level={4} style={{ margin: 0 }}>Pusat Notifikasi</Title>
        <Space>
          <Button icon={<CheckCircleOutlined />} onClick={handleMarkAllRead}>Tandai Semua Dibaca</Button>
          <Button danger icon={<DeleteOutlined />}>Bersihkan</Button>
        </Space>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={6}>
          <Card className={styles.filterCard} variant="borderless">
            <Title level={5}>Filter</Title>
            <Divider style={{ margin: '12px 0' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Button 
                type={activeTab === 'all' ? 'primary' : 'text'} 
                block 
                style={{ textAlign: 'left' }}
                onClick={() => setActiveTab('all')}
              >
                Semua Notifikasi ({notifications.length})
              </Button>
              <Button 
                type={activeTab === 'unread' ? 'primary' : 'text'} 
                block 
                style={{ textAlign: 'left' }}
                onClick={() => setActiveTab('unread')}
              >
                Belum Dibaca ({notifications.filter(n => !n.read).length})
              </Button>
              <Button type="text" block style={{ textAlign: 'left' }}>Pesan Penting (0)</Button>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={18}>
          <Card className={styles.listCard} variant="borderless">
            {filtered.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Tidak ada notifikasi" />
            ) : (
              filtered.map(item => (
                <div key={item.id} className={`${styles.notifItem} ${item.read ? styles.read : ''}`}>
                  <div className={styles.notifIcon}>
                    {item.type === 'warning' && <WarningOutlined style={{ color: '#F59E0B' }} />}
                    {item.type === 'success' && <CheckCircleOutlined style={{ color: '#10B981' }} />}
                    {item.type === 'info' && <InfoCircleOutlined style={{ color: '#3B82F6' }} />}
                    {item.type === 'task' && <InboxOutlined style={{ color: '#6366F1' }} />}
                  </div>
                  <div className={styles.notifContent}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text strong style={{ fontSize: 16 }}>{item.title}</Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>{item.time}</Text>
                    </div>
                    <Paragraph style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
                      {item.message}
                    </Paragraph>
                    <div className={styles.notifFooter}>
                      <Space>
                        <Button type="link" size="small" icon={<EyeOutlined />}>Lihat Detail</Button>
                        {!item.read && <Button type="link" size="small" icon={<CheckCircleOutlined />}>Tandai Dibaca</Button>}
                        <Button type="link" danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(item.id)}>Hapus</Button>
                      </Space>
                    </div>
                  </div>
                </div>
              ))
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default NotificationsPage;
