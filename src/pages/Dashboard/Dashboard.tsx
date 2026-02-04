import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Typography, Table, Tag, Space, Progress, Avatar, Button, Divider, Flex } from 'antd';
import {
  CarOutlined,
  SwapOutlined,
  ToolOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { useAuthStore, startNotificationSimulation } from '@/stores';
import { StatCard, StatusBadge } from '@/components/common';
import { 
  mockVehicles, mockEquipment, mockBorrowings, mockMaintenance,
  getVehicleStats, getBorrowingStats, getMaintenanceStats 
} from '@/mocks';
import { roleDisplayNames } from '@/types';
import type { UserRole, BorrowingRequest, MaintenanceRecord } from '@/types';
import styles from './Dashboard.module.css';

const { Title, Text } = Typography;

// Role-specific dashboard configurations
const dashboardConfig: Record<UserRole, string[]> = {
  super_admin: ['stats', 'recentBorrowings', 'maintenanceSchedule', 'assetCondition', 'opdStats', 'leakageAlerts'],
  walikota: ['executiveStats', 'assetOverview', 'monthlyTrend', 'leakageAlerts'],
  kepala_opd: ['opdStats', 'pendingApprovals', 'assetCondition', 'maintenanceSchedule', 'leakageAlerts'],
  admin_opd: ['stats', 'recentBorrowings', 'maintenanceSchedule', 'quickActions'],
  pemohon: ['myBorrowings', 'availableAssets', 'borrowingHistory'],
  operator: ['todaySchedule', 'assignedVehicle', 'checklist', 'gpsVerification'],
  bendahara: ['financialStats', 'maintenanceCosts', 'budgetOverview', 'leakageAlerts'],
  mekanik: ['maintenanceQueue', 'completedWork', 'partsInventory'],
  auditor: ['auditStats', 'complianceOverview', 'recentActivities', 'leakageAlerts', 'gpsVerification'],
};

export const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Start notification simulation
    startNotificationSimulation();
    
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const vehicleStats = getVehicleStats();
  const borrowingStats = getBorrowingStats();
  const maintenanceStats = getMaintenanceStats();
  const allAssets = [...mockVehicles, ...mockEquipment];

  const recentBorrowings = mockBorrowings.slice(0, 5);
  const upcomingMaintenance = mockMaintenance
    .filter(m => m.status === 'scheduled' || m.status === 'in_progress')
    .slice(0, 5);

  const renderWelcome = () => (
    <div className={styles.welcome}>
      <div className={styles.welcomeContent}>
        <Title level={3} className={styles.welcomeTitle}>
          Selamat Datang, {user?.name?.split(' ')[0]}! 👋
        </Title>
        <Text type="secondary">
          {roleDisplayNames[user?.role || 'pemohon']} • {user?.opdName}
        </Text>
      </div>
      <div className={styles.dateInfo}>
        <Text className={styles.date}>
          {new Date().toLocaleDateString('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
      </div>
    </div>
  );

  const renderStats = () => (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Total Kendaraan"
          value={vehicleStats.total}
          icon={<CarOutlined />}
          color="primary"
          trend={{ value: 5, isPositive: true }}
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Tersedia"
          value={vehicleStats.tersedia}
          icon={<CheckCircleOutlined />}
          color="success"
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Sedang Dipinjam"
          value={vehicleStats.dipinjam}
          icon={<SwapOutlined />}
          color="info"
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Dalam Perawatan"
          value={vehicleStats.dalamPerawatan}
          icon={<ToolOutlined />}
          color="warning"
          loading={loading}
        />
      </Col>
    </Row>
  );

  const renderExecutiveStats = () => (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Total Aset"
          value={allAssets.length}
          prefix="Rp"
          suffix={`(${(allAssets.reduce((sum, a) => sum + a.currentValue, 0) / 1000000000).toFixed(1)}M)`}
          icon={<CarOutlined />}
          color="primary"
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Kondisi Baik"
          value={`${Math.round((vehicleStats.kondisiBaik / vehicleStats.total) * 100)}%`}
          icon={<CheckCircleOutlined />}
          color="success"
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Peminjaman Bulan Ini"
          value={borrowingStats.total}
          icon={<SwapOutlined />}
          color="info"
          trend={{ value: 12, isPositive: true }}
          loading={loading}
        />
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <StatCard
          title="Biaya Perawatan"
          value={`Rp ${(maintenanceStats.totalCost / 1000000).toFixed(0)}jt`}
          icon={<ToolOutlined />}
          color="warning"
          loading={loading}
        />
      </Col>
    </Row>
  );

  const renderRecentBorrowings = () => (
    <Card 
      title="Peminjaman Terbaru" 
      className={styles.card}
      extra={<a href="/peminjaman">Lihat Semua</a>}
    >
      <Table
        dataSource={recentBorrowings}
        rowKey="id"
        pagination={false}
        size="small"
        loading={loading}
        columns={[
          {
            title: 'No. Request',
            dataIndex: 'requestNumber',
            key: 'requestNumber',
            render: (text: string) => <Text strong>{text}</Text>,
          },
          {
            title: 'Pemohon',
            dataIndex: 'requesterName',
            key: 'requesterName',
          },
          {
            title: 'Kendaraan',
            key: 'asset',
            render: (_: unknown, record: BorrowingRequest) => (
              <Space orientation="vertical" size={0}>
                <Text>{record.assetName}</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>{record.assetPlateNumber}</Text>
              </Space>
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: BorrowingRequest['status']) => <StatusBadge status={status} />,
          },
        ]}
      />
    </Card>
  );

  const renderMaintenanceSchedule = () => (
    <Card 
      title="Jadwal Pemeliharaan" 
      className={styles.card}
      extra={<a href="/maintenance">Lihat Semua</a>}
    >
      <Flex vertical gap={16}>
        {upcomingMaintenance.map((item: MaintenanceRecord) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar 
              icon={<ToolOutlined />} 
              style={{ 
                backgroundColor: item.priority === 'urgent' ? '#EF4444' : 
                  item.priority === 'high' ? '#F59E0B' : '#3B82F6' 
              }} 
            />
            <div style={{ flex: 1 }}>
              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                <Text strong>{item.assetName}</Text>
                <StatusBadge status={item.priority} />
              </Space>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <Text type="secondary" style={{ fontSize: 13 }}>{item.description}</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  <ClockCircleOutlined /> {item.scheduledDate}
                </Text>
              </div>
            </div>
          </div>
        ))}
      </Flex>
    </Card>
  );

  const renderAssetCondition = () => (
    <Card title="Kondisi Aset" className={styles.card}>
      <div className={styles.conditionGrid}>
        <div className={styles.conditionItem}>
          <div className={styles.conditionLabel}>
            <span className={styles.dot} style={{ background: '#10B981' }} />
            <Text>Baik</Text>
          </div>
          <Progress 
            percent={Math.round((vehicleStats.kondisiBaik / vehicleStats.total) * 100)} 
            strokeColor="#10B981"
            size="small"
          />
        </div>
        <div className={styles.conditionItem}>
          <div className={styles.conditionLabel}>
            <span className={styles.dot} style={{ background: '#F59E0B' }} />
            <Text>Rusak Ringan</Text>
          </div>
          <Progress 
            percent={Math.round((vehicleStats.rusakRingan / vehicleStats.total) * 100)} 
            strokeColor="#F59E0B"
            size="small"
          />
        </div>
        <div className={styles.conditionItem}>
          <div className={styles.conditionLabel}>
            <span className={styles.dot} style={{ background: '#EF4444' }} />
            <Text>Rusak Berat</Text>
          </div>
          <Progress 
            percent={Math.round((vehicleStats.rusakBerat / vehicleStats.total) * 100)} 
            strokeColor="#EF4444"
            size="small"
          />
        </div>
      </div>
    </Card>
  );

  const renderPendingApprovals = () => {
    const pending = mockBorrowings.filter(b => b.status === 'pending' || b.status === 'approved_kepala_uptd');
    return (
      <Card 
        title={
          <Space>
            <Text>Menunggu Persetujuan</Text>
            <Tag color="orange">{pending.length}</Tag>
          </Space>
        } 
        className={styles.card}
      >
        <Flex vertical gap={12}>
          {pending.slice(0, 4).map((item: BorrowingRequest) => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: '1px solid #f0f0f0' }}>
              <Avatar>{item.requesterName.charAt(0)}</Avatar>
              <div style={{ flex: 1 }}>
                <Text strong>{item.requesterName}</Text>
                <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>{item.assetName} • {item.startDate}</div>
              </div>
              <Space>
                <a key="approve" style={{ color: '#10B981', fontSize: 12 }}>Setujui</a>
                <a key="reject" style={{ color: '#EF4444', fontSize: 12 }}>Tolak</a>
              </Space>
            </div>
          ))}
        </Flex>
      </Card>
    );
  };

  const renderLeakageAlerts = () => {
    const overduePayments = mockBorrowings.filter(b => 
      b.status === 'billing_issued' && 
      b.paymentStatus === 'pending'
    );

    return (
      <Card 
        title={
          <Space>
            <Text>Peringatan Kebocoran (SOP-04)</Text>
            {overduePayments.length > 0 && <Tag color="error">Critical</Tag>}
          </Space>
        }
        className={styles.card}
        extra={<Text type="danger" strong>{overduePayments.length} Tertunda &gt; 24j</Text>}
      >
        <Flex vertical gap={12}>
          {overduePayments.slice(0, 3).map((item: BorrowingRequest) => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar icon={<ClockCircleOutlined />} style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }} />
              <div style={{ flex: 1 }}>
                <Space><Text strong>{item.requestNumber}</Text><Tag color="red">Belum Bayar</Tag></Space>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>{item.assetName} ({item.requesterOpdName})</Text>
                  <Text type="danger" style={{ fontSize: 12 }}>e-Billing: {item.billingCode}</Text>
                </div>
              </div>
              <Button size="small" type="primary" ghost>Tagih</Button>
            </div>
          ))}
        </Flex>
      </Card>
    );
  };

  const renderGPSVerification = () => {
    const mismatchedAssets = mockVehicles.filter(v => v.status === 'dipinjam'); // Simulation
    
    return (
      <Card title="Verifikasi GPS (SOP-02)" className={styles.card}>
        <div style={{ padding: '0 0 16px 0' }}>
          <Progress 
            percent={85} 
            status="active" 
            strokeColor="#10B981" 
            format={() => '85% Verified'} 
          />
          <Text type="secondary" style={{ fontSize: 12 }}>Aset berada di lokasi proyek terdaftar</Text>
        </div>
        <Divider style={{ margin: '12px 0' }} />
        <Flex vertical gap={8}>
          {mismatchedAssets.slice(0, 2).map(item => (
            <div key={item.id} style={{ padding: '8px 0' }}>
              <Space orientation="vertical" size={2}>
                <Space>
                  <EnvironmentOutlined style={{ color: '#EF4444' }} />
                  <Text strong>{item.plateNumber}</Text>
                  <Tag color="error">Diluar Proyek</Tag>
                </Space>
                <Text type="secondary" style={{ fontSize: 11 }}>
                  Lokasi: <span style={{ color: '#EF4444' }}>±850m dari titik SPK</span>
                </Text>
              </Space>
            </div>
          ))}
        </Flex>
      </Card>
    );
  };

  // Determine which widgets to render based on role
  const roleWidgets = user?.role ? dashboardConfig[user.role] : [];
  const showExecutiveStats = user?.role === 'walikota';

  return (
    <div className={styles.dashboard}>
      {renderWelcome()}
      
      <div className={styles.section}>
        {showExecutiveStats ? renderExecutiveStats() : renderStats()}
      </div>

      <Row gutter={[16, 16]} className={styles.section}>
        <Col xs={24} lg={16}>
          {roleWidgets.includes('recentBorrowings') && renderRecentBorrowings()}
          {roleWidgets.includes('pendingApprovals') && renderPendingApprovals()}
          {roleWidgets.includes('leakageAlerts') && renderLeakageAlerts()}
        </Col>
        <Col xs={24} lg={8}>
          {roleWidgets.includes('assetCondition') && renderAssetCondition()}
          {roleWidgets.includes('maintenanceSchedule') && renderMaintenanceSchedule()}
          {roleWidgets.includes('gpsVerification') && renderGPSVerification()}
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
