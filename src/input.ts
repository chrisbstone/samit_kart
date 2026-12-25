import { TouchState, type DrivingAction } from "./touch-state";
export type DrivingInput = {
  throttle: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
};
export class Input {
  keys = new Set<string>();
  touch = new TouchState();
  private touchButtons: HTMLButtonElement[] = [];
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
  bindTouchControls(root: HTMLElement) {
    this.touchButtons = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-drive]"),
    );
    for (const button of this.touchButtons) {
      button.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || button.disabled || root.hidden) return;
        event.preventDefault();
        this.touch.hold(event.pointerId, button.dataset.drive as DrivingAction);
        button.setPointerCapture(event.pointerId);
        this.syncTouchButtons();
      });
      const release = (event: PointerEvent) => {
        this.touch.release(event.pointerId);
        this.syncTouchButtons();
      };
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
      button.addEventListener("contextmenu", (event) => event.preventDefault());
    }
  }
  private syncTouchButtons() {
    const held = this.touch.read();
    for (const button of this.touchButtons) {
      const active = held[button.dataset.drive as DrivingAction];
      button.classList.toggle("pressed", active);
      button.setAttribute("aria-pressed", String(active));
    }
  }
  clear() {
    this.keys.clear();
    this.touch.clear();
    this.syncTouchButtons();
  }
  read(): DrivingInput {
    const touch = this.touch.read();
    return {
      throttle:
        touch.throttle || this.keys.has("KeyW") || this.keys.has("ArrowUp"),
      brake:
        touch.brake ||
        this.keys.has("KeyS") ||
        this.keys.has("ArrowDown") ||
        this.keys.has("Space"),
      left: touch.left || this.keys.has("KeyA") || this.keys.has("ArrowLeft"),
      right:
        touch.right || this.keys.has("KeyD") || this.keys.has("ArrowRight"),
    };
  }
}
