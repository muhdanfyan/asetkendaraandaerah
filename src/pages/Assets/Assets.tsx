import React, { useState, useMemo } from 'react';
import { 
  Card, Table, Input, Select, Space, Button, Tag, Typography, Row, Col, 
  Dropdown, message 
} from 'antd';
import type { MenuProps, TableColumnsType } from 'antd';
import {
  SearchOutlined,

  PlusOutlined,
  DownloadOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  MoreOutlined,
  CarOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { mockVehicles, mockEquipment, mockOPDs } from '@/mocks';
import { useAuthStore } from '@/stores';
import { StatCard, StatusBadge } from '@/components/common';
import type { Asset, AssetStatus, AssetCondition, VehicleType } from '@/types';
import styles from './Assets.module.css';

const { Title, Text } = Typography;
const { Option } = Select;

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

export const AssetsPage: React.FC = () => {
  const navigate = useNavigate();
  const { hasPermission } = useAuthStore();
  
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<AssetStatus | 'all'>('all');
  const [conditionFilter, setConditionFilter] = useState<AssetCondition | 'all'>('all');
  const [opdFilter, setOpdFilter] = useState<string>('all');
  const [loading, setLoading] = useState(false);

  const allAssets = useMemo(() => [...mockVehicles, ...mockEquipment], []);
  
  const filteredAssets = useMemo(() => {
    return allAssets.filter(asset => {
      const matchesSearch = 
        asset.name.toLowerCase().includes(searchText.toLowerCase()) ||
        asset.plateNumber?.toLowerCase().includes(searchText.toLowerCase()) ||
        asset.registrationNumber.toLowerCase().includes(searchText.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;
      const matchesCondition = conditionFilter === 'all' || asset.condition === conditionFilter;
      const matchesOpd = opdFilter === 'all' || asset.opdId === opdFilter;
      
      return matchesSearch && matchesStatus && matchesCondition && matchesOpd;
    });
  }, [allAssets, searchText, statusFilter, conditionFilter, opdFilter]);

  const stats = useMemo(() => ({
    total: allAssets.length,
    tersedia: allAssets.filter(a => a.status === 'tersedia').length,
    dipinjam: allAssets.filter(a => a.status === 'dipinjam').length,
    perawatan: allAssets.filter(a => a.status === 'dalam_perawatan').length,
  }), [allAssets]);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Data berhasil diperbarui');
    }, 800);
  };

  const handleExport = () => {
    message.info('Fitur export akan segera tersedia');
  };

  const handleView = (id: string) => {
    navigate(`/assets/${id}`);
  };

  const handleEdit = (id: string) => {
    navigate(`/assets/${id}/edit`);
  };

  const handleDelete = (_id: string) => {
    message.warning('Fitur hapus dalam pengembangan');
  };

  const getRowActions = (record: Asset): MenuProps['items'] => [
    {
      key: 'view',
      icon: <EyeOutlined />,
      label: 'Lihat Detail',
      onClick: () => handleView(record.id),
    },
    ...(hasPermission('assets:edit') ? [{
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Edit',
      onClick: () => handleEdit(record.id),
    }] : []),
    ...(hasPermission('assets:delete') ? [{
      type: 'divider' as const,
    }, {
      key: 'delete',
      icon: <DeleteOutlined />,
      label: 'Hapus',
      danger: true,
      onClick: () => handleDelete(record.id),
    }] : []),
  ];

  const columns: TableColumnsType<Asset> = [
    {
      title: 'Kendaraan/Alat',
      key: 'asset',
      fixed: 'left',
      width: 280,
      render: (_, record) => (
        <Space>
          <div className={styles.assetIcon}>
            <CarOutlined />
          </div>
          <div>
            <Text strong>{record.name}</Text>
            <div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {record.plateNumber || record.registrationNumber}
              </Text>
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Tipe',
      key: 'type',
      width: 120,
      render: (_, record) => (
        <Tag>
          {record.vehicleType 
            ? vehicleTypeLabels[record.vehicleType] 
            : record.equipmentType?.replace('_', ' ')}
        </Tag>
      ),
    },
    {
      title: 'OPD',
      dataIndex: 'opdName',
      key: 'opd',
      width: 150,
      ellipsis: true,
    },
    {
      title: 'Tahun',
      dataIndex: 'year',
      key: 'year',
      width: 80,
      align: 'center',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (status: AssetStatus) => <StatusBadge status={status} />,
    },
    {
      title: 'Kondisi',
      dataIndex: 'condition',
      key: 'condition',
      width: 120,
      render: (condition: AssetCondition) => <StatusBadge status={condition} />,
    },
    {
      title: 'Nilai Aset',
      dataIndex: 'currentValue',
      key: 'value',
      width: 150,
      align: 'right',
      render: (value: number) => (
        <Text>Rp {value.toLocaleString('id-ID')}</Text>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown menu={{ items: getRowActions(record) }} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Aset Kendaraan & Alat</Title>
          <Text type="secondary">Kelola data kendaraan dan alat berat daerah</Text>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
            Refresh
          </Button>
          <Button icon={<DownloadOutlined />} onClick={handleExport}>
            Export
          </Button>
          {hasPermission('assets:create') && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/assets/new')}>
              Tambah Aset
            </Button>
          )}
        </Space>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]} className={styles.stats}>
        <Col xs={12} sm={6}>
          <StatCard title="Total Aset" value={stats.total} color="primary" />
        </Col>
        <Col xs={12} sm={6}>
          <StatCard title="Tersedia" value={stats.tersedia} color="success" />
        </Col>
        <Col xs={12} sm={6}>
          <StatCard title="Dipinjam" value={stats.dipinjam} color="info" />
        </Col>
        <Col xs={12} sm={6}>
          <StatCard title="Perawatan" value={stats.perawatan} color="warning" />
        </Col>
      </Row>

      {/* Filters */}
      <Card className={styles.filterCard}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Input
              placeholder="Cari kendaraan..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={4}>
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: '100%' }}
              placeholder="Status"
            >
              <Option value="all">Semua Status</Option>
              <Option value="tersedia">Tersedia</Option>
              <Option value="dipinjam">Dipinjam</Option>
              <Option value="dalam_perawatan">Perawatan</Option>
              <Option value="tidak_aktif">Tidak Aktif</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={4}>
            <Select
              value={conditionFilter}
              onChange={setConditionFilter}
              style={{ width: '100%' }}
              placeholder="Kondisi"
            >
              <Option value="all">Semua Kondisi</Option>
              <Option value="baik">Baik</Option>
              <Option value="rusak_ringan">Rusak Ringan</Option>
              <Option value="rusak_berat">Rusak Berat</Option>
              <Option value="tidak_layak">Tidak Layak</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Select
              value={opdFilter}
              onChange={setOpdFilter}
              style={{ width: '100%' }}
              placeholder="OPD"
              showSearch
              optionFilterProp="children"
            >
              <Option value="all">Semua OPD</Option>
              {mockOPDs.map(opd => (
                <Option key={opd.id} value={opd.id}>{opd.shortName}</Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card className={styles.tableCard}>
        <Table
          dataSource={filteredAssets}
          columns={columns}
          rowKey="id"
          loading={loading}
          scroll={{ x: 1200 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} dari ${total} aset`,
            pageSize: 10,
          }}
        />
      </Card>
    </div>
  );
};

export default AssetsPage;
