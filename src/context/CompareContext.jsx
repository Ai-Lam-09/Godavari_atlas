import { createContext, useContext, useState, useCallback } from 'react';

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
    const [compareList, setCompareList] = useState([]);

    const toggleCompare = useCallback((factory) => {
        setCompareList(prev => {
            const exists = prev.find(f => f.id === factory.id);
            if (exists) return prev.filter(f => f.id !== factory.id);
            if (prev.length >= 3) return prev; // max 3
            return [...prev, factory];
        });
    }, []);

    const isCompared = useCallback((id) => compareList.some(f => f.id === id), [compareList]);
    const clearCompare = useCallback(() => setCompareList([]), []);

    return (
        <CompareContext.Provider value={{ compareList, toggleCompare, isCompared, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
}

export function useCompare() {
    const ctx = useContext(CompareContext);
    if (!ctx) throw new Error('useCompare must be used inside CompareProvider');
    return ctx;
}
