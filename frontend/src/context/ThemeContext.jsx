import { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext();

const applyDarkTheme = () => {
    const root = document.documentElement;
    root.classList.remove('light');
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
};

export const ThemeProvider = ({ children }) => {
    useEffect(() => {
        applyDarkTheme();
        localStorage.setItem('deskflow-theme', 'dark');
    }, []);

    return (
        <ThemeContext.Provider
            value={{
                theme: 'dark',
                resolvedTheme: 'dark',
                setTheme: () => {},
                toggleTheme: () => {},
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
