import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, Bot, RotateCcw, Send, User } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  'Explain Ohm’s Law with a simple Class 10 example.',
  'Why does blue CuSO₄ turn green when iron is added?',
  'Trace the pathway of a reflex arc step by step.',
  'What is the difference between a concave and convex lens?',
  'Balance and explain the photosynthesis chemical equation.',
  'How do I correct myopia and calculate lens power?',
];

interface AssistantViewProps {
  onBack: () => void;
  onQuestionAsked: () => void;
}

export function AssistantView({ onBack, onQuestionAsked }: AssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusState, setStatusState] = useState<'checking' | 'ready' | 'unavailable'>('checking');
  const [statusMessage, setStatusMessage] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/assistant/status')
      .then(async (res) => {
        if (!res.ok) throw new Error('Status check failed');
        const data = (await res.json()) as { available?: boolean; message?: string };
        if (!active) return;
        setStatusState(data.available ? 'ready' : 'unavailable');
        setStatusMessage(
          data.message ??
            (data.available
              ? 'Ready to answer CBSE Class 10 Science questions.'
              : 'Live AI answers require GEMINI_API_KEY configured on the server.')
        );
      })
      .catch(() => {
        if (!active) return;
        setStatusState('unavailable');
        setStatusMessage(
          'Unable to reach the server-side assistant endpoint. Start the app with the server enabled and configure GEMINI_API_KEY in Settings > Secrets.'
        );
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForServer = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setLoading(true);
    onQuestionAsked();

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; message?: string };
      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text:
              data.message ??
              'The AI Science Assistant is unavailable right now. Please check the server configuration.',
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply ?? '',
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: 'Network error contacting the server-side Science Assistant. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-sv-fade-in mx-auto max-w-4xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to More
        </button>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => setMessages([])}
            className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Chat
          </button>
        )}
      </div>

      <section className="mt-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0F1E33]">
          AI Science Assistant
        </h1>
        <p className="mt-1.5 text-sm text-[#4B627F]">
          Ask follow-up questions on CBSE Class 10 Biology, Chemistry, Physics formulas, reactions, and practical experiments.
        </p>
      </section>

      {/* Honest status banner when unconfigured */}
      {statusState === 'unavailable' && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-bold">AI Configuration Required</p>
            <p className="mt-0.5 text-xs leading-relaxed text-amber-800">{statusMessage}</p>
          </div>
        </div>
      )}

      {/* Main Chat Container */}
      <section className="sv-bubble-card mt-5 flex h-[500px] flex-col overflow-hidden rounded-[28px] bg-white/95">
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col justify-center">
              <div className="mx-auto max-w-md text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                  <Bot className="h-6 w-6" />
                </div>
                <h2 className="font-display mt-3 text-lg font-bold text-[#0F1E33]">
                  What would you like to understand today?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4B627F]">
                  Pick a starter question below or type your own doubt in simple English.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="cursor-pointer rounded-2xl border border-[#0084FF]/20 bg-[#F6FAFF] px-4 py-3 text-left text-xs font-medium leading-relaxed text-[#0F1E33] transition-all hover:border-[#0094FF] hover:bg-white hover:shadow-[0_4px_16px_-6px_rgba(0,148,255,0.28)]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-sv-fade-in flex items-start gap-2.5 ${
                  msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === 'user'
                      ? 'bg-[#0094FF] text-white'
                      : msg.isError
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-[#EEF6FF] text-[#0066E6]'
                  }`}
                >
                  {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={`max-w-[82%] rounded-[22px] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#0094FF] text-white shadow-[0_6px_18px_-6px_rgba(0,148,255,0.45)]'
                      : msg.isError
                        ? 'border border-amber-300 bg-amber-50 text-amber-900'
                        : 'border border-[#0084FF]/16 bg-[#F4F9FF] text-[#0F1E33]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-[#0066E6]">
                <Bot className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-1.5 rounded-[22px] border border-[#0084FF]/16 bg-[#F4F9FF] px-4 py-3.5">
                <span className="h-2 w-2 rounded-full bg-[#0094FF] opacity-80 animate-bounce" />
                <span
                  className="h-2 w-2 rounded-full bg-[#0094FF] opacity-80 animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="h-2 w-2 rounded-full bg-[#0094FF] opacity-80 animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2 border-t border-[#0084FF]/14 bg-white p-3.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a Class 10 Biology, Chemistry, or Physics question..."
            maxLength={2000}
            className="flex-1 rounded-full border border-[#0084FF]/24 bg-[#F6FAFF] px-4 py-2.5 text-sm text-[#0F1E33] placeholder-[#6B82A0] transition-colors focus:border-[#0094FF] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Send question"
            className="sv-neon-btn flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </section>
    </div>
  );
}
