import React, { useMemo } from 'react';
import { 
  Card, Row, Col, Typography, Button, Space, Tag, Breadcrumb, 
  Divider, Descriptions, Empty, Tabs
} from 'antd';
import { 
  EditOutlined, 
  PrinterOutlined,
  QrcodeOutlined,
  HistoryOutlined,
  FileTextOutlined,
  ToolOutlined,
  DashboardOutlined,
  CarOutlined,
  BuildOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockVehicles, mockEquipment } from '@/mocks';
import { useAuthStore } from '@/stores';
import { StatusBadge } from '@/components/common';
import type { VehicleType, EquipmentType } from '@/types';
import styles from './AssetDetail.module.css';

const { Title, Text } = Typography;

const vehicleTypeLabels: Record<VehicleType, string> = {
  sedan: 'Sedan',
  suv: 'SUV',
  mpv: 'MPV',
  pickup: 'Pickup',
  bus: 'Bus',
  minibus: 'Minibus',
  truck: 'Truck',
  motorcycle: 'Sepeda Motor',
};

const equipmentTypeLabels: Record<EquipmentType, string> = {
  excavator: 'Excavator',
  bulldozer: 'Bulldozer',
  wheel_loader: 'Wheel Loader',
  road_roller: 'Road Roller',
  grader: 'Motor Grader',
  crane: 'Crane',
  forklift: 'Forklift',
  generator: 'Genset',
};

