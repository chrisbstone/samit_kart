import { TUNING as C } from "./config";
import { start, nearestTrack } from "./track";
import type { DrivingInput } from "./input";
export class KartPhysics {
  x = start.x;
  z = start.z;
  yaw = start.yaw;
  speed = 0;
  vx = 0;
  vz = 0;
  steering = 0;
  offRoad = false;
  hitWall = false;
  spinRemaining = 0;
  spinAngle = 0;
  spinImmunity = 0;
  get spinning() {
    return this.spinRemaining > 0;
  }
  spinOut() {
    if (this.spinImmunity > 0) return false;
    this.spinRemaining = C.spinDuration;
    this.spinImmunity = C.spinImmunity;
    this.spinAngle = 0;
    this.speed *= C.spinSpeedMultiplier;
    this.vx *= C.spinSpeedMultiplier;
    this.vz *= C.spinSpeedMultiplier;
    this.steering = 0;
    return true;
  }
  reset() {
    this.x = start.x;
    this.z = start.z;
    this.yaw = start.yaw;
    this.speed = 0;
    this.vx = 0;
    this.vz = 0;
    this.steering = 0;
    this.offRoad = false;
    this.hitWall = false;
    this.spinRemaining = 0;
    this.spinAngle = 0;
    this.spinImmunity = 0;
  }
  recover() {
    const p = nearestTrack(this.x, this.z);
    this.x = p.x;
    this.z = p.z;
    this.yaw = Math.atan2(p.tx, p.tz);
    this.speed = 0;
    this.vx = 0;
    this.vz = 0;
    this.steering = 0;
    this.offRoad = false;
    this.spinRemaining = 0;
    this.spinAngle = 0;
    this.spinImmunity = C.spinImmunity;
  }
  update(dt: number, input: DrivingInput) {
    let near = nearestTrack(this.x, this.z);
    this.offRoad = near.distance > C.roadHalfWidth;
    this.hitWall = false;
    this.spinImmunity = Math.max(0, this.spinImmunity - dt);
    if (this.spinning) {
      this.spinRemaining = Math.max(0, this.spinRemaining - dt);
      const progress = 1 - this.spinRemaining / C.spinDuration;
      // Two visual turns; keep driving direction and chase camera stable.
      this.spinAngle = this.spinning
        ? Math.PI * 4 * (1 - (1 - progress) ** 2)
        : 0;
      const damping = Math.exp(-2.5 * dt);
      this.speed *= damping;
      this.vx *= damping;
      this.vz *= damping;
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      this.contain();
      return;
    }
    const steer = Number(input.left) - Number(input.right);
    this.steering +=
      (steer - this.steering) * (1 - Math.exp(-C.steeringResponse * dt));
    if (input.brake) {
      // Down brakes first, then becomes reverse once the kart is stopped.
      this.speed -= (this.speed > 0.15 ? C.brake : C.acceleration * 0.55) * dt;
    } else if (input.throttle) this.speed += C.acceleration * dt;
    else
      this.speed = approach(
        this.speed,
        0,
        (C.rollingDrag + Math.abs(this.speed) * C.airDrag) * dt,
      );
    if (this.offRoad) this.speed = approach(this.speed, 0, C.grassDrag * dt);
    this.speed = Math.max(-C.reverseSpeed, Math.min(C.maxSpeed, this.speed));
    if (this.offRoad && this.speed > C.grassMaxSpeed)
      this.speed = approach(this.speed, C.grassMaxSpeed, 16 * dt);
    const rate =
      C.turnRate * (1 - 0.3 * Math.min(1, Math.abs(this.speed) / C.maxSpeed));
    this.yaw +=
      this.steering *
      rate *
      Math.min(1, Math.abs(this.speed) / 5) *
      Math.sign(this.speed) *
      dt;
    const grip = 1 - Math.exp(-(this.offRoad ? C.grassGrip : C.roadGrip) * dt);
    this.vx += (Math.sin(this.yaw) * this.speed - this.vx) * grip;
    this.vz += (Math.cos(this.yaw) * this.speed - this.vz) * grip;
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.contain();
  }
  private contain() {
    const near = nearestTrack(this.x, this.z);
    const limit = C.barrierHalfWidth - C.kartRadius;
    if (near.distance > limit) {
      const nx = (this.x - near.x) / near.distance,
        nz = (this.z - near.z) / near.distance;
      this.x = near.x + nx * limit;
      this.z = near.z + nz * limit;
      const impact = this.vx * nx + this.vz * nz;
      if (impact > 0) {
        this.vx -= nx * impact * 1.15;
        this.vz -= nz * impact * 1.15;
        this.speed *= Math.max(0.3, 1 - impact / (Math.abs(this.speed) + 1));
        this.hitWall = true;
      }
    }
  }
}
function approach(value: number, target: number, step: number) {
  return value < target
    ? Math.min(target, value + step)
    : Math.max(target, value - step);
}
