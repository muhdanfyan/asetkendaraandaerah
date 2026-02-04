import type { MaintenanceRecord, MaintenanceType, MaintenanceStatus, MaintenancePriority } from '@/types';
import { mockVehicles } from './vehicles';
import { mockEquipment } from './equipment';
import { mockUsers } from './users';

const maintenanceTypes: MaintenanceType[] = ['routine', 'repair', 'overhaul', 'accident'];
// Priority values used inline for weighted distribution

const maintenanceDescriptions: Record<MaintenanceType, string[]> = {
    routine: [
        'Ganti oli mesin dan filter',
        'Service berkala 10.000 KM',
        'Pengecekan rem dan kampas',
        'Rotasi dan balancing ban',
        'Tune up mesin',
        'Ganti filter udara dan AC',
    ],
    repair: [
        'Perbaikan sistem pendingin',
        'Ganti aki kendaraan',
        'Perbaikan sistem kelistrikan',
        'Ganti kampas rem',
        'Perbaikan power steering',
        'Ganti kopling',
    ],
    overhaul: [
        'Overhaul mesin lengkap',
        'Rekondisi transmisi',
        'Overhaul sistem hidrolik',
    ],
    accident: [
        'Perbaikan body akibat kecelakaan',
        'Ganti bumper depan',
        'Perbaikan rangka kendaraan',
    ],
};

const vendors = [
    'Bengkel Resmi Toyota Kendari',
    'Bengkel Mitra Jaya',
    'CV Teknik Mandiri',
    'PT Auto Service Indonesia',
    'Bengkel Dinas PUPR',
];

const parts = [
    { name: 'Oli Mesin', price: 450000 },
    { name: 'Filter Oli', price: 85000 },
    { name: 'Filter Udara', price: 120000 },
    { name: 'Kampas Rem Depan', price: 350000 },
    { name: 'Kampas Rem Belakang', price: 280000 },
    { name: 'Aki 12V 60Ah', price: 850000 },
    { name: 'Ban 205/65 R15', price: 950000 },
    { name: 'Busi Set (4pcs)', price: 280000 },
    { name: 'V-Belt', price: 180000 },
    { name: 'Bearing Roda', price: 420000 },
];

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateWorkOrderNumber = (date: Date, index: number): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `WO/${year}${month}/${String(index).padStart(4, '0')}`;
};

/**
 * Generate mock maintenance records
 */
const generateMaintenance = (): MaintenanceRecord[] => {
    const records: MaintenanceRecord[] = [];
    const now = new Date();
    const mechanics = mockUsers.filter(u => u.role === 'mekanik');
    const allAssets = [...mockVehicles, ...mockEquipment];

    for (let i = 0; i < 80; i++) {
        const asset = randomItem(allAssets);
        const mechanic = randomItem(mechanics);
        const type = randomItem(maintenanceTypes);

        // Weight priority based on type
        let priority: MaintenancePriority;
        if (type === 'accident') {
            priority = Math.random() < 0.7 ? 'urgent' : 'high';
        } else if (type === 'overhaul') {
            priority = Math.random() < 0.5 ? 'high' : 'medium';
        } else if (type === 'repair') {
            priority = randomItem(['medium', 'high', 'urgent']);
        } else {
            priority = randomItem(['low', 'medium']);
        }

        const scheduledDate = new Date(now);
        scheduledDate.setDate(scheduledDate.getDate() - Math.floor(Math.random() * 90) + 30);

        // Determine status based on scheduled date
        let status: MaintenanceStatus;
        const daysDiff = Math.floor((now.getTime() - scheduledDate.getTime()) / 86400000);

        if (daysDiff < 0) {
            status = 'scheduled';
        } else if (daysDiff < 3) {
            status = Math.random() < 0.5 ? 'in_progress' : 'completed';
        } else {
            status = Math.random() < 0.9 ? 'completed' : 'cancelled';
        }

        // Generate parts used
        const partsCount = Math.floor(Math.random() * 4) + 1;
        const usedParts = [];
        let partsCost = 0;
        for (let j = 0; j < partsCount; j++) {
            const part = randomItem(parts);
            const qty = Math.floor(Math.random() * 2) + 1;
            usedParts.push({
                id: `part-${i}-${j}`,
                name: part.name,
                quantity: qty,
                unitPrice: part.price,
                totalPrice: part.price * qty,
            });
            partsCost += part.price * qty;
        }

        const laborCost = (Math.floor(Math.random() * 5) + 1) * 100000;

        const record: MaintenanceRecord = {
            id: `maintenance-${String(i + 1).padStart(3, '0')}`,
            workOrderNumber: generateWorkOrderNumber(scheduledDate, i + 1),
            assetId: asset.id,
            assetName: asset.name,
            assetPlateNumber: asset.plateNumber,
            type,
            priority,
            status,
            description: randomItem(maintenanceDescriptions[type]),
            scheduledDate: scheduledDate.toISOString().split('T')[0],
            startDate: status !== 'scheduled' ? scheduledDate.toISOString().split('T')[0] : undefined,
            completedDate: status === 'completed' ? new Date(scheduledDate.getTime() + 86400000 * (Math.floor(Math.random() * 3) + 1)).toISOString().split('T')[0] : undefined,
            mechanicId: mechanic.id,
            mechanicName: mechanic.name,
            vendor: Math.random() > 0.5 ? randomItem(vendors) : undefined,
            parts: usedParts,
            laborCost,
            partsCost,
            totalCost: laborCost + partsCost,
            odometerReading: asset.category === 'kendaraan' ? asset.totalKilometers : undefined,
            hoursReading: asset.category === 'alat_berat' ? asset.totalHours : undefined,
            notes: Math.random() > 0.6 ? 'Perlu monitoring kondisi setelah perbaikan' : undefined,
            createdBy: 'user-004',
            createdAt: scheduledDate.toISOString(),
            updatedAt: now.toISOString(),
        };

        records.push(record);
    }

    return records.sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime());
};

export const mockMaintenance: MaintenanceRecord[] = generateMaintenance();

/**
 * Get maintenance by ID
 */
export const getMaintenanceById = (id: string): MaintenanceRecord | undefined => {
    return mockMaintenance.find(m => m.id === id);
};

/**
 * Get maintenance by asset
 */
export const getMaintenanceByAsset = (assetId: string): MaintenanceRecord[] => {
    return mockMaintenance.filter(m => m.assetId === assetId);
};

/**
 * Get maintenance statistics
 */
export const getMaintenanceStats = () => {
    const now = new Date();
    const thisMonth = mockMaintenance.filter(m => {
        const date = new Date(m.scheduledDate);
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });

    return {
        total: mockMaintenance.length,
        scheduled: mockMaintenance.filter(m => m.status === 'scheduled').length,
        inProgress: mockMaintenance.filter(m => m.status === 'in_progress').length,
        completed: mockMaintenance.filter(m => m.status === 'completed').length,
        thisMonth: thisMonth.length,
        totalCost: mockMaintenance.reduce((sum, m) => sum + m.totalCost, 0),
    };
};
