import React, { useState } from 'react';
import { 
  Card, Typography, Space, Button, Divider, Row, Col, 
  Avatar, Tag, Tabs, Form, Input, App, Badge
} from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  BuildOutlined,
  KeyOutlined,
  BellOutlined,
  HistoryOutlined,
  EditOutlined,
  SaveOutlined,
  SafetyCertificateOutlined,
  ArrowRightOutlined
} from '@ant-design/icons';
import { useAuthStore } from '@/stores';
import { roleDisplayNames } from '@/types';
import styles from './Profile.module.css';

const { Title, Text, Paragraph } = Typography;

export const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const { message } = App.useApp();
  const [isEditing, setIsEditing] = useState(false);
  
  const activities = [
    { title: 'Mengajukan Peminjaman DT 1234 BA', time: '2 jam yang lalu', type: 'appointment' },
    { title: 'Memperbarui profil', time: '1 hari yang lalu', type: 'settings' },
    { title: 'Mengembalikan Mobil Dinas Toyota Hilux', time: '3 hari yang lalu', type: 'return' },
    { title: 'BAST Digital ditandatangani', time: '5 hari yang lalu', type: 'signature' },
  ];

  const handleUpdateProfile = () => {
    setIsEditing(false);
    message.success('Informasi profil berhasil diperbarui');
  };

  const renderBasicInfo = () => (
    <div className={styles.infoSection}>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Title level={5}>Informasi Kontak</Title>
          <div className={styles.infoItem}>
            <Space align="start">
              <MailOutlined style={{ color: 'var(--color-primary)', marginTop: 4 }} />
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>EMAIL PEMERINTAH</Text><br />
                <Text strong>{user?.email || '—'}</Text>
              </div>
            </Space>
          </div>
          <div className={styles.infoItem}>
            <Space align="start">
              <PhoneOutlined style={{ color: 'var(--color-primary)', marginTop: 4 }} />
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>NOMOR TELEPON</Text><br />
                <Text strong>{user?.phone || '—'}</Text>
              </div>
            </Space>
          </div>
        </Col>

        <Divider style={{ margin: '0' }} />

        <Col span={24}>
          <Title level={5}>Organisasi</Title>
          <div className={styles.infoItem}>
            <Space align="start">
              <BuildOutlined style={{ color: 'var(--color-primary)', marginTop: 4 }} />
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>OPD / INSTANSI</Text><br />
                <Text strong>{user?.opdName || '—'}</Text>
              </div>
            </Space>
          </div>
          <div className={styles.infoItem}>
            <Space align="start">
              <UserOutlined style={{ color: 'var(--color-primary)', marginTop: 4 }} />
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>JABATAN</Text><br />
                <Text strong>{user?.position || '—'}</Text>
              </div>
            </Space>
          </div>
        </Col>
      </Row>
    </div>
  );

  const renderRecentActivity = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {activities.map((item, index) => (
        <div key={index} className={styles.activityItem}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text strong>{item.title}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{item.time}</Text>
          </div>
          <div style={{ marginTop: 4 }}>
            <Tag>Selesai</Tag>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSecurity = () => (
    <Form layout="vertical" style={{ maxWidth: 400 }}>
      <Form.Item label="Password Lama" name="oldPassword">
        <Input.Password placeholder="••••••••" />
      </Form.Item>
      <Form.Item label="Password Baru" name="newPassword">
        <Input.Password placeholder="••••••••" />
      </Form.Item>
      <Form.Item label="Konfirmasi Password Baru" name="confirmPassword">
        <Input.Password placeholder="••••••••" />
      </Form.Item>
      <Button type="primary" icon={<SaveOutlined />}>Ganti Password</Button>
      
      <Divider />
      <div style={{ padding: '16px', background: '#F0FDFA', borderRadius: 12, border: '1px solid #CCFBF1' }}>
        <Space align="start">
          <SafetyCertificateOutlined style={{ color: '#0D9488', fontSize: 20 }} />
          <div>
            <Text strong style={{ color: '#0F766E' }}>Verifikasi 2-Faktor</Text><br />
            <Text type="secondary" style={{ fontSize: 12 }}>Lapisan keamanan tambahan dengan kode yang dikirim ke email Anda.</Text>
            <br />
            <Button size="small" type="link" style={{ padding: 0 }}>Aktifkan Sekarang</Button>
          </div>
        </Space>
      </div>
    </Form>
  );

  return (
    <div className={styles.container}>
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={8}>
          <Card className={styles.profileCard} variant="borderless">
            <div className={styles.profileCover} />
            <div className={styles.avatarSection}>
              <Avatar 
                size={120} 
                src={user?.avatar} 
                className={styles.profileAvatar}
                icon={<UserOutlined />}
              />
              <div style={{ marginTop: 16 }}>
                <Title level={4} style={{ margin: 0 }}>{user?.name}</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>NIP. {user?.nip}</Text>
                <div style={{ marginTop: 8 }}>
                  <Tag color="blue" className={styles.roleTag}>
                    {user?.role ? roleDisplayNames[user.role] : 'ASN'}
                  </Tag>
                </div>
              </div>
            </div>

            <div className={styles.statsSection}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>12</span>
                <span className={styles.statLabel}>Pinjam</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>85</span>
                <span className={styles.statLabel}>Skor</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>3</span>
                <span className={styles.statLabel}>Aktif</span>
              </div>
            </div>

            <div style={{ padding: '0 24px 24px' }}>
              <Button 
                block 
                icon={isEditing ? <SaveOutlined /> : <EditOutlined />} 
                type={isEditing ? 'primary' : 'default'}
                onClick={() => isEditing ? handleUpdateProfile() : setIsEditing(true)}
              >
                {isEditing ? 'Simpan' : 'Edit Profil'}
              </Button>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card className={styles.tabsCard} variant="borderless">
            <Tabs
              defaultActiveKey="1"
              items={[
                {
                  key: '1',
                  label: <Space><UserOutlined />Profil Dasar</Space>,
                  children: renderBasicInfo(),
                },
                {
                  key: '2',
                  label: <Space><HistoryOutlined />Aktivitas</Space>,
                  children: renderRecentActivity(),
                },
                {
                  key: '3',
                  label: <Space><KeyOutlined />Keamanan</Space>,
                  children: renderSecurity(),
                },
                {
                  key: '4',
                  label: (
                    <Badge count={2} size="small" offset={[10, 0]}>
                      <Space orientation="vertical">
                        <BellOutlined />
                        Preferensi
                      </Space>
                    </Badge>
                  ),
                  children: (
                    <div style={{ padding: 24, textAlign: 'center' }}>
                      <Text type="secondary">Pengaturan notifikasi dan preferensi tampilan.</Text>
                      <Paragraph style={{ marginTop: 16 }}>
                        Fitur penyesuaian tampilan dan notifikasi akan segera hadir.
                      </Paragraph>
                    </div>
                  ),
                },
              ]}
            />
          </Card>

          {/* SOP Badge for Profile Completion */}
          <Card style={{ marginTop: 24, borderRadius: 16, background: '#F8FAFC' }} variant="borderless">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Space size={16}>
                <div style={{ 
                  width: 48, height: 48, borderRadius: 24, 
                  background: '#1E3A8A', color: '#fff', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center' 
                }}>
                  <SafetyCertificateOutlined style={{ fontSize: 24 }} />
                </div>
                <div>
                  <Text strong>Status Akun ASN Terverifikasi</Text><br />
                  <Text type="secondary" style={{ fontSize: 12 }}>Akun Anda telah disinkronkan dengan data SIASN BKN Kota Baubau.</Text>
                </div>
              </Space>
              <Button type="text" icon={<ArrowRightOutlined />}>Detail</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProfilePage;
