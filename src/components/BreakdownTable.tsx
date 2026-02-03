import { InspectionResult } from '../logic/inspectionCalculations';

interface BreakdownTableProps {
    result: InspectionResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Base Inspection Cost</td>
                        <td>{formatCurrency(result.baseLow)}</td>
                        <td>{formatCurrency(result.baseHigh)}</td>
                    </tr>
                    {(result.sizeSurchargeLow > 0 || result.sizeSurchargeHigh > 0) && (
                        <tr>
                            <td>Size Surcharge</td>
                            <td>{formatCurrency(result.sizeSurchargeLow)}</td>
                            <td>{formatCurrency(result.sizeSurchargeHigh)}</td>
                        </tr>
                    )}
                    {(result.ageSurchargeLow > 0 || result.ageSurchargeHigh > 0) && (
                        <tr>
                            <td>Older-Home Complexity</td>
                            <td>{formatCurrency(result.ageSurchargeLow)}</td>
                            <td>{formatCurrency(result.ageSurchargeHigh)}</td>
                        </tr>
                    )}
                    {(result.addOnsLow > 0 || result.addOnsHigh > 0) && (
                        <tr>
                            <td>Add-On Testing</td>
                            <td>{formatCurrency(result.addOnsLow)}</td>
                            <td>{formatCurrency(result.addOnsHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
