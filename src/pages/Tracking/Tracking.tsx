import React, { useState, useEffect, useMemo } from 'react';
import { 
  Card, Typography, Space, Input, Badge, 
  Button, Statistic, Divider, Avatar, Flex, Row, Col, Empty
} from 'antd';
import { 
  SearchOutlined, 
  EnvironmentOutlined, 
  CarOutlined,
  CompassOutlined,
  CloseOutlined,
  PlusOutlined,
  HistoryOutlined,
  FullscreenOutlined,
  ReloadOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { mockVehicles } from '@/mocks';
import type { Asset } from '@/types';
import styles from './Tracking.module.css';

const { Title, Text } = Typography;

interface TrackedAsset extends Asset {
  pos: { x: number; y: number };
  speed: number;
  heading: number;
  statusText: 'moving' | 'idle' | 'warning';
}

export const TrackingPage: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<TrackedAsset | null>(null);
  const [assets, setAssets] = useState<TrackedAsset[]>([]);

  // Initialize assets with random positions for simulation
  useEffect(() => {
    const tracked = mockVehicles.slice(0, 15).map((v, i) => ({
      ...v,
      pos: { 
        x: 20 + Math.random() * 60, 
        y: 20 + Math.random() * 60 
      },
      speed: Math.floor(Math.random() * 60),
      heading: Math.floor(Math.random() * 360),
      statusText: (i % 5 === 0 ? 'idle' : (i % 7 === 0 ? 'warning' : 'moving')) as any
    }));
    setAssets(tracked);
  }, []);

  // Movement simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => {
        if (asset.statusText === 'idle') return asset;
        
        // Random slight movement
        const newX = asset.pos.x + (Math.random() - 0.5) * 1.5;
        const newY = asset.pos.y + (Math.random() - 0.5) * 1.5;
        
        // Boundary check
        const x = Math.max(10, Math.min(90, newX));
        const y = Math.max(10, Math.min(90, newY));
        
        return {
          ...asset,
          pos: { x, y },
          speed: Math.max(20, Math.min(100, asset.speed + (Math.random() - 0.5) * 5)),
          heading: (asset.heading + (Math.random() - 0.5) * 10) % 360
        };
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const filteredAssets = useMemo(() => {
    return assets.filter(a => 
      a.name.toLowerCase().includes(searchText.toLowerCase()) ||
      a.plateNumber?.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [assets, searchText]);

  const handleSelectAsset = (asset: TrackedAsset) => {
    setSelectedAsset(asset);
  };

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Space orientation="vertical" size={16} style={{ width: '100%' }}>
            <div>
              <Title level={4} style={{ margin: 0 }}>Pelacakan Aset</Title>
              <Text type="secondary">Monitoring GPS Kendaraan Real-time</Text>
            </div>
            <Input 
              placeholder="Cari kendaraan..." 
              prefix={<SearchOutlined />} 
              size="large"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
            <Flex gap={8}>
              <Badge status="success" text="Bergerak" />
              <Badge status="default" text="Berhenti" />
              <Badge status="error" text="Anomali" />
            </Flex>
          </Space>
        </div>

        <div className={styles.assetList}>
          {filteredAssets.length === 0 ? (
            <Empty description="Tidak ada kendaraan ditemukan" />
          ) : (
            filteredAssets.map(asset => (
              <Card 
                key={asset.id}
                size="small"
                className={`${styles.assetCard} ${selectedAsset?.id === asset.id ? styles.selectedAsset : ''}`}
                onClick={() => handleSelectAsset(asset)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar 
                    icon={<CarOutlined />} 
                    style={{ backgroundColor: asset.statusText === 'warning' ? '#EF4444' : 'var(--color-primary)' }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Text strong>{asset.plateNumber}</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>{Math.floor(asset.speed)} km/h</Text>
                    </div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{asset.name}</Text>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Main Map Simulation */}
      <div className={styles.mapContainer}>
        <div className={styles.mapWrapper}>
          <div className={styles.waterPattern} />
          
          {/* Landmarks Kota Baubau */}
          <div className={styles.landmark} style={{ top: '15%', left: '70%' }}>
            <div className={styles.landmarkDot} />
            <span>Keraton Buton</span>
          </div>
          <div className={styles.landmark} style={{ top: '45%', left: '55%' }}>
            <div className={styles.landmarkDot} />
            <span>Pantai Kamali</span>
          </div>
          <div className={styles.landmark} style={{ top: '60%', left: '50%' }}>
            <div className={styles.landmarkDot} />
            <span>Pelabuhan Murhum</span>
          </div>
          <div className={styles.landmark} style={{ top: '80%', left: '75%' }}>
            <div className={styles.landmarkDot} />
            <span>Hutan Tirta Rimba</span>
          </div>
          <div className={styles.landmark} style={{ top: '30%', left: '45%' }}>
            <div className={styles.landmarkDot} />
            <span>Jembatan Buton (Rencana)</span>
          </div>
          {assets.map(asset => (
            <div 
              key={asset.id} 
              className={styles.mapMarker}
              style={{ top: `${asset.pos.y}%`, left: `${asset.pos.x}%` }}
              onClick={() => handleSelectAsset(asset)}
            >
              {asset.statusText === 'moving' && <div className={styles.markerPulse} />}
              <div className={`${styles.markerIcon} ${styles[asset.statusText]}`}>
                <CarOutlined rotate={asset.heading} />
              </div>
            </div>
          ))}
        </div>

        {/* Selected Asset Overlay */}
        {selectedAsset && (
          <div className={styles.mapOverlay}>
            <Card 
              className={styles.overlayCard}
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Space>
                    <EnvironmentOutlined style={{ color: 'var(--color-primary)' }} />
                    <Text strong>{selectedAsset.plateNumber}</Text>
                  </Space>
                  <Button type="text" size="small" icon={<CloseOutlined />} onClick={() => setSelectedAsset(null)} />
                </div>
              }
              variant="borderless"
            >
              <Space orientation="vertical" size={16} style={{ width: '100%' }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <Text type="secondary" style={{ fontSize: 11 }}>PENGEMUDI</Text><br />
                    <Text strong>Budi Santoso</Text>
                  </div>
                  <div style={{ flex: 1 }}>
                    <Text type="secondary" style={{ fontSize: 11 }}>OPD</Text><br />
                    <Text strong>{selectedAsset.opdName}</Text>
                  </div>
                </div>

                <Divider style={{ margin: '4px 0' }} />

                <Row gutter={8}>
                  <Col span={8}>
                    <Statistic title="Kecepatan" value={Math.floor(selectedAsset.speed)} suffix="km/h" valueStyle={{ fontSize: 16 }} />
                  </Col>
                  <Col span={8}>
                    <Statistic title="Heading" value={Math.floor(selectedAsset.heading)} suffix="°" valueStyle={{ fontSize: 16 }} />
                  </Col>
                  <Col span={8}>
                    <Statistic title="Sinyal" value={98} suffix="%" valueStyle={{ fontSize: 16, color: '#10B981' }} />
                  </Col>
                </Row>

                <div style={{ padding: '8px 12px', background: 'var(--color-bg-secondary)', borderRadius: 8 }}>
                  <Space>
                    <CompassOutlined />
                    <Text style={{ fontSize: 12 }}>Kecamatan Betoambari, Baubau</Text>
                  </Space>
                </div>

                {selectedAsset.statusText === 'warning' && (
                  <CustomAlert
                    message="Anomali Lokasi"
                    description="Kendaraan berada di luar rute proyek yang diizinkan (SOP-02)."
                    type="error"
                    showIcon
                    style={{ fontSize: 12 }}
                  />
                )}

                <Space style={{ width: '100%', justifyContent: 'center' }}>
                  <Button icon={<HistoryOutlined />}>Riwayat</Button>
                  <Button type="primary" icon={<FullscreenOutlined />}>Detail</Button>
                </Space>
              </Space>
            </Card>
          </div>
        )}

        {/* Map Controls */}
        <div style={{ position: 'absolute', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button shape="circle" icon={<PlusOutlined />} size="large" />
          <Button shape="circle" icon={<ReloadOutlined />} size="large" />
          <Button shape="circle" icon={<InfoCircleOutlined />} size="large" />
        </div>
      </div>
    </div>
  );
};

// Custom helper component for internal use
const CustomAlert: React.FC<any> = ({ message, description, type, showIcon, style }) => (
  <div style={{ 
    padding: '8px 12px', 
    backgroundColor: type === 'error' ? '#FEF2F2' : '#EFF6FF',
    border: `1px solid ${type === 'error' ? '#FCA5A5' : '#BFDBFE'}`,
    borderRadius: 8,
    display: 'flex',
    gap: 8,
    ...style
  }}>
    {showIcon && <InfoCircleOutlined style={{ color: type === 'error' ? '#EF4444' : '#3B82F6', marginTop: 3 }} />}
    <div>
      <div style={{ fontWeight: 600, color: type === 'error' ? '#991B1B' : '#1E40AF', fontSize: 12 }}>{message}</div>
      <div style={{ fontSize: 11, color: type === 'error' ? '#B91C1C' : '#1E3A8A' }}>{description}</div>
    </div>
  </div>
);

export default TrackingPage;