export const AssetDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hasPermission } = useAuthStore();

  const asset = useMemo(() => {
    const allAssets = [...mockVehicles, ...mockEquipment];
    return allAssets.find(a => a.id === id);
  }, [id]);

  if (!asset) {
    return (
      <div className={styles.container}>
        <Empty 
          description="Data aset tidak ditemukan" 
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => navigate('/assets')}>Kembali ke Daftar Aset</Button>
        </Empty>
      </div>
    );
  }

  const isVehicle = asset.category === 'kendaraan';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Breadcrumb items={[
          { title: <Link to="/">Dashboard</Link> },
          { title: <Link to="/assets">Daftar Aset</Link> },
          { title: 'Detail Aset' },
        ]} />
        
        <div className={styles.titleSection}>
          <Space orientation="vertical" size={0}>
            <Title level={4} className={styles.pageTitle}>{asset.name}</Title>
            <Text type="secondary">{asset.registrationNumber}</Text>
          </Space>
          <Space>
            <Button icon={<PrinterOutlined />}>Cetak Kartu</Button>
            {hasPermission('assets:edit') && (
              <Button 
                type="primary" 
                icon={<EditOutlined />}
                onClick={() => navigate(`/assets/edit/${asset.id}`)}
              >
                Edit Aset
              </Button>
            )}
          </Space>
        </div>
      </div>

      {/* Main Info Card */}
      <Card className={styles.mainCard} variant="borderless">
        <div className={styles.assetHero}>
          <div className={styles.imagePlaceholder}>
            {isVehicle ? <CarOutlined /> : <BuildOutlined />}
            <Text type="secondary">Foto Aset</Text>
          </div>
          <div className={styles.infoPrimary}>
            <Title level={2} style={{ margin: 0 }}>{asset.brand} {asset.model}</Title>
            <Text strong style={{ fontSize: 18, color: 'var(--color-primary)' }}>
              {asset.plateNumber || 'No Plate'}
            </Text>
            <div className={styles.badgeGroup}>
              <Space size={8}>
                <StatusBadge status={asset.status} />
                <StatusBadge status={asset.condition} />
                <Tag color="blue">{isVehicle ? 'Kendaraan' : 'Alat Berat'}</Tag>
              </Space>
            </div>
            <Divider style={{ margin: '16px 0' }} />
            <Row gutter={32}>
              <Col>
                <StatisticItem 
                  icon={<CalendarOutlined />} 
                  label="Tahun" 
                  value={asset.year.toString()} 
                />
              </Col>
              <Col>
                <StatisticItem 
                  icon={<DashboardOutlined />} 
                  label={isVehicle ? 'Kilometer' : 'Jam Kerja'} 
                  value={isVehicle 
                    ? `${(asset.totalKilometers || 0).toLocaleString()} Km` 
                    : `${(asset.totalHours || 0).toLocaleString()} Jam`} 
                />
              </Col>
              <Col>
                <StatisticItem 
                  icon={<BuildOutlined />} 
                  label="OPD" 
                  value={asset.opdName} 
                />
              </Col>
            </Row>
          </div>
        </div>
      </Card>

      <Row gutter={24}>
        <Col xs={24} lg={16}>
          <Tabs
            defaultActiveKey="info"
            className={styles.tabs}
            items={[
              {
                key: 'info',
                label: (<span><FileTextOutlined /> Informasi Detail</span>),
                children: (
                  <Card className={styles.sectionCard} variant="borderless">
                    <Descriptions title="Spesifikasi Teknis" bordered column={{ xs: 1, sm: 2 }}>
                      <Descriptions.Item label="Merek">{asset.brand}</Descriptions.Item>
                      <Descriptions.Item label="Model">{asset.model}</Descriptions.Item>
                      <Descriptions.Item label="Tipe">
                        {isVehicle 
                          ? vehicleTypeLabels[asset.vehicleType as VehicleType] 
                          : equipmentTypeLabels[asset.equipmentType as EquipmentType]}
                      </Descriptions.Item>
                      <Descriptions.Item label="Bahan Bakar">{asset.fuelType || '-'}</Descriptions.Item>
                      <Descriptions.Item label="Tgl Perolehan">{asset.purchaseDate}</Descriptions.Item>
                      <Descriptions.Item label="Harga Perolehan">
                        Rp {asset.purchasePrice.toLocaleString('id-ID')}
                      </Descriptions.Item>
                      <Descriptions.Item label="Nilai Sekarang">
                        Rp {asset.currentValue.toLocaleString('id-ID')}
                      </Descriptions.Item>
                      <Descriptions.Item label="Terakhir Servis">{asset.lastServiceDate || '-'}</Descriptions.Item>
                    </Descriptions>
                  </Card>
                )
              },
              {
                key: 'history',
                label: (<span><HistoryOutlined /> Riwayat Penggunaan</span>),
                children: (
                  <Card className={styles.sectionCard} variant="borderless">
                    <Empty description="Riwayat sedang dikembangkan" />
                  </Card>
                )
              },
              {
                key: 'maintenance',
                label: (<span><ToolOutlined /> Pemeliharaan</span>),
                children: (
                  <Card className={styles.sectionCard} variant="borderless">
                    <Empty description="Data pemeliharaan sedang dikembangkan" />
                  </Card>
                )
              }
            ]}
          />
        </Col>
        
        <Col xs={24} lg={8}>
          <Space orientation="vertical" size={24} style={{ width: '100%' }}>
            {/* QR Code Card */}
            <Card title="SOP-01: QR Identification" className={styles.sectionCard} variant="borderless">
              <div className={styles.qrSection}>
                <div className={styles.qrCode}>
                  <QrcodeOutlined style={{ fontSize: 120 }} />
                </div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Scan untuk verifikasi BAST & Check-in lapangan
                </Text>
                <Button type="link" icon={<PrinterOutlined />}>Cetak Stiker QR</Button>
              </div>
            </Card>

            {/* Documents Card */}
            <Card title="Dokumen Digital" className={styles.sectionCard} variant="borderless">
              {asset.documents.length > 0 ? (
                asset.documents.map(doc => (
                  <div key={doc.id} className={styles.documentItem}>
                    <Space>
                      <FileTextOutlined style={{ color: 'var(--color-primary)' }} />
                      <Space orientation="vertical" size={0}>
                        <Text strong style={{ fontSize: 13 }}>{doc.name}</Text>
                        {doc.expiryDate && <Text type="secondary" style={{ fontSize: 11 }}>Hingga: {doc.expiryDate}</Text>}
                      </Space>
                    </Space>
                    <Button type="text" size="small">Lihat</Button>
                  </div>
                ))
              ) : (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Belum ada dokumen" />
              )}
            </Card>
          </Space>
        </Col>
      </Row>
    </div>
  );
};

// Internal Helper Components
const StatisticItem: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <div style={{ 
      width: 40, height: 40, borderRadius: '50%', 
      background: 'rgba(30, 58, 138, 0.1)', 
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--color-primary)'
    }}>
      {icon}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase' }}>{label}</Text>
      <Text strong>{value}</Text>
    </div>
  </div>
);

export default AssetDetailPage;
