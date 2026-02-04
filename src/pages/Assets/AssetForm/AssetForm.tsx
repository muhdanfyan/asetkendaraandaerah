import React, { useEffect, useState } from 'react';
import { 
  Form, Input, Button, Card, Row, Col, Select, DatePicker, 
  InputNumber, Divider, Typography, Breadcrumb, Space, App, Upload
} from 'antd';
import { 
  SaveOutlined, 
  LeftOutlined, 
  InboxOutlined,
  FileTextOutlined,
  ToolOutlined,
  CarOutlined,
  BuildOutlined
} from '@ant-design/icons';
import { useParams, useNavigate, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { mockVehicles, mockEquipment, mockOPDs } from '@/mocks';
import type { AssetCategory } from '@/types';
import styles from './AssetForm.module.css';

const { Title, Text } = Typography;
const { Dragger } = Upload;

const vehicleTypes = [
  { value: 'sedan', label: 'Sedan' },
  { value: 'suv', label: 'SUV' },
  { value: 'mpv', label: 'MPV' },
  { value: 'pickup', label: 'Pickup' },
  { value: 'bus', label: 'Bus' },
  { value: 'minibus', label: 'Minibus' },
  { value: 'truck', label: 'Truck' },
  { value: 'motorcycle', label: 'Sepeda Motor' },
];

const equipmentTypes = [
  { value: 'excavator', label: 'Excavator' },
  { value: 'bulldozer', label: 'Bulldozer' },
  { value: 'wheel_loader', label: 'Wheel Loader' },
  { value: 'road_roller', label: 'Road Roller' },
  { value: 'grader', label: 'Motor Grader' },
  { value: 'crane', label: 'Crane' },
  { value: 'forklift', label: 'Forklift' },
  { value: 'generator', label: 'Genset' },
];

const fuelTypes = [
  { value: 'bensin', label: 'Bensin' },
  { value: 'solar', label: 'Solar' },
  { value: 'listrik', label: 'Listrik' },
];

export const AssetFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { message } = App.useApp();
  const [form] = Form.useForm();
  
  const isEdit = !!id;
  const [category, setCategory] = useState<AssetCategory>('kendaraan');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const allAssets = [...mockVehicles, ...mockEquipment];
      const asset = allAssets.find(a => a.id === id);
      
      if (asset) {
        setCategory(asset.category);
        form.setFieldsValue({
          ...asset,
          purchaseDate: dayjs(asset.purchaseDate),
          lastServiceDate: asset.lastServiceDate ? dayjs(asset.lastServiceDate) : undefined,
          nextServiceDate: asset.nextServiceDate ? dayjs(asset.nextServiceDate) : undefined,
        });
      } else {
        message.error('Data aset tidak ditemukan');
        navigate('/assets');
      }
    }
  }, [id, isEdit, form, navigate, message]);

  const handleSubmit = (_values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      message.success(isEdit ? 'Data aset berhasil diperbarui' : 'Aset baru berhasil ditambahkan');
      navigate('/assets');
    }, 1000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Breadcrumb items={[
          { title: <Link to="/">Dashboard</Link> },
          { title: <Link to="/assets">Daftar Aset</Link> },
          { title: isEdit ? 'Ubah Aset' : 'Tambah Aset' },
        ]} />
        <div style={{ marginTop: 16 }}>
          <Space>
            <Button icon={<LeftOutlined />} onClick={() => navigate(-1)} />
            <Title level={4} style={{ margin: 0 }}>
              {isEdit ? `Ubah Data: ${form.getFieldValue('name') || ''}` : 'Tambah Aset Daerah Baru'}
            </Title>
          </Space>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ category: 'kendaraan', condition: 'baik', status: 'tersedia' }}
      >
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            {/* Basic Information */}
            <Card title={<div className={styles.sectionTitle}><CarOutlined /> Informasi Dasar</div>} className={styles.card} variant="borderless">
              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item name="name" label="Nama Aset" rules={[{ required: true, message: 'Nama aset harus diisi' }]}>
                    <Input placeholder="Contoh: Toyota Avanza 2023 / Excavator Komatsu" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="category" label="Kategori" rules={[{ required: true }]}>
                    <Select onChange={(val) => setCategory(val as AssetCategory)}>
                      <Select.Option value="kendaraan">Kendaraan</Select.Option>
                      <Select.Option value="alat_berat">Alat Berat</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="registrationNumber" label="No. Registrasi" rules={[{ required: true }]}>
                    <Input placeholder="Format: OPD/KDN/2024/..." />
                  </Form.Item>
                </Col>
                {category === 'kendaraan' && (
                  <Col span={12}>
                    <Form.Item name="plateNumber" label="No. Polisi">
                      <Input placeholder="Contoh: DT 1234 XX" />
                    </Form.Item>
                  </Col>
                )}
                <Col span={category === 'kendaraan' ? 12 : 24}>
                  <Form.Item name="opdId" label="Unit Kerja (OPD)" rules={[{ required: true }]}>
                    <Select showSearch optionFilterProp="children">
                      {mockOPDs.map(opd => (
                        <Select.Option key={opd.id} value={opd.id}>{opd.name}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            {/* Technical Specifications */}
            <Card title={<div className={styles.sectionTitle}><BuildOutlined /> Spesifikasi Teknis</div>} className={styles.card} variant="borderless">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="brand" label="Merek" rules={[{ required: true }]}>
                    <Input placeholder="Contoh: Toyota, Komatsu" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="model" label="Model/Tipe" rules={[{ required: true }]}>
                    <Input placeholder="Contoh: PC200, Innova" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="year" label="Tahun Perolehan" rules={[{ required: true }]}>
                    <InputNumber style={{ width: '100%' }} placeholder="2024" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name={category === 'kendaraan' ? 'vehicleType' : 'equipmentType'} label="Tipe Detail">
                    <Select options={category === 'kendaraan' ? vehicleTypes : equipmentTypes} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="fuelType" label="Bahan Bakar">
                    <Select options={fuelTypes} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name={category === 'kendaraan' ? 'totalKilometers' : 'totalHours'} label={category === 'kendaraan' ? 'Kilometer' : 'Jam Kerja'}>
                    <InputNumber style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
            </Card>

            {/* Financial & Maintenance */}
            <Card title={<div className={styles.sectionTitle}><ToolOutlined /> Keuangan & Pemeliharaan</div>} className={styles.card} variant="borderless">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="purchasePrice" label="Harga Perolehan">
                    <InputNumber 
                      style={{ width: '100%' }} 
                      formatter={value => `Rp ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                      parser={value => value!.replace(/Rp\s?|(\.*)/g, '')}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="purchaseDate" label="Tgl Perolehan">
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="condition" label="Kondisi" rules={[{ required: true }]}>
                    <Select>
                      <Select.Option value="baik">Baik</Select.Option>
                      <Select.Option value="rusak_ringan">Rusak Ringan</Select.Option>
                      <Select.Option value="rusak_berat">Rusak Berat</Select.Option>
                      <Select.Option value="tidak_layak">Tidak Layak</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                    <Select>
                      <Select.Option value="tersedia">Tersedia</Select.Option>
                      <Select.Option value="dipinjam">Dipinjam</Select.Option>
                      <Select.Option value="dalam_perawatan">Dalam Perawatan</Select.Option>
                      <Select.Option value="tidak_aktif">Tidak Aktif</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            {/* Upload Section */}
            <Card title={<div className={styles.sectionTitle}><InboxOutlined /> Foto & Dokumen</div>} className={styles.card} variant="borderless">
              <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
                Unggah foto aset (PNG/JPG, maks 5MB)
              </Text>
              <Dragger className={styles.uploadDragger}>
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <p className="ant-upload-text">Klik atau tarik foto ke sini</p>
              </Dragger>

              <Divider style={{ margin: '24px 0' }} />
              
              <Text strong style={{ display: 'block', marginBottom: 12 }}>Lampiran SOP (Dokumen Digital)</Text>
              <Space orientation="vertical" style={{ width: '100%' }}>
                <Button block icon={<FileTextOutlined />}>Unggah STNK/BAST</Button>
                <Button block icon={<FileTextOutlined />}>Unggah Foto Fisik</Button>
              </Space>
            </Card>

            <div className={styles.footer}>
              <Button size="large" onClick={() => navigate(-1)}>Batal</Button>
              <Button type="primary" size="large" icon={<SaveOutlined />} htmlType="submit" loading={loading}>
                {isEdit ? 'Simpan Perubahan' : 'Tambah Aset'}
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default AssetFormPage;
