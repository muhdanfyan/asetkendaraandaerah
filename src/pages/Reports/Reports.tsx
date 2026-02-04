import { 
  Row, Col, Card, Typography, Table, Tag, Space, 
  Button, DatePicker, Statistic, Progress, Divider
} from 'antd';
import { 
  DownloadOutlined, 
  BarChartOutlined,
  PieChartOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { 
  mockBorrowings
} from '@/mocks';
import styles from './Reports.module.css';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export const ReportsPage: React.FC = () => {
  // Mock revenue calculation
  const totalRevenue = mockBorrowings
    .filter(b => b.paymentStatus === 'paid')
    .length * 2500000; // Flat rate for simulation

  const columns = [
    {
      title: 'Nama Aset',
      dataIndex: 'assetName',
      key: 'assetName',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Total Penggunaan',
      key: 'usage',
      render: () => Math.floor(Math.random() * 20) + 5 + ' Hari',
    },
    {
      title: 'Utilisasi',
      key: 'utilization',
      render: () => {
        const percent = Math.floor(Math.random() * 40) + 60;
        return (
          <Space>
            <Progress percent={percent} size="small" showInfo={false} style={{ width: 60 }} />
            <Text>{percent}%</Text>
          </Space>
        );
      },
    },
    {
      title: 'Status Teknis',
      key: 'condition',
      render: () => <Tag color="success">SIAP OPS</Tag>,
    },
    {
      title: 'Pendapatan (IDR)',
      key: 'revenue',
      align: 'right' as const,
      render: () => (Math.floor(Math.random() * 50) + 10).toLocaleString() + 'jt',
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <Title level={2}>Laporan & Analitik Workshop</Title>
          <Text type="secondary">Rekapitulasi operasional dan keuangan sesuai SOP-UPTD-WB/2026</Text>
        </div>
        <Space>
          <RangePicker />
          <Button type="primary" icon={<DownloadOutlined />}>Export PDF/Excel</Button>
        </Space>
      </div>

      <Row gutter={[16, 16]} className={styles.statsRow}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard} variant="borderless">
            <Statistic 
              title="Total Pendapatan Sewa" 
              value={totalRevenue} 
              prefix="Rp" 
              styles={{ content: { color: '#10B981', fontWeight: 800 } }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>+12% dari bulan lalu</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard} variant="borderless">
            <Statistic 
              title="Target PAD" 
              value={85} 
              suffix="%" 
              styles={{ content: { color: 'var(--color-primary)' } }}
            />
            <Progress percent={85} size="small" strokeColor="var(--color-primary)" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic 
              title="Utilisasi Armada" 
              value={78} 
              suffix="%" 
              styles={{ content: { color: '#3B82F6' } }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>Rata-rata jam operasional</Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic 
              title="Tingkat Kepatuhan SOP" 
              value={98.2} 
              suffix="%" 
              styles={{ content: { color: '#8B5CF6' } }}
            />
            <Tag icon={<SafetyCertificateOutlined />} color="purple">Sangat Patuh</Tag>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Rekapitulasi Penggunaan Unit" className={styles.tableCard}>
            <Table 
              dataSource={mockBorrowings.slice(0, 8)} 
              columns={columns} 
              rowKey="id"
              pagination={false}
              size="middle"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Distribusi Pendapatan per Alat" className={styles.chartCard}>
            <div className={styles.chartPlaceholder}>
              <PieChartOutlined style={{ fontSize: 120, opacity: 0.1 }} />
              <div style={{ padding: '20px' }}>
                <div style={{ marginBottom: 12 }}>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Text>Excavator PC200</Text>
                    <Text strong>45%</Text>
                  </Space>
                  <Progress percent={45} strokeColor="#4F46E5" showInfo={false} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Text>Dump Truck 10T</Text>
                    <Text strong>30%</Text>
                  </Space>
                  <Progress percent={30} strokeColor="#10B981" showInfo={false} />
                </div>
                <div>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Text>Motor Grader</Text>
                    <Text strong>25%</Text>
                  </Space>
                  <Progress percent={25} strokeColor="#F59E0B" showInfo={false} />
                </div>
              </div>
            </div>
            <Divider />
            <Button icon={<BarChartOutlined />} block ghost>Lihat Breakdown Detail</Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ReportsPage;
