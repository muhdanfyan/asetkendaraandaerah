import React, { useState } from 'react';
import { 
  Card, Typography, Space, Button, Form, Input, 
  Switch, Divider, Row, Col, App, Upload, ColorPicker
} from 'antd';
import { 
  GlobalOutlined, 
  SettingOutlined, 
  LayoutOutlined,
  CloudUploadOutlined,
  SaveOutlined,
  RedoOutlined,
  EnvironmentOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import styles from './Settings.module.css';

const { Title, Text } = Typography;

export const SettingsPage: React.FC = () => {
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
  const [primaryColor, setPrimaryColor] = useState('#1E3A8A');

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Pengaturan sistem berhasil disimpan');
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title level={4} style={{ margin: 0 }}>Pengaturan Sistem</Title>
        <Text type="secondary">Konfigurasi global aplikasi SIMAKA-D</Text>
      </div>

      <Form layout="vertical" onFinish={handleSave}>
        {/* General Branding */}
        <Card title={<div className={styles.sectionTitle}><LayoutOutlined /> Identitas Aplikasi</div>} className={styles.card} variant="borderless">
          <div className={styles.brandingPreview}>
            <div style={{ 
              width: 48, height: 48, background: primaryColor, 
              borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 800, fontSize: 24
            }}>S</div>
            <div>
              <Text strong style={{ fontSize: 16 }}>Pratinjau Navigasi</Text><br />
              <Text type="secondary">Logo dan skema warna di sidebar</Text>
            </div>
          </div>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Nama Aplikasi" initialValue="SIMAKA-D" rules={[{ required: true }]}>
                <Input placeholder="Sistem Informasi Manajemen..." />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Slogan / Deskripsi Singkat" initialValue="Aset Daerah Kota Baubau">
                <Input placeholder="Tagline aplikasi" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Warna Utama Brand">
                <ColorPicker 
                  value={primaryColor} 
                  onChange={(color) => setPrimaryColor(color.toHexString())} 
                  showText
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Unggah Logo (PNG)">
                <Upload maxCount={1} listType="picture">
                  <Button icon={<CloudUploadOutlined />}>Pilih File</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Regional & Contact */}
        <Card title={<div className={styles.sectionTitle}><EnvironmentOutlined /> Informasi Daerah</div>} className={styles.card} variant="borderless">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Nama Pemerintah Daerah" initialValue="Pemerintah Kota Baubau" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Sekretariat" initialValue="UPTD Workshop & Alat Berat">
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Alamat Kantor" initialValue="Jl. Raya Palagimata No. 1, Kota Baubau, Sulawesi Tenggara">
                <Input.TextArea rows={2} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Email Kontak" initialValue="admin.aset@baubaukota.go.id">
                <Input prefix={<GlobalOutlined />} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Telepon/WhatsApp" initialValue="+62 811 4400 123">
                <Input />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* System & API */}
        <Card title={<div className={styles.sectionTitle}><SettingOutlined /> Fitur & Integrasi</div>} className={styles.card} variant="borderless">
          <Row gutter={24}>
            <Col span={24}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <Text strong>Integrasi e-Billing (SOP-01)</Text><br />
                  <Text type="secondary" style={{ fontSize: 12 }}>Hubungkan pengajuan dengan SIPD e-Billing Kota Baubau.</Text>
                </div>
                <Switch defaultChecked />
              </div>
              <Divider style={{ margin: '8px 0 16px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <Text strong>Validasi Geofencing (SOP-02)</Text><br />
                  <Text type="secondary" style={{ fontSize: 12 }}>Wajibkan GPS kendaraan berada pada radius tujuan operasional.</Text>
                </div>
                <Switch defaultChecked />
              </div>
              <Divider style={{ margin: '8px 0 16px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <Text strong>Auto-Update Maintenance</Text><br />
                  <Text type="secondary" style={{ fontSize: 12 }}>Beritahukan vendor secara otomatis saat jadwal pemeliharaan tiba.</Text>
                </div>
                <Switch />
              </div>
            </Col>
          </Row>
          
          <Divider />
          
          <div style={{ padding: '16px', background: '#FFF7ED', borderRadius: 12, border: '1px solid #FFEDD5' }}>
            <Space align="start">
              <InfoCircleOutlined style={{ color: '#F97316' }} />
              <div>
                <Text strong style={{ color: '#9A3412' }}>Informasi Versi</Text><br />
                <Text type="secondary" style={{ fontSize: 12 }}>SIMAKA-Dashboard v2.1.0-stable (Release 2026.02.05). Lisensi eksklusif Pemerintah Kota Baubau.</Text>
              </div>
            </Space>
          </div>
        </Card>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 40 }}>
          <Button size="large" icon={<RedoOutlined />}>Reset ke Default</Button>
          <Button type="primary" size="large" icon={<SaveOutlined />} htmlType="submit" loading={loading}>
            Simpan Perubahan
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default SettingsPage;
