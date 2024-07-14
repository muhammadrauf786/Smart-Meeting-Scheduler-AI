import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

// Mock user schedule data (In production, use googleapis to fetch Free/Busy)
const mockHostAvailability = {
    timezone: "America/New_York",
    available_slots: [
        "2026-10-15T14:00:00Z",
        "2026-10-15T15:00:00Z",
        "2026-10-16T10:00:00Z",
        "2026-10-17T11:00:00Z"
    ]
};

export async function POST(req: Request) {
    try {
        const { messages, clientTimezone } = await req.json();

        if (!messages) {
            return NextResponse.json({ error: 'Messages array is required.' }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            const lastMsg = messages[messages.length - 1].content.toLowerCase();
            let aiReply = "I can do Tuesday at 2 PM or Wednesday at 10 AM (your time). Does either work for you?";
            let isBooked = false;
            
            if (lastMsg.includes("tuesday") || lastMsg.includes("yes") || lastMsg.includes("works")) {
                aiReply = "Great! I have booked the meeting for Tuesday at 2 PM. You'll receive a calendar invite shortly.";
                isBooked = true;
            }
            
            return NextResponse.json({
                reply: aiReply,
                action: isBooked ? "BOOK_MEETING" : "PROPOSE_TIME",
                bookingData: isBooked ? { date: "Tuesday, Oct 15", time: "2:00 PM" } : null
            });
        }

        const systemPrompt = \`You are an AI scheduling assistant for a freelancer. 
        Your goal is to help the client find a time to meet.
        
        HOST AVAILABILITY (UTC): \${JSON.stringify(mockHostAvailability.available_slots)}
        CLIENT TIMEZONE: \${clientTimezone}
        
        CRITICAL RULES:
        1. Always convert the host's available UTC times to the CLIENT'S TIMEZONE when proposing times.
        2. Keep your responses short, friendly, and conversational.
        3. Only propose 1-2 times at a time so you don't overwhelm the client.
        4. When the client agrees to a specific time, you MUST set the "action" to "BOOK_MEETING".
        
        Output MUST be in strict JSON format:
        {
          "reply": "string (your conversational response to the client)",
          "action": "string (either 'PROPOSE_TIME' or 'BOOK_MEETING')",
          "bookingData": { "date": "string", "time": "string" } // Only if action is BOOK_MEETING, otherwise null
        }\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages.map((m: any) => ({ role: m.role, content: m.content }))
            ],
            temperature: 0.3,
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
