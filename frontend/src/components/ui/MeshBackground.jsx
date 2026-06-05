const MeshBackground = ({ className = '' }) => (
    <div className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${className}`} aria-hidden>
        <div className="absolute inset-0 bg-mesh-light dark:bg-mesh-dark opacity-100 dark:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark bg-grid opacity-[0.35] dark:opacity-[0.2]" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-400/20 dark:bg-primary-500/25 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-violet-400/10 dark:bg-violet-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-400/10 dark:bg-blue-500/15 rounded-full blur-3xl" />
    </div>
);

export default MeshBackground;
