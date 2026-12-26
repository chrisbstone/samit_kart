# Samit Kart

A playable browser kart racer with an original 3D circuit, a camera behind the
kart, and fictional Samit racing excuses. Built with TypeScript, Vite and Three.js.

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

Open the server's URL and click **Let's drive**. The race starts after a three-second countdown.

| Control            | Action                                    |
| ------------------ | ----------------------------------------- |
| W / Up             | Accelerate                                |
| A, D / Left, Right | Steer                                     |
| S / Down / Space   | Brake, then reverse                       |
| F                  | Recover onto the nearest section of track |
| P / Escape         | Pause or resume                           |
| R / Restart button | Restart the race                          |

Brake before corners and release the throttle if you run onto the grass. Barriers
keep the kart on the circuit. Complete three laps through the checkpoints in order
to see your race time and best lap. Recovery stops the kart without granting progress.
Seven "Samit Punch Club" trash cans sit near the middle of the circuit. Dodge them
on either side. A hit knocks the can over, cuts your speed, and spins the kart twice
for 1.25 seconds. Steering and throttle return automatically; the chase camera stays
steady. Brief collision immunity prevents chain hits. Cans return after four seconds,
and restart restores them all. Pause freezes their timers along with the race.

The driver is a stylized geometric likeness based on the supplied reference photos:
swept-up dark hair, a smiling face, and a red-and-black plaid shirt. A front-facing
portrait appears in the menu and HUD. The reference photographs are not published.

Pick an outfit under **Samit Gear** on the start or finish screen: Red Plaid,
Bengali Tiger (a tiger onesie) or Samity Samit (a trash can). Gear never changes
handling, and the browser remembers the choice. Outfit text lives in `GEAR` in
`src/content.ts`, the list in `src/outfits.ts` and the costumes in `src/driver.ts`.

On a phone or tablet, the game fills the screen and shows two-thumb controls:
left/right on the left, **Go** and **Brake / Reverse** on the right. Hold Go to
accelerate; hold Brake to stop, then reverse. You can steer and use a pedal at the
same time. The on-screen **Recover** and **Pause** buttons work without a keyboard;
pause also offers **Restart race**. Both portrait and landscape are supported,
with space for notches and the home indicator. Portrait pulls the camera back to
keep the road visible, and touch devices use lighter rendering. Rotate for a wider view.

Releasing a finger, cancelling a touch, pausing, rotating, or switching apps clears
held controls so acceleration cannot stay stuck on. Keyboard controls still work.

Leaving the browser window pauses the race automatically.

## Checks

```sh
npm test
npm run build
```

The simulation uses a fixed timestep. Tests cover checkpoints, reverse crossings,
recovery, race completion, pause, restart, basic driving responses, and independent
multi-touch holds and releases.

## Project layout

- `src/physics.ts`, `config.ts`: kart handling and tuning.
- `src/track.ts`: the shared circuit used by rendering, collision and race progress.
- `src/obstacles.ts`: shared trash-can placement, collision and respawn state.
- `src/race.ts`: countdown, ordered checkpoints, timing and laps.
- `src/driver.ts`: reference-inspired character and generated driver portrait.
- `src/outfits.ts`: Samit Gear outfit options and the saved choice (cosmetic only).
- `src/scene.ts`: original geometric scenery, kart and chase camera.
- `src/input.ts`, `main.ts`: keyboard input, HUD and game loop.
- `src/content.ts`: fictional jokes in one place.
- `preview/index.html`: the earlier static visual concept, kept for reference.

This first playable has one solo circuit, keyboard and touch controls and no audio. AI racers,
items, multiplayer and advanced drifting are not implemented.
A browser with WebGL and hardware acceleration is required.
