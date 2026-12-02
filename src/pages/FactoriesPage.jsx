import { useState } from 'react';
import { Search, Printer, Download, LayoutGrid, List, X, Rows3, Rows2 } from 'lucide-react';
import { exportCSV } from '../utils/csvExport';
import { useFactoryFilter, ALL_STATES, ALL_CATEGORIES } from '../hooks/useFactoryFilter';
import { STATE_BREAKDOWN, STATE_CODE } from '../data/datasetStats';
import CategoryChip from '../components/shared/CategoryChip';
import FactoryTable from '../components/factories/FactoryTable';
import FactoryGrid from '../components/factories/FactoryGrid';

function LedgerSkeleton() {
    return (
        <div className="flex flex-col" aria-busy="true" aria-label="Loading register">
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 border-b border-sheet-rule px-4 py-3">
                    <div className="skeleton h-3.5 w-10" />
                    <div className="skeleton h-3.5 flex-[3]" />
                    <div className="skeleton h-3.5 flex-[1]" />
                    <div className="skeleton h-3.5 flex-[2]" />
                    <div className="skeleton h-3.5 w-24" />
                </div>
            ))}
        </div>
    );
}

export default function FactoriesPage() {
    const {
        search, setSearch,
        selectedStates, setSelectedStates,
        selectedCategories, setSelectedCategories,
        filtered, total, loading, isFiltered, resetFilters,
    } = useFactoryFilter();

    const [isGridView, setIsGridView] = useState(false);
    const [dense, setDense] = useState(false);

    const toggleState = st => setSelectedStates(prev =>
        prev.includes(st) ? prev.filter(s => s !== st) : [...prev, st]);
    const toggleCat = cat => setSelectedCategories(prev =>
        prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);

    const stateCounts = STATE_BREAKDOWN.map(s => ({
        ...s,
        live: filtered.reduce((n, f) => {
            const key = f.state === 'Yanam' ? 'Puducherry (Yanam)' : f.state;
            return key === s.name ? n + 1 : n;
        }, 0),
    }));

    return (
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-8">

            <header className="page-heading">
                <h1 className="font-display font-semibold leading-tight text-ink">
                    Facility Register
                </h1>
                <p className="max-w-[62ch] text-body text-ink-body">
                    {loading
                        ? 'Reading the register…' : <>Every point source recorded in the catchment — <span className="num font-medium text-ink">{total.toLocaleString('en-IN')}</span> entries across 7 states and 53 districts.</>}
                </p>
            </header>

            {/* State index — a survey key, and a filter */}
            <div className="grid grid-cols-2 border-y border-sheet-rule2 sm:grid-cols-4 lg:grid-cols-8">
                {stateCounts.map((s, i) => {
                    const active = selectedStates.includes(s.name);
                    return (
                        <button
                            key={s.code}
                            onClick={() => toggleState(s.name)}
                            aria-pressed={active}
                            title={`${s.name} — ${active ? 'shown' : 'hidden'}`}
                            className={`flex flex-col gap-1 px-4 py-3 text-left transition-colors ${
                                i > 0 ? 'border-l border-sheet-rule' : '' } ${active ? 'bg-transparent hover:bg-accent-tint' : 'bg-sheet-sunk opacity-45 hover:opacity-75'}`}
                        >
                            <span className="figure-label">{s.code}</span>
                            <span className="num text-lead font-medium leading-none text-ink">
                                {loading ? '—' : s.live.toLocaleString('en-IN')}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Controls */}
            <div className="no-print flex flex-col gap-4">
                <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                    <div className="relative w-full max-w-md">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                        <input
                            type="text"
                            placeholder="Search name, district, industry type or address"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full border border-sheet-rule2 bg-sheet-raised py-2.5 pl-10 pr-9 text-body text-ink placeholder-ink-faint transition-colors focus:border-accent"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                aria-label="Clear search"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    <div className="flex w-full items-center justify-end gap-2 md:w-auto">
                        <div className="flex border border-sheet-rule2 bg-sheet-raised">
                            <button
                                onClick={() => setDense(d => !d)}
                                title={dense ? 'Comfortable rows' : 'Compact rows'}
                                aria-label={dense ? 'Comfortable rows' : 'Compact rows'}
                                className="border-r border-sheet-rule2 p-2 text-ink-muted transition-colors hover:text-ink"
                            >
                                {dense ? <Rows3 size={15} /> : <Rows2 size={15} />}
                            </button>
                            <button
                                onClick={() => setIsGridView(false)}
                                title="Register"
                                aria-pressed={!isGridView}
                                className={`p-2 transition-colors ${!isGridView ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink'}`}
                            >
                                <List size={15} />
                            </button>
                            <button
                                onClick={() => setIsGridView(true)}
                                title="Cards"
                                aria-pressed={isGridView}
                                className={`p-2 transition-colors ${isGridView ? 'bg-accent text-white' : 'text-ink-muted hover:text-ink'}`}
                            >
                                <LayoutGrid size={15} />
                            </button>
                        </div>

                        <button
                            onClick={() => window.print()}
                            title="Print"
                            aria-label="Print"
                            className="border border-sheet-rule2 bg-sheet-raised p-2 text-ink-muted transition-colors hover:border-ink hover:text-ink"
                        >
                            <Printer size={15} />
                        </button>
                        <button
                            onClick={() => exportCSV(filtered)}
                            className="flex items-center gap-2 rounded-lg border border-accent bg-accent px-4 py-2 text-tick text-white transition-colors hover:bg-accent-hover hover:border-accent-hover font-medium"
                        >
                            <Download size={13} /> Export CSV
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-sheet-rule pt-4 lg:flex-row lg:items-start lg:gap-12">
                    <fieldset className="flex-1">
                        <legend className="tick mb-2.5">Register class</legend>
                        <div className="flex flex-wrap gap-2">
                            {ALL_CATEGORIES.map(cat => (
                                <CategoryChip
                                    key={cat}
                                    category={cat}
                                    muted={!selectedCategories.includes(cat)}
                                    pressed={selectedCategories.includes(cat)}
                                    onClick={() => toggleCat(cat)}
                                />
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="flex-1">
                        <legend className="tick mb-2.5">State</legend>
                        <div className="flex flex-wrap gap-2">
                            {ALL_STATES.map(st => {
                                const active = selectedStates.includes(st);
                                return (
                                    <button
                                        key={st}
                                        onClick={() => toggleState(st)}
                                        aria-pressed={active}
                                        title={st}
                                        className={`border px-2.5 py-1 text-tick transition-colors ${
                                            active
                                                ? 'border-accent bg-accent text-white' : 'border-sheet-rule2 text-ink-muted hover:border-ink hover:text-ink' }`}
                                    >
                                        {STATE_CODE[st] || st}
                                    </button>
                                );
                            })}
                        </div>
                    </fieldset>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-sheet-rule pt-3">
                    <p className="text-dense text-ink-body">
                        {loading
                            ? 'Reading…' : <>Showing <span className="num font-medium text-ink">{filtered.length.toLocaleString('en-IN')}</span> of <span className="num">{total.toLocaleString('en-IN')}</span> entries</>}
                    </p>
                    {isFiltered && !loading && (
                        <button
                            onClick={resetFilters}
                            className="flex items-center gap-1.5 border border-sheet-rule2 px-2.5 py-1 text-tick text-ink-muted transition-colors hover:border-ink hover:text-ink"
                        >
                            <X size={11} /> Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="neatline min-h-[420px] overflow-hidden">
                {loading
                    ? <LedgerSkeleton />
                    : isGridView
                        ? <FactoryGrid factories={filtered} />
                        : <FactoryTable factories={filtered} dense={dense} />}
            </div>
        </div>
    );
}
