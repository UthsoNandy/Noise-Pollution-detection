
export enum NoiseLevel {
    NORMAL = 'Normal',
    LOUD = 'Loud',
    EXCESSIVE = 'Excessive'
}

export enum VehicleType {
    CAR = 'Car',
    TRUCK = 'Truck',
    MOTORCYCLE = 'Motorcycle',
    BUS = 'Bus',
    VAN = 'Van'
}

export interface VehicleSighting {
    id: string;
    timestamp: number;
    vehicleType: VehicleType;
    decibels: number;
    noiseLevel: NoiseLevel;
    location: {
        lat: number;
        lng: number;
    };
}

export interface Alert extends VehicleSighting {
    alertId: string;
}

export interface AppStats {
    averageDb: number;
    maxDb: number;
    totalAlerts: number;
    totalSightings: number;
}
