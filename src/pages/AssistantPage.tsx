import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Send } from 'lucide-react';
import { Button, Input } from '../components/ui/primitives';
import { cn, formatTime } from '../lib/utils';
import { useKitchenStore } from '../store/useKitchenStore';

const QUICK_PROMPTS = [
  'What can I cook with what is in my pantry?',
  'Which ingredients should I use soon?',
  'Suggest a quick meal under 25 minutes',
  'Suggest mild Bengali or potato dishes',
  'What can I substitute for poppy seeds?',
];

export function AssistantPage() {
  const pantry = useKitchenStore((s) => s.pantry);
  const recipes = useKitchenStore((s) => s.recipes);
  const preferences = useKitchenStore((s) => s.preferences);
  const messages = useKitchenStore((s) => s.assistantMessages);
  const sendAssistantPrompt = useKitchenStore((s) => s.sendAssistantPrompt);
  const clearAssistantHistory = useKitchenStore((s) => s.clearAssistantHistory);
  const openRecipeModal = useKitchenStore((s) => s.openRecipeModal);

  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendAssistantPrompt(input.trim());
    setInput('');
  };

  const useSoonItems = pantry.filter((i) => i.freshness === 'Use Soon');

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[rgba(36,30,28,0.1)]">
        <div>
          <p className="text-sm font-semibold text-[#2D5A4C] mb-1.5">
            Local Prototype Assistant
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#241E1C]">
            AI Kitchen Assistant
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5A524C]">
            Grounded in your live pantry and preferences. Note: this prototype runs deterministic local rules inside your browser — live conversational LLM integration is planned on the backend.
          </p>
        </div>

        <Button variant="goldOutline" size="sm" onClick={clearAssistantHistory}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Chat
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Conversation Panel */}
        <div className="lg:col-span-8 rs-card flex flex-col min-h-[540px] max-h-[70vh] overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex flex-col',
                  msg.role === 'user' ? 'items-end' : 'items-start'
                )}
              >
                <div
                  className={cn(
                    'max-w-[85%] rounded-[14px] px-4 py-3 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-[#2D5A4C] text-[#FAF8F4]'
                      : 'bg-[#F4EFE7] text-[#241E1C] border border-[rgba(36,30,28,0.08)]'
                  )}
                >
                  <p>{msg.content}</p>
                  {msg.suggestedRecipeIds && msg.suggestedRecipeIds.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[rgba(36,30,28,0.1)] flex flex-wrap gap-2">
                      {msg.suggestedRecipeIds.map((id) => {
                        const r = recipes.find((item) => item.id === id);
                        if (!r) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => openRecipeModal(id)}
                            className="inline-flex items-center gap-1 rounded-[8px] border border-[#C48B1F] bg-[#FEF8E8] px-3 py-1.5 text-xs font-semibold text-[#241E1C] hover:bg-[#F2B749] transition-colors cursor-pointer"
                          >
                            {r.title} · {formatTime(r.prepMinutes + r.cookMinutes)}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                <span className="mt-1 px-1 text-[11px] text-[#6E655F] tabular-nums">
                  {msg.role === 'user' ? 'You' : 'RasoiSutra Prototype'} · {msg.timestamp}
                </span>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[rgba(36,30,28,0.1)] bg-white p-4 flex gap-2.5"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your pantry, quick dinners, or substitutions..."
              aria-label="Message the kitchen assistant"
            />
            <Button type="submit" variant="gold">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send
            </Button>
          </form>
        </div>

        {/* Live Context Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rs-card p-5">
            <h2 className="font-display text-lg font-semibold text-[#241E1C] mb-3">
              Try a Prompt
            </h2>
            <div className="space-y-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendAssistantPrompt(prompt)}
                  className="w-full text-left rounded-[10px] border border-[rgba(36,30,28,0.12)] bg-[#FAF8F4] px-3.5 py-2.5 text-xs font-medium text-[#241E1C] hover:border-[#C48B1F] hover:bg-[#FEF8E8] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="rs-card-warm p-5">
            <h2 className="font-display text-lg font-semibold text-[#241E1C]">
              Active Kitchen Context
            </h2>
            <dl className="mt-3 space-y-2.5 text-xs">
              <div>
                <dt className="text-[#6B4E13] font-semibold">Stocked ingredients</dt>
                <dd className="text-[#241E1C] tabular-nums">{pantry.length} items tracked</dd>
              </div>
              <div>
                <dt className="text-[#6B4E13] font-semibold">Use-soon items</dt>
                <dd className="text-[#241E1C]">
                  {useSoonItems.length > 0
                    ? useSoonItems.map((i) => i.name).join(', ')
                    : 'None flagged'}
                </dd>
              </div>
              <div>
                <dt className="text-[#6B4E13] font-semibold">Cuisines & Spice</dt>
                <dd className="text-[#241E1C]">
                  {preferences.preferredCuisines.join(', ')} · {preferences.spiceLevel}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
