/**
 * User role types for SIMAKA-D system
 * Each role has different permissions and dashboard views
 */
export type UserRole =
    | 'super_admin'    // Diskominfo - Full system control
    | 'walikota'       // Executive dashboard
    | 'kepala_opd'     // OPD management
    | 'admin_opd'      // Daily operations
    | 'pemohon'        // Loan requests
    | 'operator'       // Driver/operator
    | 'bendahara'      // Finance
    | 'mekanik'        // Maintenance
    | 'auditor';       // Oversight

/**
 * User interface
 */
export interface User {
    id: string;
    nip: string;
    name: string;
    email: string;
    role: UserRole;
    opdId?: string;
    opdName?: string;
    avatar?: string;
    phone?: string;
    position?: string;
    createdAt: string;
    lastLogin?: string;
}

/**
 * Authentication state
 */
export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

/**
 * Login credentials
 */
export interface LoginCredentials {
    nip: string;
    password: string;
}

/**
 * Permission types
 */
export type Permission =
    | 'dashboard:view'
    | 'assets:view'
    | 'assets:create'
    | 'assets:edit'
    | 'assets:delete'
    | 'borrowing:view'
    | 'borrowing:create'
    | 'borrowing:approve'
    | 'borrowing:reject'
    | 'maintenance:view'
    | 'maintenance:create'
    | 'maintenance:edit'
    | 'tracking:view'
    | 'reports:view'
    | 'reports:export'
    | 'users:view'
    | 'users:manage'
    | 'settings:view'
    | 'settings:manage';

/**
 * Role permissions mapping
 */
export const rolePermissions: Record<UserRole, Permission[]> = {
    super_admin: [
        'dashboard:view', 'assets:view', 'assets:create', 'assets:edit', 'assets:delete',
        'borrowing:view', 'borrowing:create', 'borrowing:approve', 'borrowing:reject',
        'maintenance:view', 'maintenance:create', 'maintenance:edit',
        'tracking:view', 'reports:view', 'reports:export',
        'users:view', 'users:manage', 'settings:view', 'settings:manage',
    ],
    walikota: [
        'dashboard:view', 'assets:view', 'tracking:view', 'reports:view', 'reports:export',
    ],
    kepala_opd: [
        'dashboard:view', 'assets:view', 'borrowing:view', 'borrowing:approve', 'borrowing:reject',
        'maintenance:view', 'tracking:view', 'reports:view', 'reports:export',
    ],
    admin_opd: [
        'dashboard:view', 'assets:view', 'assets:create', 'assets:edit',
        'borrowing:view', 'borrowing:create', 'borrowing:approve',
        'maintenance:view', 'maintenance:create', 'tracking:view', 'reports:view',
    ],
    pemohon: [
        'dashboard:view', 'assets:view', 'borrowing:view', 'borrowing:create',
    ],
    operator: [
        'dashboard:view', 'assets:view', 'borrowing:view', 'tracking:view',
        'maintenance:view',
    ],
    bendahara: [
        'dashboard:view', 'assets:view', 'reports:view', 'reports:export',
        'maintenance:view',
    ],
    mekanik: [
        'dashboard:view', 'assets:view', 'maintenance:view', 'maintenance:create', 'maintenance:edit',
    ],
    auditor: [
        'dashboard:view', 'assets:view', 'borrowing:view', 'maintenance:view',
        'tracking:view', 'reports:view', 'reports:export',
    ],
};

/**
 * Role display names in Indonesian
 */
export const roleDisplayNames: Record<UserRole, string> = {
    super_admin: 'Super Admin',
    walikota: 'Walikota / Sekda',
    kepala_opd: 'Kepala OPD',
    admin_opd: 'Admin OPD',
    pemohon: 'Pemohon',
    operator: 'Operator / Driver',
    bendahara: 'Bendahara OPD',
    mekanik: 'Mekanik',
    auditor: 'Auditor',
};

/**
 * Role descriptions
 */
export const roleDescriptions: Record<UserRole, string> = {
    super_admin: 'Akses penuh untuk mengelola seluruh sistem',
    walikota: 'Dashboard eksekutif dan laporan strategis',
    kepala_opd: 'Manajemen dan persetujuan aset OPD',
    admin_opd: 'Operasional harian pengelolaan aset',
    pemohon: 'Pengajuan peminjaman kendaraan dan alat',
    operator: 'Penggunaan kendaraan dan checklist harian',
    bendahara: 'Pengelolaan keuangan dan anggaran',
    mekanik: 'Pemeliharaan dan perbaikan kendaraan',
    auditor: 'Pengawasan dan audit aset daerah',
};
