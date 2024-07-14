# Smart Meeting Scheduler AI

A conversational alternative to rigid calendar booking grids. Clients chat with your AI assistant ("I'm free next Tuesday afternoon"). The AI silently cross-references your Google Calendar availability and their local timezone to propose specific times. Once agreed, it automatically handles the booking request.

## Features
- **Conversational Booking:** Natural language interface for scheduling.
- **Timezone Aware:** Automatically detects the client's timezone and adjusts proposals accordingly to prevent confusion.
- **Mock Google Calendar Integration:** Simulates fetching Free/Busy slots and pushing a new event (in a real production app, you would configure OAuth).
- **AI Agent:** Uses OpenAI functions to structure the proposed time and final booking confirmation.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
