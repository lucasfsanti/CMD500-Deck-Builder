import {
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type PointerActivationConstraint,
} from "@dnd-kit/core";

/**
 * How long a finger rests on a card before it lifts for a drag, and how far
 * it may drift meanwhile. A swipe that starts sooner, or moves farther, is
 * a scroll: on a phone the cards fill the screen, so the deck has to scroll
 * from on top of them.
 */
export const TOUCH_DRAG_CONSTRAINT: PointerActivationConstraint = { delay: 250, tolerance: 8 };

/** Controls inside a card (quantity, price, "⋮") never start a touch drag. */
const NO_DRAG_SELECTOR = "button, input, select, textarea, a";

const [pointerActivator] = PointerSensor.activators as [(typeof PointerSensor.activators)[number]];
const [touchActivator] = TouchSensor.activators as [(typeof TouchSensor.activators)[number]];

/**
 * dnd-kit's PointerSensor for the mouse and pen only: a touch goes to
 * DeckTouchSensor, which waits for a long press instead of lifting the card
 * at once.
 */
export class MouseAndPenSensor extends PointerSensor {
  static activators = [
    {
      eventName: pointerActivator.eventName,
      handler: (...args: Parameters<typeof pointerActivator.handler>) => {
        const [event] = args;
        if ((event.nativeEvent as PointerEvent).pointerType === "touch") return false;
        return pointerActivator.handler(...args);
      },
    },
  ];
}

/** dnd-kit's TouchSensor, minus touches that start on a control inside the card. */
export class DeckTouchSensor extends TouchSensor {
  static activators = [
    {
      eventName: touchActivator.eventName,
      handler: (...args: Parameters<typeof touchActivator.handler>) => {
        const target = args[0].nativeEvent.target;
        if (target instanceof Element && target.closest(NO_DRAG_SELECTOR)) return false;
        return touchActivator.handler(...args);
      },
    },
  ];
}

/**
 * The deck's drag sensors: the mouse and pen lift a card as soon as it
 * moves (as before); a finger lifts it after a long press, so a swipe on
 * the deck scrolls the page; and the keyboard, as dnd-kit's defaults.
 */
export function useDeckSensors() {
  return useSensors(
    useSensor(MouseAndPenSensor),
    useSensor(DeckTouchSensor, { activationConstraint: TOUCH_DRAG_CONSTRAINT }),
    useSensor(KeyboardSensor),
  );
}
