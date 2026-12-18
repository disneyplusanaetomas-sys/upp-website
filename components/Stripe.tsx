export default function Stripe({ className }: { className: string }) {
    return (
        <div className={`flex ${className}`} aria-hidden="true">
            <span className="flex-1 bg-crimson" />
            <span className="flex-1 bg-gold" />
            <span className="flex-1 bg-navy" />
        </div>
    );
}
