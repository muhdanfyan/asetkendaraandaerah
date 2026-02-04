import React, { useState, useMemo } from 'react';
import { 
  Table, Card, Typography, Space, Button, Input, Select, 
  Tag, Avatar, Drawer, Form, App, Modal, Divider, Row, Col, Tooltip
} from 'antd';
import type { TableColumnsType } from 'antd';
import { 
  SearchOutlined, 
  UserAddOutlined,
  EditOutlined,
  DeleteOutlined,
  FilterOutlined,
  ReloadOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { mockUsers } from '@/mocks';
import { roleDisplayNames } from '@/types';
import type { User, UserRole } from '@/types';
import styles from './Users.module.css';

const { Title, Text } = Typography;

export const UsersPage: React.FC = () => {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  
  const [searchText, setSearchText] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const filteredData = useMemo(() => {
    return mockUsers.filter(u => {
      const matchesSearch = 
        u.name.toLowerCase().includes(searchText.toLowerCase()) ||
        u.nip.includes(searchText) ||
        (u.opdName || '').toLowerCase().includes(searchText.toLowerCase());
      
      const matchesRole = roleFilter === 'all' || u.role === roleFilter;
      
      return matchesSearch && matchesRole;
    });
  }, [searchText, roleFilter]);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Data pengguna diperbarui');
    }, 800);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setDrawerVisible(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setDrawerVisible(true);
  };

  const handleDelete = (user: User) => {
    Modal.confirm({
      title: 'Hapus Pengguna',
      content: `Apakah Anda yakin ingin menghapus ${user.name}? Tindakan ini tidak dapat dibatalkan.`,
      okText: 'Hapus',
      okType: 'danger',
      cancelText: 'Batal',
      onOk: () => {
        message.success(`Pengguna ${user.name} berhasil dihapus (Simulasi)`);
      },
    });
  };

  const onFinish = (_values: any) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDrawerVisible(false);
      message.success(`Data pengguna berhasil ${editingUser ? 'diperbarui' : 'ditambahkan'}`);
    }, 1000);
  };

  const columns: TableColumnsType<User> = [
    {
      title: 'Nama & NIP',
      key: 'name',
      render: (_, record) => (
        <Space>
          <Avatar src={record.avatar} className={styles.userAvatar}>
            {record.name.charAt(0)}
          </Avatar>
          <div>
            <div style={{ fontWeight: 600 }}>{record.name}</div>
            <div className={styles.nipText}>{record.nip}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: UserRole) => {
        const colors: Record<UserRole, string> = {
          super_admin: 'magenta',
          walikota: 'gold',
          kepala_opd: 'blue',
          admin_opd: 'cyan',
          pemohon: 'green',
          operator: 'purple',
          bendahara: 'orange',
          mekanik: 'default',
          auditor: 'volcano',
        };
        return (
          <Tag color={colors[role]} className={styles.roleTag}>
            {roleDisplayNames[role].toUpperCase()}
          </Tag>
        );
      },
    },
    {
      title: 'OPD / Instansi',
      dataIndex: 'opdName',
      key: 'opd',
      render: (text) => <Text style={{ fontSize: 13 }}>{text || 'Pemerintah Kota Baubau'}</Text>,
    },
    {
      title: 'Aksi',
      key: 'actions',
      width: 120,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          </Tooltip>
          <Tooltip title="Hapus">
            <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record)} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Manajemen Pengguna</Title>
          <Text type="secondary">Kelola hak akses dan informasi pengguna sistem</Text>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={handleRefresh}>Refresh</Button>
          <Button type="primary" icon={<UserAddOutlined />} onClick={handleAdd}>
            Tambah Pengguna
          </Button>
        </Space>
      </div>

      <Card className={styles.card} variant="borderless">
        <Row gutter={16} className={styles.filterSection}>
          <Col xs={24} md={12}>
            <Input 
              placeholder="Cari berdasarkan nama, NIP, atau OPD..." 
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
              placeholder="Filter Role"
              value={roleFilter}
              onChange={setRoleFilter}
              suffixIcon={<FilterOutlined />}
            >
              <Select.Option value="all">Semua Role</Select.Option>
              {Object.entries(roleDisplayNames).map(([key, label]) => (
                <Select.Option key={key} value={key}>{label}</Select.Option>
              ))}
            </Select>
          </Col>
        </Row>

        <Table 
          columns={columns} 
          dataSource={filteredData} 
          rowKey="id" 
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Drawer
        title={editingUser ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}
        width={520}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        extra={
          <Space>
            <Button onClick={() => setDrawerVisible(false)}>Batal</Button>
            <Button type="primary" onClick={() => form.submit()} loading={loading}>
              Simpan
            </Button>
          </Space>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark="optional"
        >
          <Title level={5}>Informasi Dasar</Title>
          <Divider style={{ margin: '8px 0 24px' }} />
          
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="name" label="Nama Lengkap" rules={[{ required: true, message: 'Nama harus diisi' }]}>
                <Input placeholder="Contoh: Ahmad Fauzi, S.Kom" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="nip" label="NIP" rules={[{ required: true, message: 'NIP harus diisi' }]}>
                <Input placeholder="19XXXXXXXXXXXXXX" maxLength={18} />
              </Form.Item>
            </Col>
          </Row>

          <Title level={5} style={{ marginTop: 24 }}>Akses & Jabatan</Title>
          <Divider style={{ margin: '8px 0 24px' }} />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="role" label="Role Sistem" rules={[{ required: true }]}>
                <Select placeholder="Pilih Role">
                  {Object.entries(roleDisplayNames).map(([key, label]) => (
                    <Select.Option key={key} value={key}>{label}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="position" label="Jabatan">
                <Input placeholder="Contoh: Kepala Bidang" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="opdName" label="OPD / Satker" rules={[{ required: true }]}>
                <Input placeholder="Contoh: Dinas Komunikasi dan Informatika" />
              </Form.Item>
            </Col>
          </Row>

          <Title level={5} style={{ marginTop: 24 }}>Kontak</Title>
          <Divider style={{ margin: '8px 0 24px' }} />

          <Form.Item name="email" label="Email" rules={[{ type: 'email' }]}>
            <Input placeholder="user@baubaukota.go.id" />
          </Form.Item>
          <Form.Item name="phone" label="Nomor Telepon">
            <Input placeholder="08XXXXXXXXXX" />
          </Form.Item>

          <Space orientation="vertical" style={{ width: '100%', marginTop: 24 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px', background: '#F0F9FF', borderRadius: 12 }}>
              <InfoCircleOutlined style={{ color: '#3B82F6' }} />
              <Text type="secondary" style={{ fontSize: 12 }}>
                Password default untuk pengguna baru adalah NIP mereka. Pengguna disarankan segera menggantinya setelah login.
              </Text>
            </div>
          </Space>
        </Form>
      </Drawer>
    </div>
  );
};

export default UsersPage;
