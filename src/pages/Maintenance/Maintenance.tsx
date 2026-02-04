import React, { useState, useMemo } from 'react';
import { 
  Table, Card, Typography, Space, Button, Input, Select, 
  Tag, Row, Col, App, Dropdown
} from 'antd';
import type { TableColumnsType } from 'antd';
import { 
  SearchOutlined, 
  PlusOutlined, 
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  DownloadOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { mockMaintenance } from '@/mocks';
import { maintenanceTypeNames, maintenanceStatusNames, priorityColors } from '@/types';
import type { MaintenanceRecord, MaintenanceStatus, MaintenancePriority } from '@/types';
import { StatusBadge, StatCard } from '@/components/common';
import styles from './Maintenance.module.css';

const { Title, Text } = Typography;

export const MaintenancePage: React.FC = () => {
  const navigate = useNavigate();
  const { message } = App.useApp();
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<MaintenanceStatus | 'all'>('all');
  const [loading, setLoading] = useState(false);

  const stats = useMemo(() => ({
    total: mockMaintenance.length,
    scheduled: mockMaintenance.filter(m => m.status === 'scheduled').length,
    inProgress: mockMaintenance.filter(m => m.status === 'in_progress').length,
    totalCost: mockMaintenance.reduce((sum, m) => sum + m.totalCost, 0),
  }), []);

  const filteredData = useMemo(() => {
    return mockMaintenance.filter(m => {
      const matchesSearch = 
        m.workOrderNumber.toLowerCase().includes(searchText.toLowerCase()) ||
        m.assetName.toLowerCase().includes(searchText.toLowerCase()) ||
        m.assetPlateNumber?.toLowerCase().includes(searchText.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchText, statusFilter]);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Data pemeliharaan diperbarui');
    }, 800);
  };

  const columns: TableColumnsType<MaintenanceRecord> = [
    {
      title: 'No. Work Order',
      dataIndex: 'workOrderNumber',
      key: 'wo',
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: 'Aset / Kendaraan',
      key: 'asset',
      render: (_, record) => (
        <Space orientation="vertical" size={0}>
          <Text>{record.assetName}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.assetPlateNumber || 'Alat Berat'}</Text>
        </Space>
      ),
    },
    {
      title: 'Tipe',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag>{maintenanceTypeNames[type as keyof typeof maintenanceTypeNames]}</Tag>,
    },
    {
      title: 'Prioritas',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: MaintenancePriority) => (
        <Tag color={priorityColors[priority]}>{priority.toUpperCase()}</Tag>
      ),
    },
    {
      title: 'Jadwal',
      dataIndex: 'scheduledDate',
      key: 'schedule',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: MaintenanceStatus) => <StatusBadge status={status} />,
    },
    {
      title: 'Biaya (Est)',
      dataIndex: 'totalCost',
      key: 'cost',
      align: 'right',
      render: (cost) => <Text strong>Rp {cost.toLocaleString('id-ID')}</Text>,
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_, _record) => (
        <Dropdown 
          menu={{ 
            items: [
              { key: 'view', icon: <EyeOutlined />, label: 'Lihar Detail' },
              { key: 'edit', icon: <EditOutlined />, label: 'Update Status' },
            ] 
          }} 
          trigger={['click']}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Pemeliharaan & Perbaikan</Title>
          <Text type="secondary">Jadwal servis rutin dan perbaikan aset daerah</Text>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={handleRefresh}>Refresh</Button>
          <Button icon={<DownloadOutlined />}>Laporan Bulanan</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/maintenance/new')}>
            Tambah Jadwal
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]} className={styles.statsRow}>
        <Col xs={24} sm={12} md={6}>
          <StatCard title="Total Servis" value={stats.total} color="primary" />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatCard title="Terjadwal" value={stats.scheduled} color="info" />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatCard title="Sedang Dikerjakan" value={stats.inProgress} color="warning" />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small" variant="borderless" style={{ background: '#F0F9FF', borderRadius: 16 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>REALISASI BIAYA</Text>
            <div>
              <Text strong style={{ fontSize: 18 }}>Rp {(stats.totalCost / 1000000).toFixed(1)}M</Text>
            </div>
          </Card>
        </Col>
      </Row>

      <Card className={styles.filterCard} variant="borderless">
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Input 
              placeholder="Cari Work Order atau Nama Kendaraan..." 
              prefix={<SearchOutlined />} 
              size="large"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} md={12}>
            <Select 
              style={{ width: '100%' }} 
              size="large"
              value={statusFilter}
              onChange={setStatusFilter}
            >
              <Select.Option value="all">Semua Status</Select.Option>
              {Object.entries(maintenanceStatusNames).map(([key, label]) => (
                <Select.Option key={key} value={key}>{label}</Select.Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Card>

      <Card className={styles.tableCard} variant="borderless">
        <Table 
          columns={columns} 
          dataSource={filteredData} 
          rowKey="id" 
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default MaintenancePage;
