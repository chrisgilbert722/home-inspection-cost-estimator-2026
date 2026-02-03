export default function Header() {
    return (
        <header style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Home Inspection Cost Estimator 2026
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
                Calculate home inspection costs based on property type, size, age, and additional testing services.
            </p>
        </header>
    );
}
