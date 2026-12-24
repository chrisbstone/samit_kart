# Samit Kart — Agent Instructions

## Project goal
Build a funny, approachable arcade kart racer inspired by the feel of Mario Kart,
with an original world and playful jokes about the owner's friend Samit.
Working title: **Samit Kart**. The title and technical choices can change.

## Current scope
This project is starting from scratch. The current deliverable is this instruction
file only. Do not scaffold or implement the game until the user requests it.

## Creative direction
- Prioritize responsive driving, readable tracks, and short, chaotic races.
- Use bright colors, exaggerated karts, expressive characters, and clear feedback.
- Make Samit the star: an endearing, overconfident racer whose plans go hilariously wrong.
- Keep the humor affectionate. Use fictional racing mishaps and user-provided inside jokes.
- Do not invent personal facts about Samit or present jokes as real allegations.
- Avoid jokes about sensitive traits, private information, or appearance.
- Keep jokes in a central content file so they are easy to replace or remove.
- Possible fictional item names: "Excuse Boost," "Wrong-Turn GPS," and "Lag Shield."
- Create original characters, tracks, items, art, and branding. Do not copy Nintendo assets.

## Camera and racing view
- The view should closely resemble Mario Kart's third-person racing perspective.
- Use a 3D perspective camera positioned behind and slightly above the player's kart,
  with the kart visible near the lower center and the road stretching toward the horizon.
- Follow the kart smoothly through turns, looking ahead so upcoming corners are readable.
- Keep the camera stable and responsive; tune follow distance, height, field of view,
  and smoothing together to create a strong sense of speed.
- Use modest camera pullback or field-of-view changes during boosts if they improve clarity.
- Build the first playable milestone with this camera and a 3D track from the start.
- Preserve this perspective when simplifying visuals or gameplay for the prototype.

## First playable milestone
When implementation is requested, start with:
1. One original closed-loop track and one player kart.
2. Acceleration, braking, steering, track collisions, and recovery when stuck.
3. A countdown, three laps, ordered checkpoints, a timer, and a results screen.
4. A restart button and visible controls.
5. A small amount of Samit-themed text and placeholder art.

Make driving enjoyable before adding drifting, item combat, AI opponents, multiple
tracks, character selection, or multiplayer. Build those features incrementally.

## Technical defaults
- If no engine or platform is specified, start with a desktop browser game using
  TypeScript, Vite, and Three.js for 3D rendering with the chase camera described above.
- Treat this as a practical prototype default; honor later engine or platform choices.
- Keep the game runnable locally without accounts, paid services, or a backend.
- Separate input, simulation, rendering, track data, and joke content.
- Use time-based movement with a bounded simulation timestep.
- Store tuning values such as speed, grip, and steering strength in one place.
- Prefer simple geometry and placeholder assets while proving the gameplay.
- Start silent. Add audio only when requested and follow available audio-tool guidance.

## Controls and usability
- Support WASD and arrow keys; show the bindings on screen.
- Include pause and restart, with clear start and finish states.
- Keep HUD text readable and do not rely on color alone for essential information.
- Avoid rapid flashing; make screen shake optional if introduced.
- Add touch or gamepad support when requested rather than promising it prematurely.

## Working practices
- Read the existing project before changing it and preserve unrelated user edits.
- Keep changes small and focused on the requested milestone.
- Ask for real inside jokes when personalization needs them; use clearly fictional
  racing jokes in the meantime.
- Document setup, run commands, controls, and known limitations in README.md once code exists.
- Verify each implemented feature with appropriate checks. For racing logic, focus
  tests on checkpoint order, lap counting, race completion, and restart state.
- Manually play a full race after meaningful gameplay changes; report honestly
  which checks ran and which could not run.
- Do not deploy or publish unless the user requests it.
