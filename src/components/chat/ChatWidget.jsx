import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { sendChatMessage } from '../../services/offlineAssistantService';

const EXAMPLES = [
    'How many industries are in Telangana?',
    'Give me a breakdown by state',
    'What is this project about?',
];

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            text: 'I read the loaded register directly — counts, register classes and state totals. Pick a question below or type your own.',
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const ask = async text => {
        if (!text.trim() || isLoading) return;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text }]);
        setIsLoading(true);
        try {
            const reply = await sendChatMessage(messages, text);
            setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', text: error.message }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="no-print fixed bottom-4 right-4 z-[9999] flex flex-col items-end sm:bottom-6 sm:right-6">

            {isOpen && (
                // Every surface here paints its own opaque background: the panel
                // floats over page content and must never let it show through.
                <div
                    className="mb-3 flex h-[500px] max-h-[calc(100vh-110px)] w-[min(390px,calc(100vw-32px))] flex-col border border-ink shadow-lift"
                    style={{ backgroundColor: 'var(--sheet-rise)', isolation: 'isolate' }}
                >

                    <div
                        className="flex items-center justify-between border-b border-ink px-4 py-3"
                        style={{ backgroundColor: 'var(--sheet-sunk)' }}
                    >
                        <div>
                            <h3 className="font-display text-body font-semibold text-ink">Register assistant</h3>
                            <p className="text-tick text-ink-muted font-medium">
                                Offline · reads loaded data
                            </p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close"
                            className="p-1 text-ink-muted transition-colors hover:text-ink"
                        >
                            <X size={17} />
                        </button>
                    </div>

                    <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4" style={{ backgroundColor: 'var(--sheet-rise)' }}>
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex max-w-[88%] flex-col gap-1 ${msg.role === 'user' ? 'self-end items-end' : 'self-start'}`}
                            >
                                <span className="text-tick text-ink-muted font-medium">
                                    {msg.role === 'user' ? 'You' : 'Assistant'}
                                </span>
                                <div
                                    className={`border px-3 py-2 text-dense leading-relaxed ${
                                        msg.role === 'user' ? 'border-accent bg-accent text-white' : 'border-sheet-rule2 bg-sheet-sunk text-ink-body' }`}
                                >
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
                                </div>
                            </div>
                        ))}

                        {messages.length === 1 && (
                            <div className="flex flex-col gap-1.5">
                                {EXAMPLES.map(q => (
                                    <button
                                        key={q}
                                        onClick={() => ask(q)}
                                        className="border border-sheet-rule2 px-3 py-2 text-left text-dense text-ink-muted transition-colors hover:border-ink hover:text-ink"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        )}

                        {isLoading && (
                            <div className="flex items-center gap-2 self-start border border-sheet-rule2 px-3 py-2">
                                <Loader2 size={14} className="animate-spin text-accent" />
                                <span className="text-dense text-ink-muted">Reading register…</span>
                            </div>
                        )}
                        <div ref={endRef} />
                    </div>

                    <form
                        onSubmit={e => { e.preventDefault(); ask(input.trim()); }}
                        className="flex gap-2 border-t border-sheet-rule2 p-3"
                        style={{ backgroundColor: 'var(--sheet-sunk)' }}
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            aria-label="Ask about the register"
                            placeholder="Ask about the register"
                            className="w-full border border-sheet-rule2 bg-sheet-raised px-3 py-2 text-dense text-ink placeholder-ink-faint transition-colors focus:border-accent"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            aria-label="Send"
                            className="rounded-lg border border-accent bg-accent px-3 text-white transition-colors hover:bg-accent-hover hover:border-accent-hover disabled:opacity-40"
                        >
                            <Send size={15} />
                        </button>
                    </form>
                </div>
            )}

            <button
                onClick={() => setIsOpen(o => !o)}
                aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent bg-accent text-white shadow-lift transition-colors hover:bg-accent-hover hover:border-accent-hover"
            >
                {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
            </button>
        </div>
    );
}
