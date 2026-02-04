/**
 * Maintenance types
 */
export type MaintenanceType =
    | 'routine'     // Perawatan rutin
    | 'repair'      // Perbaikan
    | 'overhaul'    // Overhaul
    | 'accident';   // Kecelakaan

/**
 * Maintenance status
 */
export type MaintenanceStatus =
    | 'scheduled'
    | 'in_progress'
    | 'completed'
    | 'cancelled';

/**
 * Maintenance priority
 */
export type MaintenancePriority = 'low' | 'medium' | 'high' | 'urgent';

/**
 * Maintenance record
 */
export interface MaintenanceRecord {
    id: string;
    workOrderNumber: string;
    assetId: string;
    assetName: string;
    assetPlateNumber?: string;
    type: MaintenanceType;
    priority: MaintenancePriority;
    status: MaintenanceStatus;
    description: string;
    scheduledDate: string;
    startDate?: string;
    completedDate?: string;
    mechanicId?: string;
    mechanicName?: string;
    vendor?: string;
    parts: MaintenancePart[];
    laborCost: number;
    partsCost: number;
    totalCost: number;
    odometerReading?: number;
    hoursReading?: number;
    notes?: string;
    photos?: string[];
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}

/**
 * Maintenance part
 */
export interface MaintenancePart {
    id: string;
    name: string;
    partNumber?: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

/**
 * Maintenance type display names
 */
export const maintenanceTypeNames: Record<MaintenanceType, string> = {
    routine: 'Perawatan Rutin',
    repair: 'Perbaikan',
    overhaul: 'Overhaul',
    accident: 'Perbaikan Kecelakaan',
};

/**
 * Maintenance status display names
 */
export const maintenanceStatusNames: Record<MaintenanceStatus, string> = {
    scheduled: 'Terjadwal',
    in_progress: 'Dalam Pengerjaan',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
};

/**
 * Maintenance priority display names
 */
export const maintenancePriorityNames: Record<MaintenancePriority, string> = {
    low: 'Rendah',
    medium: 'Sedang',
    high: 'Tinggi',
    urgent: 'Mendesak',
};

/**
 * Priority colors for UI
 */
export const priorityColors: Record<MaintenancePriority, string> = {
    low: 'default',
    medium: 'blue',
    high: 'orange',
    urgent: 'red',
};
