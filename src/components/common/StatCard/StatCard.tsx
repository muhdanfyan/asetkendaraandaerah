import React from 'react';
import { Card, Typography, Space, Tag } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import styles from './StatCard.module.css';

const { Text, Title } = Typography;

interface StatCardProps {
  title: string;
  value: number | string;
  prefix?: React.ReactNode;
  suffix?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  loading?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  prefix,
  suffix,
  trend,
  icon,
  color = 'primary',
  loading = false,
}) => {
  return (
    <Card 
      className={`${styles.card} ${styles[color]}`}
      loading={loading}
      variant="borderless"
    >
      <div className={styles.content}>
        <div className={styles.info}>
          <Text type="secondary" className={styles.title}>{title}</Text>
          <div className={styles.valueRow}>
            {prefix && <span className={styles.prefix}>{prefix}</span>}
            <Title level={3} className={styles.value}>
              {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
            </Title>
            {suffix && <Text type="secondary" className={styles.suffix}>{suffix}</Text>}
          </div>
          {trend && (
            <Space size={4}>
              <Tag 
                color={trend.isPositive ? 'success' : 'error'} 
                className={styles.trendTag}
              >
                {trend.isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                {Math.abs(trend.value)}%
              </Tag>
              <Text type="secondary" className={styles.trendText}>vs bulan lalu</Text>
            </Space>
          )}
        </div>
        {icon && (
          <div className={`${styles.iconWrapper} ${styles[`icon${color.charAt(0).toUpperCase() + color.slice(1)}`]}`}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
