# Smart Meeting Scheduler AI: Conversational Booking Sketch

Conversational booking sketch for Next.js: a visitor chats with an assistant, the browser timezone is captured, times are proposed in conversation, and a confirmation card appears.

Full write-up: https://muhammadrauf.com/ai-meeting-scheduler-conversational-booking-calendar/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, the model, and any calendar were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the chat route and chat component contain escaped template literals. Treat this as interface sketch material to copy into a real application.

No booking ever happens. The googleapis and date-fns packages are declared and never imported. There is no OAuth flow, no Google Calendar free busy read, no event creation, no attendee email collection, no event title, end time, location, video link, reminder, or stored booking record. The confirmation card says the invite has been sent and added to the host calendar. Neither is true, and the card does not label the simulation.

Availability is four fixed UTC instants on 15, 16, and 17 October 2026, already in the past at the check date, with no duration, working hours, buffer, minimum notice, or booking horizon. The mock conversation proposes Tuesday and Wednesday and books Tuesday, October 15, which is a Thursday. In mock mode, any message containing Tuesday, yes, or works returns a booking.

Timezone handling is a prompt, not a calculation. The browser timezone is captured, which is the right input, then trusted without validation. The mock ignores it while claiming local time. The model branch converts by prose, with no date library, no daylight saving or date rollover handling, and no timezone label on the confirmation, which is two free text strings.

Model output is parsed and trusted. Nothing validates the action value, checks the booked slot against offered slots, or confirms the client agreed. Conversation roles are client supplied, so history can be injected. There is no slot hold, no recheck before writing, and no idempotency, so two visitors can receive confirmations for the same instant. The host is hardcoded as Alex. The chat route is open, with no authentication, rate limit, message cap, or privacy notice, and provider errors return raw messages. The input has no label, the send button has no accessible name, messages are not announced, and Enter during loading can send again.

## What exists

- Chat page with hardcoded host greeting
- Browser timezone capture sent with each message
- Chat route shape with keyword mock and model modes
- Fixed sample availability instants
- Confirmation card with date and time strings

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Meeting-Scheduler-AI.git
cd Smart-Meeting-Scheduler-AI
npm install --legacy-peer-deps
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and build the calendar machinery before showing this to clients.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start.
2. Label mock mode in the interface and on the confirmation card. Never claim an invite was sent when none was.
3. Read real free busy intervals from every host calendar that blocks time, with explicit rules for all day and tentative events.
4. Compute offerable intervals deterministically: working hours, duration, buffers, minimum notice, booking horizon.
5. Keep one canonical instant per slot with a slot identifier, convert with a date library, validate the client timezone, print both zones.
6. Let the model converse, let code decide availability. Validate action and slot identifier against offered slots.
7. Hold proposed slots briefly, recheck before writing, make event creation idempotent.
8. Collect attendee name and email, create the event with end time, location or video link, and reminders. Confirm only after the write succeeds.
9. Store bookings, send reschedule and cancel links, move events instead of duplicating them.
10. Server side conversation state, reject injected roles, cap messages, rate limit the route, safe errors.
11. Accessible chat: labelled input, named buttons, announced messages, no duplicate send, transcript survives confirmation.
12. Test timezone rollover, daylight saving edges, expired slots, racing visitors, retried bookings, unoffered slots, calendar write failure.

## Testing

Needed coverage: free busy computation, timezone conversion, slot holds, double booking races, idempotent writes, mock labelling, injected conversation roles, duplicate sends, and calendar failure recovery.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- No calendar read or write, confirmation claims an invite that never happens
- Four fixed expired instants, mock weekdays disagree with its own data
- Keyword mock books on Tuesday, yes, or works
- Timezone conversion by prompt, mock ignores timezone, no label on confirmation
- Model action and booked slot unvalidated, conversation roles injectable
- No hold, recheck, idempotency, attendee, reminders, reschedule, or cancel
- Hardcoded host, open route, no auth, rate limit, or message cap

## Contributing

See CONTRIBUTING.md. Synthetic calendars and visitors only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
