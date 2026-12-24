import { test } from "node:test";
import assert from "node:assert/strict";
import { KartPhysics } from "../src/physics";
import { Race } from "../src/race";
import { nearestTrack, track, trackLength } from "../src/track";

test("the kart can drive three continuous laps using throttle and steering only", () => {
  const kart = new KartPhysics(),
    race = new Race();
  race.start();
  race.update(3, 0);
  let hits = 0,
    grass = 0;
  for (let tick = 0; tick < 120 * 120 && race.phase !== "finished"; tick++) {
    const near = nearestTrack(kart.x, kart.z);
    const distance =
      (near.progress * trackLength + Math.max(9, Math.abs(kart.speed) * 0.65)) %
      trackLength;
    const b = track.findIndex((p) => p.distance >= distance),
      a = Math.max(0, b - 1);
    const ratio =
      (distance - track[a].distance) /
      (track[b].distance - track[a].distance || 1);
    const x = track[a].x + (track[b].x - track[a].x) * ratio,
      z = track[a].z + (track[b].z - track[a].z) * ratio;
    const desired = Math.atan2(x - kart.x, z - kart.z),
      error = Math.atan2(
        Math.sin(desired - kart.yaw),
        Math.cos(desired - kart.yaw),
      );
    kart.update(1 / 120, {
      throttle: true,
      brake: false,
      left: error > 0.045,
      right: error < -0.045,
    });
    race.update(1 / 120, nearestTrack(kart.x, kart.z).progress);
    if (kart.hitWall) hits++;
    if (kart.offRoad) grass++;
  }
  assert.equal(race.phase, "finished");
  assert.equal(race.splits.length, 3);
  assert.equal(hits, 0);
  assert.equal(grass, 0);
  assert.ok(race.elapsed < 100);
});
