/**
 * OPD (Organisasi Perangkat Daerah) types
 */
export interface OPD {
    id: string;
    code: string;
    name: string;
    shortName: string;
    address: string;
    phone: string;
    email: string;
    headName: string;
    headNip: string;
}

/**
 * Asset category types
 */
export type AssetCategory = 'kendaraan' | 'alat_berat';

/**
 * Vehicle types
 */
export type VehicleType =
    | 'sedan'
    | 'suv'
    | 'mpv'
    | 'pickup'
    | 'bus'
    | 'minibus'
    | 'truck'
    | 'motorcycle';

/**
 * Equipment types
 */
export type EquipmentType =
    | 'excavator'
    | 'bulldozer'
    | 'wheel_loader'
    | 'road_roller'
    | 'grader'
    | 'crane'
    | 'forklift'
    | 'generator';

/**
 * Asset condition
 */
export type AssetCondition = 'baik' | 'rusak_ringan' | 'rusak_berat' | 'tidak_layak';

/**
 * Asset status
 */
export type AssetStatus = 'tersedia' | 'dipinjam' | 'dalam_perawatan' | 'tidak_aktif';

/**
 * Fuel type
 */
export type FuelType = 'bensin' | 'solar' | 'listrik';

/**
 * Base asset interface
 */
export interface Asset {
    id: string;
    registrationNumber: string; // Nomor registrasi
    plateNumber?: string; // Nomor polisi (for vehicles)
    name: string;
    brand: string;
    model: string;
    year: number;
    category: AssetCategory;
    vehicleType?: VehicleType;
    equipmentType?: EquipmentType;
    condition: AssetCondition;
    status: AssetStatus;
    fuelType?: FuelType;
    opdId: string;
    opdName: string;
    purchaseDate: string;
    purchasePrice: number;
    currentValue: number;
    lastServiceDate?: string;
    nextServiceDate?: string;
    totalKilometers?: number;
    totalHours?: number;
    imageUrl?: string;
    documents: AssetDocument[];
    location?: GeoLocation;
    qrCode?: string; // Standard SOP-01 QR Code
    createdAt: string;
    updatedAt: string;
}

/**
 * Asset document
 */
export interface AssetDocument {
    id: string;
    type: 'stnk' | 'bpkb' | 'kir' | 'insurance' | 'other';
    name: string;
    url: string;
    expiryDate?: string;
}

/**
 * Geo location for tracking
 */
export interface GeoLocation {
    lat: number;
    lng: number;
    timestamp: string;
    speed?: number;
    heading?: number;
}

/**
 * Asset statistics
 */
export interface AssetStats {
    total: number;
    tersedia: number;
    dipinjam: number;
    dalamPerawatan: number;
    tidakAktif: number;
    kondisiBaik: number;
    rusakRingan: number;
    rusakBerat: number;
}
