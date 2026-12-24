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
Leaving the browser window pauses the race automatically.

## Checks

```sh
npm test
npm run build
```

The simulation uses a fixed timestep. Tests cover checkpoints, reverse crossings,
recovery, race completion, pause, restart, and basic driving responses.

## Project layout

- `src/physics.ts`, `config.ts`: kart handling and tuning.
- `src/track.ts`: the shared circuit used by rendering, collision and race progress.
- `src/race.ts`: countdown, ordered checkpoints, timing and laps.
- `src/scene.ts`: original geometric scenery, kart and chase camera.
- `src/input.ts`, `main.ts`: keyboard input, HUD and game loop.
- `src/content.ts`: fictional jokes in one place.
- `preview/index.html`: the earlier static visual concept, kept for reference.

This first playable has one solo circuit, keyboard controls and no audio. AI racers,
items, multiplayer, touch controls and advanced drifting are not implemented.
A browser with WebGL and hardware acceleration is required.
