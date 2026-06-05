import { Headphones } from 'lucide-react';

const Logo = ({ size = 'md', showText = true, className = '' }) => {
    const sizes = {
        sm: { icon: 18, box: 'p-1.5', text: 'text-base' },
        md: { icon: 22, box: 'p-2', text: 'text-lg' },
        lg: { icon: 28, box: 'p-2.5', text: 'text-xl' },
    };
    const s = sizes[size] || sizes.md;

    return (
        <div className={`flex items-center gap-2.5 ${className}`}>
            <div
                className={`${s.box} rounded-xl bg-gradient-to-br from-primary-600 via-primary to-violet-500 text-white shadow-glow dark:shadow-dark-glow`}
            >
                <Headphones size={s.icon} strokeWidth={2.5} />
            </div>
            {showText && (
                <div>
                    <span className={`${s.text} font-bold text-content-primary dark:text-dark-text tracking-tight block leading-none`}>
                        DeskFlow
                    </span>
                    <span className="text-[10px] font-medium text-content-secondary dark:text-dark-muted uppercase tracking-widest">
                        Support CRM
                    </span>
                </div>
            )}
        </div>
    );
};

export default Logo;
