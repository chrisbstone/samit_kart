import { pointAt } from "./track";
import { TUNING } from "./config";
import type { KartPhysics } from "./physics";

// Positions are shared by rendering and collision. Leave both sides passable.
export const TRASH_CANS = [
  [0.065, 0],
  [0.19, -3],
  [0.33, 2.5],
  [0.47, 0],
  [0.61, -2.5],
  [0.76, 3],
  [0.9, 0],
].map(([progress, offset], id) => ({ id, ...pointAt(progress, offset) }));

export class ObstacleField {
  cooldowns = TRASH_CANS.map(() => 0);
  reset() {
    this.cooldowns.fill(0);
  }
  update(dt: number, kart: KartPhysics, fromX = kart.x, fromZ = kart.z) {
    for (let i = 0; i < this.cooldowns.length; i++)
      this.cooldowns[i] = Math.max(0, this.cooldowns[i] - dt);
    if (kart.spinImmunity > 0 || Math.hypot(kart.vx, kart.vz) < 1.5)
      return null;
    const dx = kart.x - fromX,
      dz = kart.z - fromZ,
      lengthSquared = dx * dx + dz * dz;
    for (const can of TRASH_CANS) {
      if (this.cooldowns[can.id] > 0) continue;
      const t = lengthSquared
        ? Math.max(
            0,
            Math.min(
              1,
              ((can.x - fromX) * dx + (can.z - fromZ) * dz) / lengthSquared,
            ),
          )
        : 0;
      const distance = Math.hypot(
        fromX + dx * t - can.x,
        fromZ + dz * t - can.z,
      );
      if (
        distance < TUNING.kartRadius + TUNING.trashCanRadius &&
        kart.spinOut()
      ) {
        this.cooldowns[can.id] = TUNING.trashCanRespawn;
        return can.id;
      }
    }
    return null;
  }
}
