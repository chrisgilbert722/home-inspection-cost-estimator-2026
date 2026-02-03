export interface InspectionInput {
    propertyType: 'singleFamily' | 'condo' | 'multiFamily';
    homeSize: 'small' | 'medium' | 'large' | 'xlarge';
    homeAge: 'new' | 'recent' | 'older' | 'vintage';
    inspectionLevel: 'standard' | 'comprehensive';
    addOns: {
        radon: boolean;
        termite: boolean;
        mold: boolean;
        sewer: boolean;
    };
    region: 'low' | 'average' | 'high';
}

export interface InspectionResult {
    baseLow: number;
    baseHigh: number;
    sizeSurchargeLow: number;
    sizeSurchargeHigh: number;
    ageSurchargeLow: number;
    ageSurchargeHigh: number;
    addOnsLow: number;
    addOnsHigh: number;
    totalLow: number;
    totalHigh: number;
}

export const defaultValues: InspectionInput = {
    propertyType: 'singleFamily',
    homeSize: 'medium',
    homeAge: 'recent',
    inspectionLevel: 'standard',
    addOns: {
        radon: false,
        termite: false,
        mold: false,
        sewer: false
    },
    region: 'average'
};

export function calculateInspectionCost(input: InspectionInput): InspectionResult {
    // Base inspection cost by property type
    const baseCosts: Record<string, { low: number; high: number }> = {
        singleFamily: { low: 300, high: 500 },
        condo: { low: 250, high: 400 },
        multiFamily: { low: 400, high: 700 }
    };

    // Size surcharge
    const sizeSurcharges: Record<string, { low: number; high: number }> = {
        small: { low: 0, high: 0 },
        medium: { low: 75, high: 150 },
        large: { low: 150, high: 300 },
        xlarge: { low: 300, high: 600 }
    };

    // Age surcharge
    const ageSurcharges: Record<string, { low: number; high: number }> = {
        new: { low: 0, high: 0 },
        recent: { low: 50, high: 100 },
        older: { low: 100, high: 200 },
        vintage: { low: 200, high: 400 }
    };

    // Add-on costs
    const addOnCosts = {
        radon: { low: 100, high: 200 },
        termite: { low: 75, high: 150 },
        mold: { low: 150, high: 350 },
        sewer: { low: 175, high: 350 }
    };

    // Region multiplier
    const regionMultiplier: Record<string, number> = {
        low: 0.9,
        average: 1.0,
        high: 1.25
    };

    // Comprehensive inspection adds 25-40% to base
    const comprehensiveMultiplier = input.inspectionLevel === 'comprehensive'
        ? { low: 1.25, high: 1.4 }
        : { low: 1, high: 1 };

    // Calculate base cost
    const base = baseCosts[input.propertyType];
    let baseLow = Math.round(base.low * comprehensiveMultiplier.low);
    let baseHigh = Math.round(base.high * comprehensiveMultiplier.high);

    // Get surcharges
    const sizeSurcharge = sizeSurcharges[input.homeSize];
    const ageSurcharge = ageSurcharges[input.homeAge];

    // Calculate add-ons
    let addOnsLow = 0;
    let addOnsHigh = 0;
    if (input.addOns.radon) {
        addOnsLow += addOnCosts.radon.low;
        addOnsHigh += addOnCosts.radon.high;
    }
    if (input.addOns.termite) {
        addOnsLow += addOnCosts.termite.low;
        addOnsHigh += addOnCosts.termite.high;
    }
    if (input.addOns.mold) {
        addOnsLow += addOnCosts.mold.low;
        addOnsHigh += addOnCosts.mold.high;
    }
    if (input.addOns.sewer) {
        addOnsLow += addOnCosts.sewer.low;
        addOnsHigh += addOnCosts.sewer.high;
    }

    // Apply region multiplier
    const regionMult = regionMultiplier[input.region];
    baseLow = Math.round(baseLow * regionMult);
    baseHigh = Math.round(baseHigh * regionMult);
    const sizeSurchargeLow = Math.round(sizeSurcharge.low * regionMult);
    const sizeSurchargeHigh = Math.round(sizeSurcharge.high * regionMult);
    const ageSurchargeLow = Math.round(ageSurcharge.low * regionMult);
    const ageSurchargeHigh = Math.round(ageSurcharge.high * regionMult);
    addOnsLow = Math.round(addOnsLow * regionMult);
    addOnsHigh = Math.round(addOnsHigh * regionMult);

    // Calculate totals
    const totalLow = baseLow + sizeSurchargeLow + ageSurchargeLow + addOnsLow;
    const totalHigh = baseHigh + sizeSurchargeHigh + ageSurchargeHigh + addOnsHigh;

    return {
        baseLow,
        baseHigh,
        sizeSurchargeLow,
        sizeSurchargeHigh,
        ageSurchargeLow,
        ageSurchargeHigh,
        addOnsLow,
        addOnsHigh,
        totalLow,
        totalHigh
    };
}
