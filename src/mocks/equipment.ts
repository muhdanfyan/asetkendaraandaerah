import type { Asset, EquipmentType, AssetCondition, AssetStatus } from '@/types';
import { mockOPDs } from './opd';

const equipmentTypes: EquipmentType[] = ['excavator', 'bulldozer', 'wheel_loader', 'road_roller', 'grader', 'crane', 'forklift', 'generator'];
// Condition values used inline

const equipmentBrands = [
    { brand: 'Komatsu', models: ['PC200', 'D65PX', 'WA320', 'GD555'] },
    { brand: 'Caterpillar', models: ['320D', 'D6K', '950GC', '12M3'] },
    { brand: 'Hitachi', models: ['ZX200', 'ZW180'] },
    { brand: 'Kobelco', models: ['SK200', 'SK135SR'] },
    { brand: 'Sakai', models: ['SV512', 'SW652'] },
    { brand: 'Tadano', models: ['GT-550E', 'TR-250M'] },
    { brand: 'Toyota', models: ['8FG25', '8FD30'] },
    { brand: 'Cummins', models: ['C150D5', 'C200D6'] },
];

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomYear = (): number => 2010 + Math.floor(Math.random() * 14);
const randomHours = (): number => Math.floor(Math.random() * 8000) + 500;
const randomPrice = (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min) + min) * 1000000;

const generateRegNumber = (opdCode: string, year: number, index: number): string => {
    return `${opdCode}/ALB/${year}/${String(index).padStart(4, '0')}`;
};

/**
 * Generate mock heavy equipment
 */
const generateEquipment = (): Asset[] => {
    const equipment: Asset[] = [];
    let globalIndex = 0;

    // Only certain OPDs have heavy equipment
    const opdWithEquipment = mockOPDs.filter(opd =>
        ['DPUPR', 'DLHK', 'DISHUB'].includes(opd.code)
    );

    opdWithEquipment.forEach((opd) => {
        // Each OPD gets 5-8 equipment
        const count = 5 + Math.floor(Math.random() * 4);

        for (let i = 0; i < count; i++) {
            globalIndex++;
            const equipType = randomItem(equipmentTypes);
            const brandData = randomItem(equipmentBrands);
            const year = randomYear();

            const conditionRand = Math.random();
            let condition: AssetCondition;
            if (conditionRand < 0.5) condition = 'baik';
            else if (conditionRand < 0.75) condition = 'rusak_ringan';
            else if (conditionRand < 0.9) condition = 'rusak_berat';
            else condition = 'tidak_layak';

            let status: AssetStatus;
            if (condition === 'tidak_layak') {
                status = 'tidak_aktif';
            } else if (condition === 'rusak_berat') {
                status = 'dalam_perawatan';
            } else if (Math.random() < 0.6) {
                status = 'tersedia';
            } else {
                status = Math.random() < 0.7 ? 'dipinjam' : 'dalam_perawatan';
            }

            const purchasePrice = randomPrice(500, 3000);
            const depreciationYears = new Date().getFullYear() - year;
            const currentValue = Math.max(
                purchasePrice * 0.15,
                purchasePrice * (1 - depreciationYears * 0.08)
            );

            const equip: Asset = {
                id: `equipment-${String(globalIndex).padStart(3, '0')}`,
                registrationNumber: generateRegNumber(opd.code, year, globalIndex),
                name: `${brandData.brand} ${randomItem(brandData.models)}`,
                brand: brandData.brand,
                model: randomItem(brandData.models),
                year,
                category: 'alat_berat',
                equipmentType: equipType,
                condition,
                status,
                fuelType: 'solar',
                opdId: opd.id,
                opdName: opd.shortName,
                purchaseDate: `${year}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-15`,
                purchasePrice,
                currentValue: Math.round(currentValue),
                lastServiceDate: `2024-${String(Math.floor(Math.random() * 11) + 1).padStart(2, '0')}-01`,
                nextServiceDate: `2025-${String(Math.floor(Math.random() * 6) + 1).padStart(2, '0')}-01`,
                totalHours: randomHours(),
                documents: [],
                location: {
                    lat: -5.4667 + (Math.random() - 0.5) * 0.15,
                    lng: 122.6167 + (Math.random() - 0.5) * 0.15,
                    timestamp: new Date().toISOString(),
                },
                createdAt: `${year}-01-01T00:00:00.000Z`,
                updatedAt: new Date().toISOString(),
            };

            equipment.push(equip);
        }
    });

    return equipment;
};

export const mockEquipment: Asset[] = generateEquipment();

/**
 * Get equipment by ID
 */
export const getEquipmentById = (id: string): Asset | undefined => {
    return mockEquipment.find(e => e.id === id);
};

/**
 * Get equipment by OPD
 */
export const getEquipmentByOPD = (opdId: string): Asset[] => {
    return mockEquipment.filter(e => e.opdId === opdId);
};

console.log(`Generated ${mockEquipment.length} equipment items`);
