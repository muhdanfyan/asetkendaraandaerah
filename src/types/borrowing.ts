/**
 * Borrowing request status - Berjenjang Approval Flow
 */
export type BorrowingStatus =
    | 'draft'
    | 'pending'
    | 'approved_kepala_uptd' // SOP-01 Step 3
    | 'approved_kadis' // SOP-01 Step 3 (High value)
    | 'billing_issued' // SOP-01 Step 5
    | 'paid' // SOP-04: LUNAS
    | 'in_use' // SOP-02
    | 'returned'
    | 'rejected'
    | 'cancelled';

/**
 * Borrowing purpose
 */
export type BorrowingPurpose =
    | 'dinas_dalam_kota'
    | 'dinas_luar_kota'
    | 'kegiatan_khusus'
    | 'inspeksi'
    | 'proyek'
    | 'sewa_alat_berat';

/**
 * Payment status
 */
export type PaymentStatus = 'pending' | 'partially_paid' | 'paid' | 'overdue';

/**
 * Borrowing request
 */
export interface BorrowingRequest {
    id: string;
    requestNumber: string;
    billingCode?: string; // e-Billing SIPD Integration
    paymentStatus: PaymentStatus;
    assetId: string;
    assetName: string;
    assetPlateNumber?: string;
    requesterId: string;
    requesterName: string;
    requesterOpdId: string;
    requesterOpdName: string;
    purpose: BorrowingPurpose;
    purposeDescription: string;
    destination: string;
    destinationCoordinates?: { lat: number; lng: number }; // For GPS validation
    startDate: string;
    endDate: string;
    passengers?: number;
    driverId?: string;
    driverName?: string;
    status: BorrowingStatus;
    approvals: BorrowingApproval[];
    checklistBefore?: VehicleChecklist;
    checklistAfter?: VehicleChecklist;
    odometerBefore?: number;
    odometerAfter?: number;
    fuelBefore?: number;
    fuelAfter?: number;
    fuelProofUrl?: string; // Bukti penyerahan BBM
    rabUrl?: string; // RAB Dokumen
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

/**
 * Approval record
 */
export interface BorrowingApproval {
    id: string;
    approverId: string;
    approverName: string;
    approverRole: string;
    status: 'approved' | 'rejected';
    notes?: string;
    timestamp: string;
}

/**
 * Vehicle checklist
 */
export interface VehicleChecklist {
    exterior: ChecklistItem[];
    interior: ChecklistItem[];
    mechanical: ChecklistItem[];
    documents: ChecklistItem[];
    photos?: string[];
    gpsVerified?: boolean; // SOP-02 Location Verification
    notes?: string;
    completedBy: string;
    completedAt: string;
}

/**
 * Checklist item
 */
export interface ChecklistItem {
    name: string;
    status: 'ok' | 'not_ok' | 'na';
    notes?: string;
}

/**
 * Borrowing purpose display names
 */
export const purposeDisplayNames: Record<BorrowingPurpose, string> = {
    dinas_dalam_kota: 'Dinas Dalam Kota',
    dinas_luar_kota: 'Dinas Luar Kota',
    kegiatan_khusus: 'Kegiatan Khusus',
    inspeksi: 'Inspeksi / Monitoring',
    proyek: 'Proyek / Konstruksi',
    sewa_alat_berat: 'Sewa Alat Berat / Workshop',
};

/**
 * Borrowing status display names
 */
export const statusDisplayNames: Record<BorrowingStatus, string> = {
    draft: 'Draft',
    pending: 'Menunggu Verifikasi Operator',
    approved_kepala_uptd: 'Disetujui Ka. UPTD',
    approved_kadis: 'Disetujui Kadis PUPR',
    billing_issued: 'Menunggu Pembayaran (e-Billing)',
    paid: 'Sudah Dibayar (Lunas)',
    in_use: 'Sedang Digunakan',
    returned: 'Selesai / Dikembalikan',
    rejected: 'Ditolak',
    cancelled: 'Dibatalkan',
};

/**
 * Status colors for UI
 */
export const statusColors: Record<BorrowingStatus, string> = {
    draft: 'default',
    pending: 'processing',
    approved_kepala_uptd: 'cyan',
    approved_kadis: 'blue',
    billing_issued: 'warning',
    paid: 'success',
    in_use: 'green',
    returned: 'purple',
    rejected: 'red',
    cancelled: 'default',
};
