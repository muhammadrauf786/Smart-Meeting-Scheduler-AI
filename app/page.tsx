"use client";
import { useState } from 'react';
import SchedulerChat from '@/components/SchedulerChat';
import BookingConfirmation from '@/components/BookingConfirmation';
import { Sparkles } from 'lucide-react';

export default function Home() {
    const [bookingData, setBookingData] = useState<any>(null);

    return (
        <main className="min-h-screen bg-slate-100 py-12 px-4 font-sans flex flex-col items-center justify-center relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

            <div className="relative z-10 w-full max-w-xl text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6 shadow-sm">
                    <Sparkles className="w-3 h-3" /> AI Powered Scheduling
                </div>
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Book a time with Alex.</h1>
                <p className="text-slate-500">Just chat with the assistant below to find a time that works.</p>
            </div>

            <div className="relative z-10 w-full">
                {bookingData ? (
                    <BookingConfirmation 
                        data={bookingData} 
                        onReset={() => setBookingData(null)} 
                    />
                ) : (
                    <SchedulerChat onBookingConfirmed={setBookingData} />
                )}
            </div>
        </main>
    );
}
