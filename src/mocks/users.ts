import type { User, UserRole } from '@/types';

/**
 * Mock users for each role
 */
export const mockUsers: User[] = [
    // Super Admin (Diskominfo)
    {
        id: 'user-001',
        nip: '198203151999031010',
        name: 'Ahmad Fauzi',
        email: 'ahmad.fauzi@baubaukota.go.id',
        role: 'super_admin',
        opdId: 'opd-007',
        opdName: 'Dinas Komunikasi dan Informatika',
        phone: '081234567890',
        position: 'Kepala Bidang Aplikasi Informatika',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:30:00.000Z',
    },
    // Walikota
    {
        id: 'user-002',
        nip: '196501011985031001',
        name: 'Dr. H. AS. Tamrin, M.H',
        email: 'walikota@baubaukota.go.id',
        role: 'walikota',
        opdId: 'opd-001',
        opdName: 'Sekretariat Daerah Kota Baubau',
        phone: '081234567891',
        position: 'Walikota Baubau',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Walikota',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T07:00:00.000Z',
    },
    // Kepala OPD - DPUPR
    {
        id: 'user-003',
        nip: '196712201992031006',
        name: 'Ir. H. La Ode Sabaruddin, MT',
        email: 'kepala.dpupr@baubaukota.go.id',
        role: 'kepala_opd',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567892',
        position: 'Kepala Dinas PUPR',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sabaruddin',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:00:00.000Z',
    },
    // Admin OPD - DPUPR
    {
        id: 'user-004',
        nip: '198506121010031005',
        name: 'La Ode Ridwan, S.T',
        email: 'admin.dpupr@baubaukota.go.id',
        role: 'admin_opd',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567893',
        position: 'Staf Administrasi',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ridwan',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:15:00.000Z',
    },
    // Pemohon
    {
        id: 'user-005',
        nip: '199001151015031002',
        name: 'Wa Ode Fitri, S.Kom',
        email: 'fitri@baubaukota.go.id',
        role: 'pemohon',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567894',
        position: 'Staf Perencanaan',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fitri',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T09:00:00.000Z',
    },
    // Operator/Driver
    {
        id: 'user-006',
        nip: '198808201012031008',
        name: 'La Ode Hasan',
        email: 'hasan.driver@baubaukota.go.id',
        role: 'operator',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567895',
        position: 'Pengemudi',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hasan',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T07:30:00.000Z',
    },
    // Bendahara OPD
    {
        id: 'user-007',
        nip: '197512081998032004',
        name: 'Wa Ode Nurlaila, S.E',
        email: 'bendahara.dpupr@baubaukota.go.id',
        role: 'bendahara',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567896',
        position: 'Bendahara Pengeluaran',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nurlaila',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:45:00.000Z',
    },
    // Mekanik
    {
        id: 'user-008',
        nip: '199205101015031007',
        name: 'La Ode Bachtiar',
        email: 'mekanik@baubaukota.go.id',
        role: 'mekanik',
        opdId: 'opd-003',
        opdName: 'Dinas Pekerjaan Umum dan Penataan Ruang',
        phone: '081234567897',
        position: 'Teknisi Kendaraan',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bachtiar',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T07:45:00.000Z',
    },
    // Auditor
    {
        id: 'user-009',
        nip: '196603201988031009',
        name: 'H. La Ode Karim, S.Sos, M.M',
        email: 'auditor@baubaukota.go.id',
        role: 'auditor',
        opdId: 'opd-013',
        opdName: 'Inspektorat Daerah',
        phone: '081234567898',
        position: 'Irban Wilayah I',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Auditor',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:30:00.000Z',
    },
    // Additional Kepala OPD - Dishub
    {
        id: 'user-010',
        nip: '198005101999031002',
        name: 'La Ode Ahmad, S.STP, M.Si',
        email: 'kepala.dishub@baubaukota.go.id',
        role: 'kepala_opd',
        opdId: 'opd-004',
        opdName: 'Dinas Perhubungan',
        phone: '081234567899',
        position: 'Kepala Dinas Perhubungan',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
        createdAt: '2024-01-01T00:00:00.000Z',
        lastLogin: '2024-12-01T08:00:00.000Z',
    },
];

/**
 * Get user by credentials (mock login)
 */
export const getUserByCredentials = (nip: string, _password: string): User | undefined => {
    // In mock mode, any password works
    return mockUsers.find(user => user.nip === nip);
};

/**
 * Get user by ID
 */
export const getUserById = (id: string): User | undefined => {
    return mockUsers.find(user => user.id === id);
};

/**
 * Get users by role
 */
export const getUsersByRole = (role: UserRole): User[] => {
    return mockUsers.filter(user => user.role === role);
};

/**
 * Get users by OPD
 */
export const getUsersByOPD = (opdId: string): User[] => {
    return mockUsers.filter(user => user.opdId === opdId);
};

/**
 * Demo accounts for quick login
 */
export const demoAccounts: { role: UserRole; nip: string; name: string }[] = [
    { role: 'super_admin', nip: '198203151999031010', name: 'Ahmad Fauzi' },
    { role: 'walikota', nip: '196501011985031001', name: 'Dr. H. AS. Tamrin, M.H' },
    { role: 'kepala_opd', nip: '196712201992031006', name: 'Ir. H. La Ode Sabaruddin' },
    { role: 'admin_opd', nip: '198506121010031005', name: 'La Ode Ridwan' },
    { role: 'pemohon', nip: '199001151015031002', name: 'Wa Ode Fitri' },
    { role: 'operator', nip: '198808201012031008', name: 'La Ode Hasan' },
    { role: 'bendahara', nip: '197512081998032004', name: 'Wa Ode Nurlaila' },
    { role: 'mekanik', nip: '199205101015031007', name: 'La Ode Bachtiar' },
    { role: 'auditor', nip: '196603201988031009', name: 'H. La Ode Karim' },
];
