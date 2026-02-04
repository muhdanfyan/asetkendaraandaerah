import React from 'react';
import { Empty, Button, Typography } from 'antd';
import { PlusOutlined, SearchOutlined, FileSearchOutlined, InboxOutlined } from '@ant-design/icons';
import styles from './EmptyState.module.css';

const { Text, Title } = Typography;

interface EmptyStateProps {
  type?: 'no-data' | 'no-results' | 'no-permission' | 'error';
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

const defaultConfig = {
  'no-data': {
    icon: <InboxOutlined />,
    title: 'Belum Ada Data',
    description: 'Data belum tersedia. Mulai dengan menambahkan data baru.',
  },
  'no-results': {
    icon: <SearchOutlined />,
    title: 'Tidak Ditemukan',
    description: 'Tidak ada hasil yang cocok dengan pencarian Anda.',
  },
  'no-permission': {
    icon: <FileSearchOutlined />,
    title: 'Akses Terbatas',
    description: 'Anda tidak memiliki izin untuk melihat konten ini.',
  },
  'error': {
    icon: <InboxOutlined />,
    title: 'Terjadi Kesalahan',
    description: 'Terjadi kesalahan saat memuat data. Silakan coba lagi.',
  },
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'no-data',
  title,
  description,
  actionText,
  onAction,
  icon,
}) => {
  const config = defaultConfig[type];
  
  return (
    <div className={styles.container}>
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        styles={{ image: { height: 80 } }}
        description={
          <div className={styles.content}>
            <div className={styles.iconWrapper}>
              {icon || config.icon}
            </div>
            <Title level={5} className={styles.title}>
              {title || config.title}
            </Title>
            <Text type="secondary" className={styles.description}>
              {description || config.description}
            </Text>
          </div>
        }
      >
        {actionText && onAction && (
          <Button type="primary" icon={<PlusOutlined />} onClick={onAction}>
            {actionText}
          </Button>
        )}
      </Empty>
    </div>
  );
};

export default EmptyState;
