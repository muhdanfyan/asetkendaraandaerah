import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Divider, Row, Col, App } from 'antd';
import { UserOutlined, LockOutlined, CarOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { demoAccounts } from '@/mocks/users';
import { roleDisplayNames } from '@/types';
import type { UserRole } from '@/types';
import styles from './Login.module.css';

const { Title, Text, Paragraph } = Typography;

const roleIcons: Record<UserRole, string> = {
  super_admin: '👑',
  walikota: '🏛️',
  kepala_opd: '👔',
  admin_opd: '💼',
  pemohon: '📋',
  operator: '🚗',
  bendahara: '💰',
  mekanik: '🔧',
  auditor: '🔍',
};

const LoginContent: React.FC = () => {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { login, isLoading } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [form] = Form.useForm();

  const handleDemoLogin = async (role: UserRole) => {
    const account = demoAccounts.find(acc => acc.role === role);
    if (account) {
      setSelectedRole(role);
      form.setFieldsValue({ nip: account.nip, password: 'demo123' });
      
      const success = await login(account.nip, 'demo123');
      if (success) {
        message.success(`Selamat datang, ${account.name}!`);
        navigate('/');
      } else {
        message.error('Gagal masuk. Silakan coba lagi.');
      }
    }
  };

  const handleSubmit = async (values: { nip: string; password: string }) => {
    const success = await login(values.nip, values.password);
    if (success) {
      message.success('Login berhasil!');
      navigate('/');
    } else {
      message.error('NIP atau password salah');
    }
  };

  return (
    <div className={styles.container}>
      {/* Background decoration */}
      <div className={styles.bgDecoration}>
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.circle3} />
      </div>

      <div className={styles.content}>
        {/* Left side - Branding */}
        <div className={styles.branding}>
          <div className={styles.logoWrapper}>
            <div className={styles.logo}>
              <CarOutlined />
            </div>
            <div className={styles.logoText}>
              <Title level={2} className={styles.appName}>SIMAKA-D</Title>
              <Text className={styles.appSubtitle}>
                Sistem Informasi Manajemen Aset<br />
                Kendaraan & Alat Daerah
              </Text>
            </div>
          </div>
          <Paragraph className={styles.description}>
            Platform terintegrasi untuk pengelolaan aset kendaraan dan alat berat
            di lingkungan Pemerintah Kota Baubau. Tingkatkan efisiensi, transparansi,
            dan akuntabilitas pengelolaan aset daerah.
          </Paragraph>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📊</span>
              <Text>Dashboard Real-time</Text>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🗺️</span>
              <Text>Pelacakan GPS</Text>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📅</span>
              <Text>Jadwal Pemeliharaan</Text>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📝</span>
              <Text>Workflow Peminjaman</Text>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className={styles.loginCard} variant="borderless">
          <Title level={3} className={styles.loginTitle}>Masuk ke Sistem</Title>
          <Text type="secondary" className={styles.loginSubtitle}>
            Gunakan NIP dan password Anda, atau pilih akun demo di bawah
          </Text>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            className={styles.form}
            size="large"
          >
            <Form.Item
              name="nip"
              label="NIP"
              rules={[{ required: true, message: 'Masukkan NIP Anda' }]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Masukkan NIP"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Masukkan password' }]}
            >
              <Input.Password 
                prefix={<LockOutlined />} 
                placeholder="Masukkan password"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={isLoading && !selectedRole}
                className={styles.loginButton}
              >
                Masuk
              </Button>
            </Form.Item>
          </Form>

          <Divider>atau masuk sebagai demo</Divider>

          <div className={styles.demoSection}>
            <Text type="secondary" className={styles.demoHint}>
              Klik salah satu role untuk mencoba sistem
            </Text>
            <Row gutter={[8, 8]} className={styles.demoGrid}>
              {demoAccounts.map((account) => (
                <Col span={8} key={account.role}>
                  <Button
                    className={`${styles.demoButton} ${selectedRole === account.role ? styles.selected : ''}`}
                    onClick={() => handleDemoLogin(account.role)}
                    loading={isLoading && selectedRole === account.role}
                    block
                  >
                    <span className={styles.roleIcon}>{roleIcons[account.role]}</span>
                    <span className={styles.roleName}>{roleDisplayNames[account.role]}</span>
                  </Button>
                </Col>
              ))}
            </Row>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <Text type="secondary">
          © 2024 Pemerintah Kota Baubau • Dinas Komunikasi dan Informatika
        </Text>
      </div>
    </div>
  );
};

export const LoginPage: React.FC = () => (
  <App>
    <LoginContent />
  </App>
);

export default LoginPage;
