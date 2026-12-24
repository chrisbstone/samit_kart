export type DrivingInput = {
  throttle: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
};
export class Input {
  keys = new Set<string>();
  constructor(onAction: (action: string) => void) {
    const controls = [
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "Space",
      "KeyR",
      "KeyF",
      "KeyP",
      "Escape",
    ];
    addEventListener("keydown", (e) => {
      if (!controls.includes(e.code)) return;
      if (
        e.code === "Space" &&
        e.target instanceof Element &&
        e.target.closest("button")
      )
        return;
      e.preventDefault();
      this.keys.add(e.code);
      if (!e.repeat) onAction(e.code);
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
    addEventListener("blur", () => this.clear());
  }
  clear() {
    this.keys.clear();
  }
  read(): DrivingInput {
    return {
      throttle: this.keys.has("KeyW") || this.keys.has("ArrowUp"),
      brake:
        this.keys.has("KeyS") ||
        this.keys.has("ArrowDown") ||
        this.keys.has("Space"),
      left: this.keys.has("KeyA") || this.keys.has("ArrowLeft"),
      right: this.keys.has("KeyD") || this.keys.has("ArrowRight"),
    };
  }
}
