import React, { useState } from 'react';
import { 
  Form, Input, Button, Card, Row, Col, Select, DatePicker, 
  InputNumber, Typography, Breadcrumb, Space, App, Divider
} from 'antd';
import { 
  SaveOutlined, 
  LeftOutlined, 
  ToolOutlined,
  UserOutlined,
  BuildOutlined,
  DollarOutlined
} from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { mockVehicles, mockEquipment } from '@/mocks';
import { maintenanceTypeNames, maintenancePriorityNames } from '@/types';
import styles from './Maintenance.module.css';

const { Title, Text } = Typography;

export const MaintenanceFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  
  const [loading, setLoading] = useState(false);

  const allAssets = useMemo(() => [...mockVehicles, ...mockEquipment], []);

  const handleSubmit = (_values: any) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Jadwal pemeliharaan berhasil ditambahkan');
      navigate('/maintenance');
    }, 1000);
  };

  return (
    <div className={styles.container} style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div className={styles.header}>
        <Breadcrumb items={[
          { title: <Link to="/">Dashboard</Link> },
          { title: <Link to="/maintenance">Pemeliharaan</Link> },
          { title: 'Tambah Jadwal' },
        ]} />
        <div style={{ marginTop: 16 }}>
          <Space>
            <Button icon={<LeftOutlined />} onClick={() => navigate(-1)} />
            <Title level={4} style={{ margin: 0 }}>Input Jadwal Pemeliharaan Baru</Title>
          </Space>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ priority: 'medium', type: 'routine' }}
      >
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            <Card title={<div className={styles.sectionTitle}><BuildOutlined /> Pilih Aset</div>} className={styles.filterCard} variant="borderless">
              <Form.Item name="assetId" label="Pilih Kendaraan / Alat Berat" rules={[{ required: true }]}>
                <Select showSearch optionFilterProp="children" placeholder="Ketik nama aset...">
                  {allAssets.map(asset => (
                    <Select.Option key={asset.id} value={asset.id}>
                      {asset.name} ({asset.plateNumber || asset.registrationNumber})
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="type" label="Jenis Pemeliharaan" rules={[{ required: true }]}>
                    <Select>
                      {Object.entries(maintenanceTypeNames).map(([key, label]) => (
                        <Select.Option key={key} value={key}>{label}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="priority" label="Prioritas" rules={[{ required: true }]}>
                    <Select>
                      {Object.entries(maintenancePriorityNames).map(([key, label]) => (
                        <Select.Option key={key} value={key}>{label}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item name="description" label="Deskripsi Pekerjaan / Keluhan" rules={[{ required: true }]}>
                    <Input.TextArea rows={3} placeholder="Jelaskan detail pekerjaan yang harus dilakukan..." />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            <Card title={<div className={styles.sectionTitle}><ToolOutlined /> Teknis & Biaya</div>} className={styles.filterCard} variant="borderless">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="scheduledDate" label="Tanggal Penjadwalan" rules={[{ required: true }]}>
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="vendor" label="Vendor / Bengkel (Opsional)">
                    <Input placeholder="Nama Bengkel / Vendor" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="totalCost" label="Estimasi Biaya">
                    <InputNumber 
                      style={{ width: '100%' }} 
                      formatter={value => `Rp ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                      parser={value => value!.replace(/Rp\s?|(\.*)/g, '')}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="mechanicName" label="Nama Mekanik PJ">
                    <Input placeholder="Nama penanggung jawab" prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card title={<div className={styles.sectionTitle}><DollarOutlined /> Ringkasan Anggaran</div>} className={styles.filterCard} variant="borderless">
              <Text type="secondary">Sumber Dana:</Text><br />
              <Text strong>APBD TA 2026 - UPTD Workshop</Text>
              <Divider style={{ margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text type="secondary">Sisa Pagu:</Text>
                <Text strong>Rp 450.000.000</Text>
              </div>
              <Divider style={{ margin: '16px 0' }} />
              <Button type="primary" size="large" icon={<SaveOutlined />} htmlType="submit" loading={loading} block>
                Simpan Jadwal
              </Button>
              <Button size="large" onClick={() => navigate(-1)} block style={{ marginTop: 12 }}>
                Batal
              </Button>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

// Missing useMemo import in original thought, adding it to the file
import { useMemo } from 'react';

export default MaintenanceFormPage;
