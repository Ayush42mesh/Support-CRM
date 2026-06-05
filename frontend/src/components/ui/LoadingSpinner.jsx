const LoadingSpinner = ({ message = 'Loading…', fullPage = false }) => {
    const content = (
        <div className="flex flex-col items-center justify-center gap-5">
            <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-2 border-primary-100 dark:border-primary-900" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary dark:border-t-primary-400 animate-spin" />
                <div className="absolute inset-2 rounded-full bg-primary-50 dark:bg-primary-500/10 animate-pulse" />
            </div>
            <p className="text-sm font-medium text-content-secondary dark:text-dark-muted">{message}</p>
        </div>
    );

    if (fullPage) {
        return <div className="min-h-[60vh] flex items-center justify-center animate-fade-in">{content}</div>;
    }

    return <div className="py-20 flex items-center justify-center">{content}</div>;
};

export default LoadingSpinner;
