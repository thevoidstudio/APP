# STATIC VEIL — Game Design Document

## High concept
**Genre:** 3D Psychological Horror  
**Visual target:** PS2-era low-poly dread, dense fog, crunchy textures, unstable lighting.

**Logline:**
Miles Rowan returns to his supposedly abandoned hometown after receiving a voicemail from his dead sister, only to discover the town is replaying a trauma he can’t remember surviving.

---

## Pillars
1. **Decay as atmosphere** — the world feels old, unstable, and haunted by data loss.
2. **Psychological over combat** — fear from uncertainty, observation, and sound.
3. **Mechanical storytelling** — puzzles and room states reveal narrative truth.
4. **PS2 authenticity** — low fidelity visuals used as design, not limitation.

---

## Main character
**Name:** Miles Rowan  
**Age:** 17  
**Traits:** withdrawn, hypervigilant, emotionally frozen.  
**Backstory hook:** estranged from his mother for 3 years; drawn back by impossible voicemail.

---

## Story summary
Miles returns to **Ash Hollow**, evacuated after a chemical fire ten years prior. The town appears empty yet active: lit televisions in empty houses, radios whispering, streetlights stuttering alive.

As Miles explores, spaces loop and reshape. He encounters entities tied to memory and guilt. By Chapter 5, the truth emerges: Miles never left Ash Hollow alive. The player has been controlling a memory caught in repetition.

---

## Structure (5 chapters)

### Chapter 1 — Welcome Back
**Location:** Empty Bus Station + nearby street segment.

- Tutorial: movement, light, interact, inventory.
- First enemy sighting: **The Watcher** in fog line.
- Save system introduced: payphone + cassette record.
- Key pickup: tape labeled “MILES — PLAY ME”.

**Setpiece:** Pause-screen scare where Miles briefly faces camera.

### Chapter 2 — The House That Breathes
**Location:** Rowan house.

- Rooms subtly change dimensions or object placement between entries.
- Mirror reflection desync (smiles while player avatar doesn’t).
- Non-hostile stalking audio: footsteps behind player.

**Boss:** **Mother’s Shape**  
- Distorted, towering silhouette humming a reversed lullaby.  
- Vulnerable only when inside active light zones.

### Chapter 3 — Channel 6
**Location:** Defunct local TV station.

- Enemy roster expands: Static Crawlers and camera-headed mannequins.
- Frequency puzzle: tune CRT nodes to unlock broadcast doors.
- Narrative twist: archive footage shows Miles arriving before his canonical arrival.

### Chapter 4 — Ash Hollow Memorial
**Location:** Hospital.

- Classic dread spaces: surgical ward, pediatric wing, records basement.
- Wheelchair motion events; emergency red-light chase sequences.
- “Blink” mechanic zone: one enemy advances only when player view is interrupted.

**Boss:** **The Twin**  
- Exact Miles duplicate with hollow sockets.  
- Mirrors movement with delayed animation; solved through timing misdirection.

### Chapter 5 — The Fire That Never Ended
**Location:** Underground chemical plant ruins.

- Reality instability: geometry/material swaps from intact to burned states.
- Audio clipping and pitch warp intensify by area depth.
- Haptics/random vibration motifs emulate “faulty hardware” anxiety.

**Final reveal:** town never evacuated; Miles died in the fire.  
**Final boss:** **Ash Miles** — burned echo that recites player lines preemptively.

---

## Enemies
- **The Watcher:** distant silhouette, pressure-building presence.
- **The Mimic:** imitates movement routes and posture.
- **Static Crawlers:** stop-motion locomotion, burst speed in noise pockets.
- **The Twin:** mirrored avatar encounter.
- **Mother’s Shape:** light-bound vulnerability boss.
- **Ash Miles:** final identity confrontation.

Design rule: not all entities attack; many are observational to sustain paranoia.

---

## Core mechanics
- Flashlight battery scarcity.
- Cassette-based save points.
- No full HUD; health represented through breathing/heartbeat intensity.
- Puzzle-first progression with occasional chase interruptions.
- 6-slot inventory limit.
- Some entities are invulnerable; evasion and route planning are mandatory.

**Optional route condition:** complete run with zero attacks for secret ending.

---

## Endings
1. **Denial Ending:** Miles escapes physically, remains psychologically trapped.
2. **Acceptance Ending:** passive run outcome; Miles fades into fire scene.
3. **Loop Ending:** restart with subtle persistent scar detail.
4. **True Ending:** unlocked by answering final voicemail prompt correctly.

---

## Audio direction
- Sparse soundtrack; prioritize silence and low drone beds.
- Reversed whisper layers with dynamic panning.
- Mismatched footstep tails that break player trust in movement cues.
- Idle punishment: if stationary too long, foreign breathing emerges.

---

## Meta-horror systems
- Fake crash interruption.
- Save-corruption warning fake-outs.
- In-world dialogue references system time.
- Controlled “wrong room load” events for disorientation.

---

## Art + technical style guide (PS2 look)
- Character budgets: low-poly silhouettes with hard edges.
- Texture set: mostly 256x256, selective 128x128 for props.
- Vertex snapping/affine wobble options.
- Heavy fog volumes to constrain visible space.
- CRT overlay toggle and film grain pass.
- Fixed camera shots in key interior spaces; optional tank control mode.

---

## Vertical slice target
Deliver a playable Chapter 1 slice featuring:
1. Traversal + camera mode switch.
2. One environmental puzzle.
3. One encounter with The Watcher.
4. Save interaction using cassette/payphone.
5. Final scare beat with tape playback.
