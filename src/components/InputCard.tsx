import { InspectionInput } from '../logic/inspectionCalculations';

interface InputCardProps {
    values: InspectionInput;
    onChange: (values: InspectionInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const update = (field: keyof InspectionInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    const toggleAddOn = (addOn: keyof InspectionInput['addOns']) => {
        onChange({
            ...values,
            addOns: {
                ...values.addOns,
                [addOn]: !values.addOns[addOn]
            }
        });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="propertyType">Property Type</label>
                <select
                    id="propertyType"
                    value={values.propertyType}
                    onChange={(e) => update('propertyType', e.target.value)}
                >
                    <option value="singleFamily">Single-Family Home</option>
                    <option value="condo">Condo / Townhouse</option>
                    <option value="multiFamily">Multi-Family (2-4 units)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="homeSize">Home Size</label>
                <select
                    id="homeSize"
                    value={values.homeSize}
                    onChange={(e) => update('homeSize', e.target.value)}
                >
                    <option value="small">Under 1,500 sq ft</option>
                    <option value="medium">1,500–3,000 sq ft</option>
                    <option value="large">3,000–5,000 sq ft</option>
                    <option value="xlarge">5,000+ sq ft</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="homeAge">Home Age</label>
                <select
                    id="homeAge"
                    value={values.homeAge}
                    onChange={(e) => update('homeAge', e.target.value)}
                >
                    <option value="new">New Construction</option>
                    <option value="recent">1–20 years old</option>
                    <option value="older">20–50 years old</option>
                    <option value="vintage">50+ years old</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="inspectionLevel">Inspection Level</label>
                <select
                    id="inspectionLevel"
                    value={values.inspectionLevel}
                    onChange={(e) => update('inspectionLevel', e.target.value)}
                >
                    <option value="standard">Standard Inspection</option>
                    <option value="comprehensive">Comprehensive Inspection</option>
                </select>
            </div>

            <div className="form-group">
                <label>Add-On Services</label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={values.addOns.radon}
                            onChange={() => toggleAddOn('radon')}
                        />
                        Radon Testing (+$100–200)
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={values.addOns.termite}
                            onChange={() => toggleAddOn('termite')}
                        />
                        Termite Inspection (+$75–150)
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={values.addOns.mold}
                            onChange={() => toggleAddOn('mold')}
                        />
                        Mold Inspection (+$150–350)
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={values.addOns.sewer}
                            onChange={() => toggleAddOn('sewer')}
                        />
                        Sewer Scope (+$175–350)
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="region">Your Region (Cost of Living)</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => update('region', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>
        </div>
    );
}
