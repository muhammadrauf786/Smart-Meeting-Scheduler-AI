"use client";
import React from 'react';
import { CalendarCheck, ArrowRight } from 'lucide-react';

interface BookingConfirmationProps {
    data: {
        date: string;
        time: string;
    };
    onReset: () => void;
}

export default function BookingConfirmation({ data, onReset }: BookingConfirmationProps) {
    return (
        <div className="w-full max-w-xl mx-auto bg-white rounded-2xl shadow-xl border border-emerald-100 overflow-hidden flex flex-col items-center justify-center p-12 text-center h-[600px] animate-in zoom-in-95 fade-in duration-500">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <CalendarCheck className="w-12 h-12 text-emerald-500" />
            </div>
            
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Meeting Confirmed!</h2>
            <p className="text-slate-500 mb-8 max-w-sm">
                The invite has been sent to your email and added to Alex's calendar.
            </p>
            
            <div className="bg-slate-50 w-full rounded-xl border border-slate-200 p-6 mb-8 flex divide-x divide-slate-200">
                <div className="flex-1 px-4">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Date</p>
                    <p className="font-bold text-slate-800 text-lg">{data.date}</p>
                </div>
                <div className="flex-1 px-4">
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Time</p>
                    <p className="font-bold text-slate-800 text-lg">{data.time}</p>
                </div>
            </div>
            
            <button 
                onClick={onReset}
                className="flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
            >
                Schedule another meeting <ArrowRight className="w-4 h-4" />
            </button>
        </div>
    );
}
