import { create } from 'zustand';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    timestamp: Date;
    read: boolean;
    link?: string;
}

interface NotificationStore {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
    clearAll: () => void;
}

// Generate initial mock notifications
const mockNotifications: Notification[] = [
    {
        id: 'notif-1',
        title: 'Peminjaman Baru',
        message: 'Ada permintaan peminjaman kendaraan yang menunggu persetujuan Anda',
        type: 'info',
        timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
        read: false,
        link: '/peminjaman',
    },
    {
        id: 'notif-2',
        title: 'Service Terjadwal',
        message: 'Toyota Avanza DT 1001 AB dijadwalkan service besok',
        type: 'warning',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        read: false,
        link: '/maintenance',
    },
    {
        id: 'notif-3',
        title: 'Peminjaman Disetujui',
        message: 'Permintaan peminjaman Anda telah disetujui oleh Kepala OPD',
        type: 'success',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        read: true,
        link: '/peminjaman',
    },
    {
        id: 'notif-4',
        title: 'Dokumen Expired',
        message: 'STNK kendaraan DT 1015 BC akan expired dalam 7 hari',
        type: 'error',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
        read: false,
        link: '/assets',
    },
];

export const useNotificationStore = create<NotificationStore>((set) => ({
    notifications: mockNotifications,
    unreadCount: mockNotifications.filter(n => !n.read).length,

    addNotification: (notification) => {
        const newNotification: Notification = {
            ...notification,
            id: `notif-${Date.now()}`,
            timestamp: new Date(),
            read: false,
        };

        set((state) => ({
            notifications: [newNotification, ...state.notifications],
            unreadCount: state.unreadCount + 1,
        }));
    },

    markAsRead: (id) => {
        set((state) => {
            const notifications = state.notifications.map(n =>
                n.id === id ? { ...n, read: true } : n
            );
            return {
                notifications,
                unreadCount: notifications.filter(n => !n.read).length,
            };
        });
    },

    markAllAsRead: () => {
        set((state) => ({
            notifications: state.notifications.map(n => ({ ...n, read: true })),
            unreadCount: 0,
        }));
    },

    removeNotification: (id) => {
        set((state) => {
            const notification = state.notifications.find(n => n.id === id);
            return {
                notifications: state.notifications.filter(n => n.id !== id),
                unreadCount: notification && !notification.read
                    ? state.unreadCount - 1
                    : state.unreadCount,
            };
        });
    },

    clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
    },
}));

// Simulate real-time notifications
let notificationInterval: ReturnType<typeof setInterval> | null = null;

export const startNotificationSimulation = () => {
    if (notificationInterval) return;

    const randomNotifications = [
        { title: 'Update Lokasi', message: 'Kendaraan DT 1020 CD sedang bergerak ke Kecamatan Wolio', type: 'info' as const },
        { title: 'Kendaraan Kembali', message: 'Toyota Innova DT 1005 EF telah dikembalikan', type: 'success' as const },
        { title: 'Alert BBM', message: 'Konsumsi BBM Mitsubishi Pajero melebihi rata-rata', type: 'warning' as const },
    ];

    notificationInterval = setInterval(() => {
        const rand = Math.random();
        if (rand > 0.7) {
            const notif = randomNotifications[Math.floor(Math.random() * randomNotifications.length)];
            useNotificationStore.getState().addNotification(notif);
        }
    }, 30000); // Every 30 seconds
};

export const stopNotificationSimulation = () => {
    if (notificationInterval) {
        clearInterval(notificationInterval);
        notificationInterval = null;
    }
};
