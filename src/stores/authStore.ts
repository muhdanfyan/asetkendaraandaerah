import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, Permission } from '@/types';
import { getUserByCredentials } from '@/mocks/users';

interface AuthStore {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (nip: string, password: string) => Promise<boolean>;
    logout: () => void;
    hasPermission: (permission: Permission) => boolean;
    hasAnyPermission: (permissions: Permission[]) => boolean;
    hasAllPermissions: (permissions: Permission[]) => boolean;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,

            login: async (nip: string, _password: string) => {
                set({ isLoading: true });

                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 800));

                const user = getUserByCredentials(nip, _password);

                if (user) {
                    set({
                        user: { ...user, lastLogin: new Date().toISOString() },
                        isAuthenticated: true,
                        isLoading: false,
                    });
                    return true;
                }

                set({ isLoading: false });
                return false;
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            hasPermission: (permission: Permission) => {
                const { user } = get();
                if (!user) return false;

                // Import rolePermissions directly to avoid circular dependency
                const permissions = {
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
                } as Record<UserRole, Permission[]>;

                return permissions[user.role]?.includes(permission) ?? false;
            },

            hasAnyPermission: (permissions: Permission[]) => {
                const { hasPermission } = get();
                return permissions.some(p => hasPermission(p));
            },

            hasAllPermissions: (permissions: Permission[]) => {
                const { hasPermission } = get();
                return permissions.every(p => hasPermission(p));
            },
        }),
        {
            name: 'simaka-auth',
            partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
        }
    )
);
