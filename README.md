# Little Living World

Build a polished, fully interactive full-stack web app called “PROJECT 365 — My Little Living World”.

PRODUCT VISION
A gentle, playful personal-growth app where the user's real-life progress gradually builds and brings an animated dollhouse world to life. Core tagline: “Learn something. Create something. Grow your little world.” This must feel like an immersive, delightful little living world—not a generic productivity dashboard with a dollhouse illustration pasted on top.

VISUAL DIRECTION
- Premium pastel storybook aesthetic: warm cream, blush pink, sage, lavender, butter yellow, soft sky blue; subtle paper textures, rounded shapes, delicate shadows, charming details.
- A beautiful isometric/cutaway dollhouse as the main home experience, with multiple visible rooms and garden. Use CSS/SVG/available assets to create an original cohesive visual world; do not use copyrighted characters or imitate a known franchise.
- Original cute chibi-style character/doll with expressive idle states and small celebratory animations. Keep visuals warm and age-neutral.
- Smooth transitions, micro-interactions, ambient day/night lighting, responsive layout for laptop and mobile. Make the world the hero of the app.
- Strong typography hierarchy, accessible contrast, reduced-motion support, polished empty/loading/error states.

CORE EXPERIENCE
1. HOME / DOLLHOUSE
- A large interactive dollhouse with clickable areas/rooms: Bedroom, Study, Kitchen, Garden, and Memory Wall.
- Each room opens a focused interactive view or modal/panel, with clear navigation back to the world.
- Day/night ambience changes based on local time, with an optional manual preview toggle.
- Character reacts to progress: reading/learning in Study, resting in Bedroom, creating in another room, tending Garden, etc. Use tasteful CSS animations.
- World elements visually evolve as progress is recorded: books, plants, decor, wall memories, stars, furniture and small objects.
- A compact daily overview: today's intention, completed activities, streak/progress, and a gentle next action.

2. FOUR MAIN SECTIONS
- Journal / Scrapbook: daily text entries, mood selection, photos/image attachments if feasible, tags, search, and date-based browsing. A scrapbook-like visual timeline.
- Growth: habits and skills tracking. Users can create/edit/archive habits and skills, log progress, set weekly goals, and view streaks/progress without shaming language. Include learning, creativity, wellbeing, and personal projects as flexible categories.
- Memories: a visual memory wall/timeline where users save meaningful moments, notes and photos; allow pinning favorites and linking memories to dates.
- 365 Journey: a day-by-day annual journey view with current day, completed days, milestones, reflections, and gentle prompts. Calculate day index from a user-selected journey start date; don't hardcode a specific year.

3. REWARDS & WORLD BUILDING
- Earn gentle stars/points for journaling, habit check-ins, skill sessions and reflections.
- Unlock furniture, plants, room decorations, garden items and character accessories through meaningful progress.
- Show a clear unlock catalogue, locked/unlocked states, earned rewards and ability to place/select unlocked decor in the world where practical.
- Rewards should encourage consistency, not punish missed days. Never reset progress for a missed day.

4. ANALYTICS / REFLECTION
- Visual weekly/monthly summaries for habits, skills, journal frequency, milestones and total journey progress.
- Friendly charts and reflection prompts; avoid competitive/social leaderboards.

5. AUTHENTICATION & DATA
- Use Lovable's managed backend / Supabase PostgreSQL and authentication, with real persistent user-specific data.
- Include sign up, sign in, sign out, protected app routes and a useful first-run onboarding flow.
- Data model should support profiles, journey settings, journal_entries, memories, habits, habit_logs, skills, skill_sessions, rewards/unlocks, room/decor selections and milestones.
- Enforce per-user data isolation with Row Level Security. Never expose service-role credentials in client code.
- Persist all CRUD interactions; no fake buttons or placeholder-only forms. If any feature cannot be completed in the first pass, label it clearly and make the rest functional.
- Provide sensible seed/default room decor for a new account without fabricating personal journal content.
- Add robust loading, empty, validation and error states.

NAVIGATION
- Main navigation: Home, Journal, Growth, Memories, 365 Journey. Keep it compact and intuitive; on mobile use a bottom navigation bar.
- Use clear page titles, breadcrumbs/back actions where needed, and consistent component patterns.

BUILD ORDER
1) Create the visual design system and fully interactive dollhouse home screen first.
2) Implement responsive navigation and the five core areas.
3) Implement authentication, database schema, RLS and persistent CRUD.
4) Connect progress events to stars, unlocks, character reactions and world changes.
5) Add analytics, onboarding, polish and accessibility.

QUALITY BAR
- Build an actual working product, not a static mockup.
- Avoid generic admin-dashboard layouts, excessive gradients, clutter, and overly childish visuals.
- Make the dollhouse distinctive, legible and delightful on both mobile and desktop.
- Use TypeScript carefully, reusable components, and clean maintainable architecture.
- Before finishing, test all major routes and interactions, fix build/runtime errors, and report exactly what is functional versus deferred.
Start by implementing the main experience and proceed through the complete product scope.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/58578158-9435-475a-adbc-1c524d92dcca).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
