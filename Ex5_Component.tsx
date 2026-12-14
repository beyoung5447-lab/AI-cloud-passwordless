import React, { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme은 ThemeContext.Provider 내부에서 사용해야 합니다.');
    }
    return context;
};

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    
    return (
        <header
            style={{
                backgroundColor: theme === 'dark' ? '#1f2937' : 'skyblue',
                color: theme === 'dark' ? '#ffffff' : '#111827',
                padding: '16px',
            }}
        >
            <h1>테마 예제</h1>
            <button type="button" onClick={toggleTheme}>
                현재 테마: {theme} (전환)
            </button>
        </header>
    );
};

const Content: React.FC = () => {
    const { theme } = useTheme();

    return (
        <main
            style={{
                backgroundColor: theme === 'dark' ? '#111827' : '#ffffff',
                color: theme === 'dark' ? '#f9fafb' : '#111827',
                padding: '24px',
                minHeight: '120px',
            }}
        >
            <p>현재 적용된 테마는 <strong>{theme}</strong> 모드입니다.</p>
            <p>상품1: 노트북</p>
            <p>상품2: 티비</p>
            <p>상품3: 노트북</p>

        </main>
    );
};

const Footer: React.FC = () => {
    const { theme } = useTheme();

    return (
        <footer
            style={{
                backgroundColor: theme === 'dark' ? '#030712' : '#e5e7eb',
                color: theme === 'dark' ? '#9ca3af' : '#374151',
                padding: '12px 16px',
            }}
        >
            Footer 영역 ({theme})
        desingned by california</footer>
    );
};

const Ex5_ThemeContext: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('light');

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <Header />
            <Content />
            <Footer />
        </ThemeContext.Provider>
    );
};

export default Ex5_ThemeContext;