import type { BorrowingRequest, BorrowingStatus, BorrowingPurpose } from '@/types';
import { mockVehicles } from './vehicles';
import { mockUsers } from './users';

const purposes: BorrowingPurpose[] = ['dinas_dalam_kota', 'dinas_luar_kota', 'kegiatan_khusus', 'inspeksi', 'proyek'];

const destinations = [
    'Kantor Kelurahan Wajo',
    'Kecamatan Betoambari',
    'RSUD Kota Baubau',
    'Pelabuhan Murhum',
    'Bandara Betoambari',
    'Pasar Wameo',
    'GOR Betoambari',
    'Kantor Gubernur Sultra',
    'Kantor DPRD Kota Baubau',
    'Kantor Kelurahan Katobengke',
];

const generateRequestNumber = (date: Date, index: number): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `REQ/${year}${month}/${String(index).padStart(4, '0')}`;
};

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/**
 * Generate mock borrowing requests
 */
const generateBorrowings = (): BorrowingRequest[] => {
    const borrowings: BorrowingRequest[] = [];
    const now = new Date();

    // Get available vehicles for borrowing
    const availableVehicles = mockVehicles.filter(v =>
        v.category === 'kendaraan' && v.condition !== 'tidak_layak'
    );

    // Get pemohon users
    const pemohonUsers = mockUsers.filter(u =>
        ['pemohon', 'admin_opd'].includes(u.role)
    );

    // Get operator users
    const operators = mockUsers.filter(u => u.role === 'operator');

    const statuses: BorrowingStatus[] = [
        'pending',
        'approved_kepala_uptd',
        'approved_kadis',
        'billing_issued',
        'paid',
        'in_use',
        'returned',
        'rejected'
    ];

    for (let i = 0; i < 50; i++) {
        const vehicle = randomItem(availableVehicles);
        const requester = randomItem(pemohonUsers);
        const driver = randomItem(operators);

        // Generate dates
        const requestDate = new Date(now);
        requestDate.setDate(requestDate.getDate() - Math.floor(Math.random() * 60));

        const startDate = new Date(requestDate);
        startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 7) + 1);

        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 5) + 1);

        const status = randomItem(statuses);
        const isPaid = status === 'paid' || status === 'in_use' || status === 'returned';

        const borrowing: BorrowingRequest = {
            id: `borrowing-${String(i + 1).padStart(3, '0')}`,
            requestNumber: generateRequestNumber(requestDate, i + 1),
            billingCode: (status !== 'pending' && status !== 'draft') ? `99${Math.floor(10000000 + Math.random() * 90000000)}` : undefined,
            paymentStatus: isPaid ? 'paid' : (status === 'billing_issued' ? 'pending' : 'pending'),
            assetId: vehicle.id,
            assetName: vehicle.name,
            assetPlateNumber: vehicle.plateNumber,
            requesterId: requester.id,
            requesterName: requester.name,
            requesterOpdId: requester.opdId || '',
            requesterOpdName: requester.opdName || '',
            purpose: randomItem(purposes),
            purposeDescription: `Perjalanan dinas untuk keperluan ${randomItem(['rapat koordinasi', 'monitoring', 'survei lapangan', 'kunjungan kerja', 'pengambilan dokumen'])}`,
            destination: randomItem(destinations),
            destinationCoordinates: {
                lat: -5.4667 + (Math.random() - 0.5) * 0.1,
                lng: 122.6167 + (Math.random() - 0.5) * 0.1,
            },
            startDate: startDate.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0],
            passengers: Math.floor(Math.random() * 6) + 1,
            driverId: driver.id,
            driverName: driver.name,
            status,
            approvals: (status !== 'pending' && status !== 'draft') ? [
                {
                    id: `approval-${i}-1`,
                    approverId: 'user-003',
                    approverName: 'H. Moh. Fauzi, S.T., M.Si.',
                    approverRole: 'Kepala UPTD',
                    status: status === 'rejected' ? 'rejected' : 'approved',
                    notes: status === 'rejected' ? 'Kendaraan tidak tersedia pada tanggal yang diminta' : 'Disetujui untuk operasional',
                    timestamp: new Date(requestDate.getTime() + 86400000).toISOString(),
                },
            ] : [],
            checklistBefore: (status === 'in_use' || status === 'returned') ? {
                exterior: [],
                interior: [],
                mechanical: [],
                documents: [],
                gpsVerified: true,
                completedBy: driver.name,
                completedAt: startDate.toISOString(),
            } : undefined,
            odometerBefore: status === 'in_use' || status === 'returned' ? vehicle.totalKilometers : undefined,
            odometerAfter: status === 'returned' ? (vehicle.totalKilometers || 0) + Math.floor(Math.random() * 200) + 20 : undefined,
            fuelProofUrl: '/assets/mocks/fuel-receipt.jpg',
            notes: Math.random() > 0.7 ? 'Mohon dipersiapkan tepat waktu' : undefined,
            createdAt: requestDate.toISOString(),
            updatedAt: now.toISOString(),
        };

        borrowings.push(borrowing);
    }

    return borrowings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const mockBorrowings: BorrowingRequest[] = generateBorrowings();

/**
 * Get borrowing by ID
 */
export const getBorrowingById = (id: string): BorrowingRequest | undefined => {
    return mockBorrowings.find(b => b.id === id);
};

/**
 * Get borrowings by status
 */
export const getBorrowingsByStatus = (status: BorrowingStatus): BorrowingRequest[] => {
    return mockBorrowings.filter(b => b.status === status);
};

/**
 * Get borrowings by requester
 */
export const getBorrowingsByRequester = (requesterId: string): BorrowingRequest[] => {
    return mockBorrowings.filter(b => b.requesterId === requesterId);
};

/**
 * Get borrowing statistics
 */
export const getBorrowingStats = () => {
    return {
        total: mockBorrowings.length,
        pending: mockBorrowings.filter(b => b.status === 'pending').length,
        approved: mockBorrowings.filter(b => ['approved_kepala_uptd', 'approved_kadis'].includes(b.status)).length,
        paid: mockBorrowings.filter(b => b.status === 'paid').length,
        inUse: mockBorrowings.filter(b => b.status === 'in_use').length,
        returned: mockBorrowings.filter(b => b.status === 'returned').length,
        rejected: mockBorrowings.filter(b => b.status === 'rejected').length,
    };
};
