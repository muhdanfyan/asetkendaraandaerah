import React from 'react';
import { Tag } from 'antd';
import type { AssetStatus, AssetCondition, BorrowingStatus, MaintenanceStatus, MaintenancePriority } from '@/types';

interface StatusBadgeProps {
  status: AssetStatus | AssetCondition | BorrowingStatus | MaintenanceStatus | MaintenancePriority;
  type?: 'asset' | 'condition' | 'borrowing' | 'maintenance' | 'priority';
}

const statusConfig: Record<string, { color: string; label: string }> = {
  // Asset status
  tersedia: { color: 'success', label: 'Tersedia' },
  dipinjam: { color: 'processing', label: 'Dipinjam' },
  dalam_perawatan: { color: 'warning', label: 'Dalam Perawatan' },
  tidak_aktif: { color: 'default', label: 'Tidak Aktif' },
  
  // Asset condition
  baik: { color: 'success', label: 'Baik' },
  rusak_ringan: { color: 'warning', label: 'Rusak Ringan' },
  rusak_berat: { color: 'error', label: 'Rusak Berat' },
  tidak_layak: { color: 'default', label: 'Tidak Layak' },
  
  // Borrowing status
  draft: { color: 'default', label: 'Draft' },
  pending: { color: 'processing', label: 'Menunggu' },
  approved_kepala: { color: 'cyan', label: 'Disetujui Kepala' },
  approved_admin: { color: 'blue', label: 'Siap Digunakan' },
  in_use: { color: 'green', label: 'Sedang Digunakan' },
  returned: { color: 'purple', label: 'Dikembalikan' },
  rejected: { color: 'error', label: 'Ditolak' },
  cancelled: { color: 'default', label: 'Dibatalkan' },
  
  // Maintenance status
  scheduled: { color: 'blue', label: 'Terjadwal' },
  in_progress: { color: 'processing', label: 'Dalam Pengerjaan' },
  completed: { color: 'success', label: 'Selesai' },
  
  // Priority
  low: { color: 'default', label: 'Rendah' },
  medium: { color: 'blue', label: 'Sedang' },
  high: { color: 'orange', label: 'Tinggi' },
  urgent: { color: 'error', label: 'Mendesak' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status] || { color: 'default', label: status };
  
  return (
    <Tag color={config.color} style={{ borderRadius: 6, margin: 0 }}>
      {config.label}
    </Tag>
  );
};

export default StatusBadge;
