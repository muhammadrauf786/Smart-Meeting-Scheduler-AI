# Product Requirements Document (PRD)

**Project Title:** Smart Meeting Scheduler AI
**Category:** React/Next.js - Web Applications
**Target Audience:** Freelancers, Sales Professionals.

## 1. Executive Summary & Objective
A Calendly alternative powered by natural language. The "Smart Meeting Scheduler AI" integrates with the user's Google Calendar. Instead of a rigid grid of timeslots, the frontend is a chat interface. A client says, "I'm free next Tuesday afternoon or Friday morning." The AI cross-references the user's actual availability and proposes specific, available times, handling the final booking automatically.

## 2. Core Features & Capabilities
- **Google Calendar API:** Uses OAuth to fetch the user's `busy` slots for the upcoming 14 days.
- **AI Scheduling Agent:** The LLM is provided the `busy` slots as context. It parses the client's natural language request (e.g., "Tuesday afternoon") and finds the intersection of free time.
- **Booking Mutation:** Once a time is agreed upon, a Next.js Server Action pushes the event to the Google Calendar API.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** API Integration & Conversational UI.
- **Dependencies:** `googleapis`, `openai`, `date-fns`.

### 3.1 Required Directory Structure
```text
Smart_Meeting_Scheduler_AI/
├── Smart_Meeting_Scheduler_AI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/chat/route.ts
├── components/
│   ├── SchedulerChat.tsx
│   └── BookingConfirmation.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Productivity Tool" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Smart Meeting Scheduler`.
  - **Commit 2:** Message: `Integrate Google Calendar API for Free/Busy lookups`.
  - **Commit 3:** Message: `Add LLM scheduling agent and conversational booking flow`.

## 5. Security & Edge Cases
- **Timezone Hell:** The client might be in Tokyo while the user is in New York. The chat interface MUST silently capture the client's local timezone via `Intl.DateTimeFormat().resolvedOptions().timeZone` and send it to the LLM, ensuring the AI says "Does 3 PM Tokyo time work?" instead of causing scheduling conflicts.
