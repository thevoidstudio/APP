# STATIC VEIL — Prototype Roadmap

## Goal
Build a Chapter 1 vertical slice in 2–4 weeks that proves tone, controls, and encounter pacing.

## Engine options
- **Unity:** easiest rapid iteration for PSX/PS2 post effects.
- **Godot:** lightweight workflow + shader flexibility.
- **Unreal:** strongest lighting stack, heavier setup overhead.

## Milestone plan

### Milestone 1: Feel (Day 1–4)
- Third-person controller with optional tank controls.
- Camera system: follow camera + fixed-angle trigger volumes.
- Fog tuning and grain/CRT toggles.
- Flashlight battery drain + pickup recharge.

### Milestone 2: Space + Interaction (Day 5–8)
- Build bus station blockout.
- Interaction system (inspect/use/open).
- 6-slot inventory prototype.
- Save point interaction (payphone + cassette item requirement).

### Milestone 3: Fear loop (Day 9–12)
- Implement The Watcher behavior states: Idle Distant -> Observe -> Vanish.
- Radio whisper zone system.
- Pause-screen face-turn event (low random chance).

### Milestone 4: Narrative and polish (Day 13–16)
- Voicemail intro sequence.
- Tape pickup and playback trigger.
- Audio pass for footsteps/ambience/silence rhythm.
- End-of-slice transition card.

## Technical implementation notes

### Recommended systems architecture
- `GameStateManager` for chapter progress and event flags.
- `EncounterDirector` for timed horror events.
- `AudioThreatLayer` to scale intensity by threat + player state.
- `SaveService` keyed by cassette count and payphone nodes.

### Data-driven content
Store chapter events in data assets/JSON:
- Trigger ID
- Conditions (items, location, time)
- One-shot/repeatable
- Output action (spawn, audio, camera lock, UI fake-out)

## Art production constraints
- Character mesh target: 1.5k–3k tris each.
- Enemy silhouettes prioritized over surface detail.
- Texture compression/noise allowed to preserve retro style.
- Intentional texture warping acceptable.

## QA checklist for vertical slice
- Player can complete slice in 8–12 minutes.
- At least 3 reliable scare beats without soft-locks.
- Save/load works across sessions.
- Controller + keyboard support validated.
- Performance stable at target framerate with fog enabled.
