import { useState, useMemo, useEffect } from 'react';
import { loadIndustries, peekIndustries } from '../data/industryStore';

export const ALL_STATES = [
    'Telangana', 'Maharashtra', 'Andhra Pradesh', 'Odisha',
    'Madhya Pradesh', 'Karnataka', 'Puducherry (Yanam)', 'Chhattisgarh',
];

export const ALL_CATEGORIES = ['Red', 'Orange', 'Green', 'White', 'Blue'];

export function useFactoryFilter() {
    // If the dataset already resolved on another route, start with it —
    // navigating between map, registry and report is then instant.
    const cached = peekIndustries();
    const [factories, setFactories] = useState(cached || []);
    const [loading, setLoading] = useState(!cached);
    const [error, setError] = useState(null);

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [selectedStates, setSelectedStates] = useState(ALL_STATES);
    const [selectedCategories, setSelectedCategories] = useState(ALL_CATEGORIES);

    // Debounce so a keystroke doesn't re-filter 82k records
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search), 250);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        if (cached) return;
        let cancelled = false;

        loadIndustries()
            .then(records => { if (!cancelled) setFactories(records); })
            .catch(err => {
                console.error(err);
                if (!cancelled) setError(err.message);
            })
            .finally(() => { if (!cancelled) setLoading(false); });

        return () => { cancelled = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const filtered = useMemo(() => {
        const needle = debouncedSearch.trim().toLowerCase();

        return factories.filter(f => {
            let stateKey = f.state;
            if (stateKey === 'Yanam') stateKey = 'Puducherry (Yanam)';
            if (!selectedStates.includes(stateKey)) return false;

            if (!selectedCategories.includes(f.category || 'Unclassified')) return false;

            if (needle) {
                const haystack = [f.name, f.district, f.address, f.industry_type, f.category]
                    .filter(Boolean).join(' ').toLowerCase();
                if (!haystack.includes(needle)) return false;
            }
            return true;
        });
    }, [debouncedSearch, selectedStates, selectedCategories, factories]);

    const isFiltered =
        search.length > 0 ||
        selectedStates.length !== ALL_STATES.length ||
        selectedCategories.length !== ALL_CATEGORIES.length;

    const resetFilters = () => {
        setSearch('');
        setSelectedStates(ALL_STATES);
        setSelectedCategories(ALL_CATEGORIES);
    };

    return {
        search, setSearch,
        selectedStates, setSelectedStates,
        selectedCategories, setSelectedCategories,
        filtered,
        total: factories.length,
        allFactories: factories,
        isFiltered, resetFilters,
        loading, error,
    };
}
