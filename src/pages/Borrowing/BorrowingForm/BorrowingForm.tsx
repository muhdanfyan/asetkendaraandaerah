import React, { useState, useMemo } from 'react';
import { 
  Form, Input, Button, Card, Row, Col, Select, DatePicker, 
  Typography, Breadcrumb, Space, App, Steps, Divider, Alert,
  InputNumber, Upload, Tag
} from 'antd';
import { 
  SendOutlined, 
  LeftOutlined, 
  CarOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  HistoryOutlined,
  InfoCircleOutlined,
  InboxOutlined
} from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { mockVehicles, mockEquipment } from '@/mocks';
import { useAuthStore } from '@/stores';
import { purposeDisplayNames } from '@/types';
import styles from './BorrowingForm.module.css';

const { Title, Text, Paragraph } = Typography;
const { RangePicker } = DatePicker;
const { Dragger } = Upload;

export const BorrowingFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  
  const [loading, setLoading] = useState(false);
  const currentStep = 0; // Fixed for now as it's a single page form

  const availableAssets = useMemo(() => {
    return [...mockVehicles, ...mockEquipment].filter(a => a.status === 'tersedia');
  }, []);

  const handleSubmit = (_values: any) => {
    setLoading(true);
    // Simulate complex SOP-01 submission logic
    setTimeout(() => {
      setLoading(false);
      message.success('Permohonan peminjaman berhasil diajukan. Menunggu verifikasi Operator.');
      navigate('/peminjaman');
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Breadcrumb items={[
          { title: <Link to="/">Dashboard</Link> },
          { title: <Link to="/peminjaman">Daftar Peminjaman</Link> },
          { title: 'Ajukan Peminjaman' },
        ]} />
        <div style={{ marginTop: 16 }}>
          <Space>
            <Button icon={<LeftOutlined />} onClick={() => navigate(-1)} />
            <Title level={4} style={{ margin: 0 }}>Formulir Pengajuan Peminjaman Aset</Title>
          </Space>
        </div>
      </div>

      <Alert
        message="SOP-01 (Verifikasi & Approval)"
        description="Setiap pengajuan akan melalui verifikasi Operator dan approval Kepala UPTD/Kepala Dinas sebelum e-Billing diterbitkan."
        type="info"
        showIcon
        className={styles.alertBox}
      />

      <Steps
        current={currentStep}
        className={styles.steps}
        style={{ marginBottom: 32 }}
        items={[
          { title: 'Data Peminjaman', icon: <FileTextOutlined /> },
          { title: 'Verifikasi Teknis', icon: <CarOutlined /> },
          { title: 'Billing & BAST', icon: <HistoryOutlined /> },
        ]}
      />

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ 
          requesterName: user?.name,
          opdName: user?.opdName
        }}
      >
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            {/* Asset Selection */}
            <Card title={<div className={styles.sectionTitle}><CarOutlined /> Pilih Aset & Kendaraan</div>} className={styles.card} variant="borderless">
              <Form.Item 
                name="assetId" 
                label="Cari Aset yang Tersedia" 
                rules={[{ required: true, message: 'Pilih aset yang ingin dipinjam' }]}
              >
                <Select
                  showSearch
                  placeholder="Ketik nama kendaraan atau nomor polisi..."
                  optionFilterProp="children"
                  size="large"
                >
                  {availableAssets.map(asset => (
                    <Select.Option key={asset.id} value={asset.id}>
                      <div className={styles.assetSelectOption}>
                        <Space>
                          <div className={styles.assetThumb}>
                            <CarOutlined />
                          </div>
                          <div>
                            <Text strong>{asset.name}</Text>
                            <br />
                            <Text type="secondary" style={{ fontSize: 12 }}>{asset.plateNumber || asset.registrationNumber}</Text>
                          </div>
                        </Space>
                        <Tag color="green">Siap Pakai</Tag>
                      </div>
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item 
                    name="dateRange" 
                    label="Periode Penggunaan" 
                    rules={[{ required: true, message: 'Tentukan tanggal mulai dan selesai' }]}
                  >
                    <RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="passengers" label="Estimasi Penumpang (Opsional)">
                    <InputNumber style={{ width: '100%' }} min={1} max={50} placeholder="Contoh: 5" />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            {/* Purpose & Destination */}
            <Card title={<div className={styles.sectionTitle}><EnvironmentOutlined /> Tujuan & Lokasi</div>} className={styles.card} variant="borderless">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="purpose" label="Peruntukan Peminjaman" rules={[{ required: true }]}>
                    <Select placeholder="Pilih alasan peminjaman">
                      {Object.entries(purposeDisplayNames).map(([key, label]) => (
                        <Select.Option key={key} value={key}>{label}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="destination" label="Lokasi Tujuan (Detail)" rules={[{ required: true }]}>
                    <Input placeholder="Contoh: Lapangan Merdeka / Lokasi Proyek Jalan..." />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item name="purposeDescription" label="Deskripsi Kegiatan" rules={[{ required: true }]}>
                    <Input.TextArea rows={4} placeholder="Jelaskan detail kegiatan yang akan dilakukan..." />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            {/* Info Card */}
            <Card className={styles.card} variant="borderless">
              <Title level={5}>Informasi Pemohon</Title>
              <Paragraph style={{ fontSize: 13 }}>
                <Text type="secondary">Nama:</Text> <br />
                <Text strong>{user?.name}</Text>
                <br /><br />
                <Text type="secondary">OPD:</Text> <br />
                <Text strong>{user?.opdName || 'Sekretariat Daerah'}</Text>
              </Paragraph>
              <Divider />
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <InfoCircleOutlined style={{ color: 'var(--color-primary)', marginTop: 4 }} />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Dengan menekan tombol 'Ajukan', Anda menyetujui seluruh ketentuan penggunaan aset daerah sesuai Perwali No. 24/2026.
                </Text>
              </div>
            </Card>

            {/* Upload Section */}
            <Card title={<div className={styles.sectionTitle}><FileTextOutlined /> Unggah Dokumen</div>} className={styles.card} variant="borderless">
              <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                Unggah Surat Tugas atau RAB (PDF, maks 10MB)
              </Text>
              <Dragger className={styles.uploadDragger}>
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">Klik/Tarik file ke sini</p>
              </Dragger>
            </Card>

            <div className={styles.footer}>
              <Button size="large" onClick={() => navigate(-1)}>Batal</Button>
              <Button type="primary" size="large" icon={<SendOutlined />} htmlType="submit" loading={loading} block>
                Ajukan Peminjaman
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default BorrowingFormPage;
