import { Link } from 'react-router-dom';
import { X, GitCompare, ArrowRight } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { CATEGORY, CATEGORY_UNKNOWN } from '../../theme/palette';
import { motion, AnimatePresence } from 'framer-motion';

const CAT_COLOR = CATEGORY;

export default function CompareBar() {
    const { compareList, toggleCompare, clearCompare } = useCompare();

    return (
        <AnimatePresence>
            {compareList.length > 0 && (
                <motion.div
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    className="fixed bottom-0 left-0 right-0 z-[2000] bg-sheet/95 backdrop-blur-xl border-t border-sheet-rule px-4 py-3 flex items-center gap-3 sm:gap-4 shadow-[0_-8px_32px_rgba(0,0,0,0.42)]"
                >
                    <div className="flex items-center gap-2 shrink-0">
                        <GitCompare size={14} className="text-accent" />
                        <span className="text-tick text-accent">Compare</span>
                        <span className="text-tick text-ink-muted">{compareList.length}/3</span>
                    </div>

                    <div className="flex-1 flex items-center gap-3 overflow-x-auto">
                        {compareList.map(f => (
                            <div key={f.id} className="flex items-center gap-2 bg-sheet-raised border border-sheet-rule2 px-3 py-1.5 shrink-0">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CAT_COLOR[f.category] || CATEGORY_UNKNOWN }} />
                                <span className="text-tick text-ink-body max-w-[140px] truncate">{f.name}</span>
                                <button onClick={() => toggleCompare(f)} className="text-ink-muted hover:text-cat-red transition-colors ml-1">
                                    <X size={11} />
                                </button>
                            </div>
                        ))}
                        {compareList.length < 3 && (
                            <div className="shrink-0 flex items-center gap-2 border border-dashed border-sheet-rule2 rounded px-3 py-1.5 text-ink-muted">
                                <span className="text-tick">+ Add factory</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <button onClick={clearCompare} className="text-tick text-ink-muted hover:text-ink px-3 py-1.5 border border-sheet-rule2 rounded transition-colors">
                            Clear
                        </button>
                        <Link
                            to={`/compare?ids=${compareList.map(f => f.id).join(',')}`}
                            className="flex items-center gap-2 rounded-lg text-tick text-white bg-accent px-4 py-1.5 hover:bg-accent-hover transition-colors font-bold"
                        >
                            Compare <ArrowRight size={12} />
                        </Link>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
