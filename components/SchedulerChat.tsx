"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';

interface SchedulerChatProps {
    onBookingConfirmed: (data: any) => void;
}

export default function SchedulerChat({ onBookingConfirmed }: SchedulerChatProps) {
    const [messages, setMessages] = useState<{role: string, content: string}[]>([
        { role: 'assistant', content: "Hi there! I'm Alex's scheduling assistant. What day or time works best for a quick 30-minute chat?" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [clientTimezone, setClientTimezone] = useState("");
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setClientTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;
        
        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    messages: newMessages,
                    clientTimezone 
                })
            });
            const data = await res.json();
            
            if (data.reply) {
                setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
                
                if (data.action === "BOOK_MEETING" && data.bookingData) {
                    // Slight delay for effect before triggering the booking state
                    setTimeout(() => {
                        onBookingConfirmed(data.bookingData);
                    }, 1500);
                }
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I had trouble processing that. Can you repeat?" }]);
            }
        } catch (e) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I lost connection to the server." }]);
        }
        setLoading(false);
    };

    return (
        <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col h-[600px]">
            <div className="bg-indigo-600 p-4 flex items-center justify-between text-white shadow-md z-10">
                <div>
                    <h2 className="font-bold text-lg">Alex's AI Assistant</h2>
                    <p className="text-xs text-indigo-200 opacity-90">Auto-converting to {clientTimezone || "your timezone"}</p>
                </div>
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto bg-slate-50 space-y-6">
                {messages.map((msg, i) => (
                    <div key={i} className={\`flex gap-3 \${msg.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                        {msg.role === 'assistant' && (
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-1">
                                <Bot className="w-4 h-4 text-indigo-600" />
                            </div>
                        )}
                        <div className={\`p-4 max-w-[80%] rounded-2xl text-sm leading-relaxed \${
                            msg.role === 'user' 
                                ? 'bg-indigo-600 text-white rounded-tr-sm shadow-md' 
                                : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                        }\`}>
                            {msg.content}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0 mt-1">
                                <User className="w-4 h-4 text-slate-500" />
                            </div>
                        )}
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="p-4 bg-white border border-slate-200 rounded-2xl rounded-tl-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></span>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-slate-200">
                <div className="flex items-center gap-2">
                    <input 
                        type="text" 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder="E.g., I'm free on Friday morning..."
                        className="flex-1 p-3 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
                    />
                    <button 
                        onClick={handleSend}
                        disabled={loading || !input.trim()}
                        className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
}
