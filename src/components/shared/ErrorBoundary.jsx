import { Component } from 'react';

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, message: '' };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, message: error?.message || 'Unknown error' };
    }

    componentDidCatch(error, info) {
        console.error('Page error:', error, info);
    }

    render() {
        if (!this.state.hasError) return this.props.children;

        return (
            <div className="mx-auto flex min-h-[60vh] max-w-[560px] items-center px-5">
                <div className="neatline w-full p-8">
                    <p className="tick mb-3" style={{ color: 'var(--cat-red)' }}>Page error</p>
                    <h2 className="font-display text-sub font-semibold text-ink">
                        This view could not be loaded
                    </h2>
                    <p className="mt-3 max-w-[52ch] text-body leading-relaxed text-ink-body">
                        The rest of the atlas is unaffected. Use the navigation to move to another section.
                    </p>
                    <p className="well num mt-5 px-3 py-2 text-tick text-ink-muted">
                        {this.state.message}
                    </p>
                    <div className="mt-5 flex gap-2">
                        <button
                            onClick={() => this.setState({ hasError: false, message: '' })}
                            className="rounded-lg border border-accent bg-accent px-4 py-2 text-tick text-white transition-colors hover:bg-accent-hover hover:border-accent-hover font-medium"
                        >
                            Redraw
                        </button>
                        <button
                            onClick={() => window.location.reload()}
                            className="border border-sheet-rule2 px-4 py-2 text-tick text-ink-muted transition-colors hover:border-ink hover:text-ink font-medium"
                        >
                            Reload
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}
