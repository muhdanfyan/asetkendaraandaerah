import type { Asset, VehicleType, AssetCondition, AssetStatus, FuelType } from '@/types';
import { mockOPDs } from './opd';

const vehicleTypes: VehicleType[] = ['sedan', 'suv', 'mpv', 'pickup', 'bus', 'minibus', 'truck', 'motorcycle'];
// Condition and status values used inline for weighted randomization
const fuelTypes: FuelType[] = ['bensin', 'solar', 'listrik'];

const vehicleBrands = [
    { brand: 'Toyota', models: ['Avanza', 'Innova', 'Fortuner', 'Hilux', 'Hiace', 'Kijang'] },
    { brand: 'Honda', models: ['Brio', 'Mobilio', 'CR-V', 'HR-V'] },
    { brand: 'Mitsubishi', models: ['Xpander', 'Pajero Sport', 'Triton', 'L300'] },
    { brand: 'Suzuki', models: ['Ertiga', 'APV', 'Carry'] },
    { brand: 'Daihatsu', models: ['Xenia', 'Terios', 'Gran Max'] },
    { brand: 'Isuzu', models: ['Elf', 'Panther', 'D-Max'] },
    { brand: 'Hino', models: ['Dutro', 'Ranger'] },
    { brand: 'Nissan', models: ['Navara', 'X-Trail', 'Serena'] },
];

const motorcycleBrands = [
    { brand: 'Honda', models: ['Beat', 'Vario', 'Scoopy', 'CB150R'] },
    { brand: 'Yamaha', models: ['Mio', 'NMAX', 'Aerox', 'Vixion'] },
];

// Helper to generate random data
const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomYear = (): number => 2015 + Math.floor(Math.random() * 10);
const randomKm = (): number => Math.floor(Math.random() * 150000) + 10000;
const randomPrice = (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min) + min) * 1000000;

// Generate plate number
const generatePlate = (index: number): string => {
    const letters = 'ABCDEFGH';
    return `DT ${1000 + index} ${letters[index % 8]}${letters[(index + 1) % 8]}`;
};

// Generate registration number
const generateRegNumber = (opdCode: string, year: number, index: number): string => {
    return `${opdCode}/KDN/${year}/${String(index).padStart(4, '0')}`;
};

/**
 * Generate 100+ mock vehicles
 */
const generateVehicles = (): Asset[] => {
    const vehicles: Asset[] = [];
    let globalIndex = 0;

    // Distribute vehicles across OPDs
    mockOPDs.forEach((opd, opdIndex) => {
        // Each OPD gets 6-10 vehicles
        const vehicleCount = 6 + (opdIndex % 5);

        for (let i = 0; i < vehicleCount; i++) {
            globalIndex++;
            const isMotorcycle = i % 5 === 4; // Every 5th vehicle is a motorcycle
            const brandData = isMotorcycle
                ? randomItem(motorcycleBrands)
                : randomItem(vehicleBrands);

            const year = randomYear();
            const vehicleType: VehicleType = isMotorcycle ? 'motorcycle' : randomItem(vehicleTypes.filter(t => t !== 'motorcycle'));

            // Weighted random for condition (more vehicles in good condition)
            const conditionRand = Math.random();
            let condition: AssetCondition;
            if (conditionRand < 0.6) condition = 'baik';
            else if (conditionRand < 0.85) condition = 'rusak_ringan';
            else if (conditionRand < 0.95) condition = 'rusak_berat';
            else condition = 'tidak_layak';

            // Weighted random for status
            const statusRand = Math.random();
            let status: AssetStatus;
            if (condition === 'tidak_layak') {
                status = 'tidak_aktif';
            } else if (condition === 'rusak_berat') {
                status = statusRand < 0.7 ? 'dalam_perawatan' : 'tidak_aktif';
            } else if (statusRand < 0.5) {
                status = 'tersedia';
            } else if (statusRand < 0.8) {
                status = 'dipinjam';
            } else {
                status = 'dalam_perawatan';
            }

            const purchasePrice = isMotorcycle
                ? randomPrice(15, 35)
                : randomPrice(150, 800);

            const depreciationYears = new Date().getFullYear() - year;
            const currentValue = Math.max(
                purchasePrice * 0.1,
                purchasePrice * (1 - depreciationYears * 0.1)
            );

            const vehicle: Asset = {
                id: `vehicle-${String(globalIndex).padStart(3, '0')}`,
                registrationNumber: generateRegNumber(opd.code, year, globalIndex),
                plateNumber: generatePlate(globalIndex),
                name: `${brandData.brand} ${randomItem(brandData.models)}`,
                brand: brandData.brand,
                model: randomItem(brandData.models),
                year,
                category: 'kendaraan',
                vehicleType,
                condition,
                status,
                fuelType: isMotorcycle ? 'bensin' : randomItem(fuelTypes.filter(f => f !== 'listrik')),
                opdId: opd.id,
                opdName: opd.shortName,
                purchaseDate: `${year}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-15`,
                purchasePrice,
                currentValue: Math.round(currentValue),
                lastServiceDate: `2024-${String(Math.floor(Math.random() * 11) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
                nextServiceDate: `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
                totalKilometers: isMotorcycle ? randomKm() / 2 : randomKm(),
                documents: [
                    {
                        id: `doc-${globalIndex}-1`,
                        type: 'stnk',
                        name: 'STNK',
                        url: '#',
                        expiryDate: `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-01`,
                    },
                    {
                        id: `doc-${globalIndex}-2`,
                        type: 'bpkb',
                        name: 'BPKB',
                        url: '#',
                    },
                ],
                location: {
                    lat: -5.4667 + (Math.random() - 0.5) * 0.1,
                    lng: 122.6167 + (Math.random() - 0.5) * 0.1,
                    timestamp: new Date().toISOString(),
                    speed: status === 'dipinjam' ? Math.random() * 60 : 0,
                },
                qrCode: `QR-VEH-${String(globalIndex).padStart(4, '0')}`,
                createdAt: `${year}-01-01T00:00:00.000Z`,
                updatedAt: new Date().toISOString(),
            };

            vehicles.push(vehicle);
        }
    });

    return vehicles;
};

export const mockVehicles: Asset[] = generateVehicles();

/**
 * Get vehicle by ID
 */
export const getVehicleById = (id: string): Asset | undefined => {
    return mockVehicles.find(v => v.id === id);
};

/**
 * Get vehicles by OPD
 */
export const getVehiclesByOPD = (opdId: string): Asset[] => {
    return mockVehicles.filter(v => v.opdId === opdId);
};

/**
 * Get vehicles by status
 */
export const getVehiclesByStatus = (status: AssetStatus): Asset[] => {
    return mockVehicles.filter(v => v.status === status);
};

/**
 * Get vehicle statistics
 */
export const getVehicleStats = () => {
    return {
        total: mockVehicles.length,
        tersedia: mockVehicles.filter(v => v.status === 'tersedia').length,
        dipinjam: mockVehicles.filter(v => v.status === 'dipinjam').length,
        dalamPerawatan: mockVehicles.filter(v => v.status === 'dalam_perawatan').length,
        tidakAktif: mockVehicles.filter(v => v.status === 'tidak_aktif').length,
        kondisiBaik: mockVehicles.filter(v => v.condition === 'baik').length,
        rusakRingan: mockVehicles.filter(v => v.condition === 'rusak_ringan').length,
        rusakBerat: mockVehicles.filter(v => v.condition === 'rusak_berat').length,
    };
};

console.log(`Generated ${mockVehicles.length} vehicles across ${mockOPDs.length} OPDs`);
