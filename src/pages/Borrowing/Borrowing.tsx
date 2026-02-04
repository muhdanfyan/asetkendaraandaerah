import React, { useState } from 'react';
import { 
  Table, Card, Typography, Space, Button, Input, Select, 
  Tag, Tooltip, Modal, Form, Steps, Divider, Result,
  Alert, Badge, Row, Col
} from 'antd';
import { 
  SearchOutlined, 
  PlusOutlined, 
  FilterOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  EnvironmentOutlined,
  QrcodeOutlined,
  CameraOutlined,
  FileProtectOutlined
} from '@ant-design/icons';
import { mockBorrowings } from '@/mocks';
import { statusDisplayNames } from '@/types';
import type { BorrowingRequest, BorrowingStatus } from '@/types';
import { StatusBadge } from '@/components/common';
import styles from './Borrowing.module.css';

const { Title, Text } = Typography;
const { Option } = Select;

export const BorrowingPage: React.FC = () => {
  const [loading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<BorrowingStatus | 'all'>('all');
  const [isBASTModalVisible, setIsBASTModalVisible] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<BorrowingRequest | null>(null);
  const [bastStep, setBastStep] = useState(0);

  // Filter logic
  const filteredData = mockBorrowings.filter(item => {
    const matchesSearch = 
      item.requestNumber.toLowerCase().includes(searchText.toLowerCase()) ||
      item.requesterName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.assetName.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleOpenBAST = (record: BorrowingRequest) => {
    setSelectedRequest(record);
    setIsBASTModalVisible(true);
    setBastStep(0);
  };

  const columns = [
    {
      title: 'No. Permohonan',
      dataIndex: 'requestNumber',
      key: 'requestNumber',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Aset / Kendaraan',
      key: 'asset',
      render: (_: any, record: BorrowingRequest) => (
        <Space orientation="vertical" size={0}>
          <Text>{record.assetName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.assetPlateNumber || 'Alat Berat'}</Text>
        </Space>
      ),
    },
    {
      title: 'Pemohon',
      key: 'requester',
      render: (_: any, record: BorrowingRequest) => (
        <Space orientation="vertical" size={0}>
          <Text>{record.requesterName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.requesterOpdName}</Text>
        </Space>
      ),
    },
    {
      title: 'Tanggal Pakai',
      key: 'dates',
      render: (_: any, record: BorrowingRequest) => (
        <Text style={{ fontSize: 13 }}>{record.startDate} - {record.endDate}</Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: BorrowingStatus) => <StatusBadge status={status} />,
    },
    {
      title: 'Pembayaran',
      key: 'payment',
      render: (_: any, record: BorrowingRequest) => {
        if (!record.billingCode) return <Text type="secondary">-</Text>;
        return (
          <Space orientation="vertical" size={2}>
            <Text type="secondary" style={{ fontSize: 11 }}>{record.billingCode}</Text>
            <Tag color={record.paymentStatus === 'paid' ? 'success' : 'warning'} style={{ margin: 0 }}>
              {record.paymentStatus === 'paid' ? 'LUNAS' : 'MENUNGGU'}
            </Tag>
          </Space>
        );
      },
    },
    {
      title: 'Aksi',
      key: 'action',
      render: (_: any, record: BorrowingRequest) => (
        <Space>
          <Tooltip title="Detail">
            <Button icon={<EyeOutlined />} size="small" />
          </Tooltip>
          {record.status === 'paid' && (
            <Button 
              type="primary" 
              size="small" 
              icon={<QrcodeOutlined />}
              onClick={() => handleOpenBAST(record)}
            >
              Handover
            </Button>
          )}
          {record.status === 'in_use' && (
            <Button 
              type="primary" 
              size="small" 
              danger
              icon={<CheckCircleOutlined />}
              onClick={() => handleOpenBAST(record)}
            >
              Selesai
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const bastSteps = [
    { title: 'Scan QR', icon: <QrcodeOutlined /> },
    { title: 'Cek Lokasi', icon: <EnvironmentOutlined /> },
    { title: 'Kondisi & Foto', icon: <CameraOutlined /> },
    { title: 'Tanda Tangan', icon: <FileProtectOutlined /> },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <Title level={2}>Manajemen Peminjaman</Title>
          <Text type="secondary">Penyelenggaraan jasa pinjam pakai alat berat dan kendaraan dinas</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} size="large">
          Buat Permohonan Baru
        </Button>
      </div>

      <Card className={styles.filterCard}>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Input
              placeholder="Cari No. Permohonan, Pemohon, atau Nama Aset..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className={styles.searchInput}
            />
          </Col>
          <Col xs={24} md={6}>
            <Select
              placeholder="Filter Status"
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={value => setStatusFilter(value)}
            >
              <Option value="all">Semua Status</Option>
              {Object.entries(statusDisplayNames).map(([key, label]) => (
                <Option key={key} value={key}>{label}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} md={6}>
            <Button icon={<FilterOutlined />} block>Advanced Filters</Button>
          </Col>
        </Row>
      </Card>

      <Card className={styles.tableCard}>
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          loading={loading}
          scroll={{ x: 1000 }}
        />
      </Card>

      {/* BAST Hands-on (Handover) Modal */}
      <Modal
        title={
          <Space>
            <FileProtectOutlined />
            <span>Berita Acara Serah Terima (BAST)</span>
            <Tag color="blue">{selectedRequest?.requestNumber}</Tag>
          </Space>
        }
        open={isBASTModalVisible}
        onCancel={() => setIsBASTModalVisible(false)}
        width={720}
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button disabled={bastStep === 0} onClick={() => setBastStep((s: number) => s - 1)}>
              Kembali
            </Button>
            <Button 
              type="primary" 
              onClick={() => bastStep === 3 ? setIsBASTModalVisible(false) : setBastStep((s: number) => s + 1)}
            >
              {bastStep === 3 ? 'Selesaikan BAST' : 'Lanjutkan'}
            </Button>
          </div>
        }
      >
        <div className={styles.bastContainer}>
          <Steps
            current={bastStep}
            items={bastSteps}
            size="small"
            className={styles.steps}
          />
          
          <Divider />

          {bastStep === 0 && (
            <div className={styles.stepContent}>
              <div className={styles.qrSimulation}>
                <QrcodeOutlined style={{ fontSize: 120, color: 'var(--color-primary)' }} />
                <Title level={4}>Scan QR Code Aset</Title>
                <Text type="secondary">Operator wajib scan QR yang tertempel pada unit (SOP-01)</Text>
                <div className={styles.mockScanner}>
                  <Text code>{selectedRequest?.assetId}</Text>
                  <Tag color="success">QR Terverifikasi ✅</Tag>
                </div>
              </div>
            </div>
          )}

          {bastStep === 1 && (
            <div className={styles.stepContent}>
              <Alert
                message="Verifikasi Lokasi GPS (SOP-02)"
                description="Menyesuaikan koordinat unit dengan lokasi proyek yang terdaftar."
                type="info"
                showIcon
                style={{ marginBottom: 24 }}
              />
              <div className={styles.gpsMapMock}>
                <div className={styles.mapIcon}>
                  <EnvironmentOutlined style={{ fontSize: 48, color: '#EF4444' }} />
                </div>
                <div className={styles.gpsInfo}>
                  <Text strong>Titik Proyek: </Text>
                  <Text>{selectedRequest?.destination}</Text>
                  <br />
                  <Text strong>Status GPS: </Text>
                  <Badge status="success" text="Dalam Jangkauan (±12m)" />
                </div>
              </div>
            </div>
          )}

          {bastStep === 2 && (
            <div className={styles.stepContent}>
              <Title level={5}>Checklist Kondisi Teknis</Title>
              <Form layout="vertical">
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item label="Odometer / Jam Operasi">
                      <Input defaultValue={selectedRequest?.odometerBefore} suffix="Km/Jam" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Level BBM">
                      <Select defaultValue="full">
                        <Option value="full">Full</Option>
                        <Option value="3/4">3/4</Option>
                        <Option value="1/2">1/2</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item label="Daftar Kerusakan / Catatan">
                  <Input.TextArea placeholder="Kosongkan jika kondisi baik..." rows={3} />
                </Form.Item>
                <div className={styles.photoUploadMock}>
                  <Button icon={<CameraOutlined />}>Upload Foto Unit (360°)</Button>
                  <Space style={{ marginTop: 12 }}>
                    <div className={styles.photoThumb}>📸</div>
                    <div className={styles.photoThumb}>📸</div>
                  </Space>
                </div>
              </Form>
            </div>
          )}

          {bastStep === 3 && (
            <div className={styles.stepContent}>
              <Result
                icon={<CheckCircleOutlined style={{ color: '#10B981' }} />}
                title="Semua Data Tervalidasi"
                subTitle="Dokumen BAST akan digenerate otomatis dan dikirim ke sistem."
              />
              <div className={styles.signatureMock}>
                <div className={styles.signatureBox}>
                  <Text type="secondary">Tanda Tangan Penyewa</Text>
                  <div className={styles.signArea} />
                </div>
                <div className={styles.signatureBox}>
                  <Text type="secondary">Tanda Tangan Operator</Text>
                  <div className={styles.signArea} />
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default BorrowingPage;
