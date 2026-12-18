import type { Object3D } from "three";

const REST_TILT = 0.12;
const MAX_TILT = 0.45;

/**
 * Drag to spin. Sideways drags turn the boombox and keep coasting when you let go;
 * up and down tilts it a little and springs back. The canvas keeps `touch-action: pan-y`,
 * so a vertical swipe on a phone still scrolls the page.
 */
export function attachSpinControl(element: HTMLElement, target: Object3D, restYaw: number) {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let yawSpeed = 0;
  let tilt = REST_TILT;
  target.rotation.set(REST_TILT, restYaw, 0);

  const down = (event: PointerEvent) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    yawSpeed = 0;
    element.setPointerCapture(event.pointerId);
    element.style.cursor = "grabbing";
  };
  const move = (event: PointerEvent) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    yawSpeed = dx * 0.012;
    target.rotation.y += yawSpeed;
    tilt = Math.min(MAX_TILT, Math.max(-MAX_TILT, tilt + dy * 0.006));
  };
  const up = () => {
    dragging = false;
    element.style.cursor = "grab";
  };

  element.style.cursor = "grab";
  element.style.touchAction = "pan-y";
  element.addEventListener("pointerdown", down);
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerup", up);
  element.addEventListener("pointercancel", up);

  /** Call once a frame: coasting, then a slow drift back to the resting angle. */
  function update(delta: number) {
    if (!dragging) {
      target.rotation.y += yawSpeed;
      yawSpeed *= Math.pow(0.04, delta);
      if (Math.abs(yawSpeed) < 0.0005) {
        const turns = Math.round((target.rotation.y - restYaw) / (Math.PI * 2));
        const home = restYaw + turns * Math.PI * 2;
        target.rotation.y += (home - target.rotation.y) * Math.min(1, delta * 2);
      }
      tilt += (REST_TILT - tilt) * Math.min(1, delta * 4);
    }
    target.rotation.x = tilt;
  }

  function detach() {
    element.removeEventListener("pointerdown", down);
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerup", up);
    element.removeEventListener("pointercancel", up);
  }

  return { update, detach };
}
