import { useEffect, useRef, type RefObject } from "react";

/** How far down (px) a released sheet must have been pulled to close. */
export const SWIPE_CLOSE_DISTANCE = 96;
/** How fast (px/ms) a flick down must be to close, however short it was. */
export const SWIPE_CLOSE_VELOCITY = 0.5;
/** A finger that rests this long (ms) before lifting has stopped: no flick. */
const FLICK_MAX_REST = 80;
/** How far a finger moves before the gesture counts as a pull (or a scroll). */
const SLOP = 6;
/** The closing slide's length, as in panel.css (.lmde-sheet). */
const CLOSE_MS = 180;

export interface SwipeToCloseRefs {
  /** The sheet: it follows the finger down. */
  sheet: RefObject<HTMLElement | null>;
  /** The sheet's scrolling part: a pull there only starts while it is scrolled to the top. */
  scroller: RefObject<HTMLElement | null>;
  /** The backdrop: its shade fades as the sheet goes down. */
  backdrop: RefObject<HTMLElement | null>;
}

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Closes a bottom sheet when a finger pulls it down, as on a phone's own
 * sheets: the sheet follows the finger, and on release it slides away if it
 * was pulled far enough or flicked, or goes back up otherwise. Inside the
 * scrolling part a pull only starts at the top, so the actions scroll first;
 * a swipe up or sideways is left to the page.
 *
 * Touch events, not pointer events: a pointer gesture needs touch-action:
 * none, which would keep the sheet from scrolling.
 */
export function useSwipeToClose({ sheet: sheetRef, scroller: scrollerRef, backdrop: backdropRef }: SwipeToCloseRefs, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    let tracking = false;
    let pulling = false;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let lastTime = 0;
    let velocity = 0;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    function setOffset(offset: number) {
      sheet!.style.transform = offset > 0 ? `translateY(${offset}px)` : "";
      const shade = offset > 0 ? Math.max(0, 1 - offset / Math.max(sheet!.offsetHeight, 1)) : 1;
      backdropRef.current?.style.setProperty("--lmde-sheet-shade", String(shade));
    }

    function onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      if (event.touches.length !== 1 || !touch) {
        tracking = false;
        return;
      }
      const scroller = scrollerRef.current;
      const inScroller = scroller !== null && event.target instanceof Node && scroller.contains(event.target);
      tracking = !inScroller || scroller!.scrollTop <= 0;
      pulling = false;
      startX = touch.clientX;
      startY = lastY = touch.clientY;
      lastTime = event.timeStamp;
      velocity = 0;
    }

    function onTouchMove(event: TouchEvent) {
      const touch = event.touches[0];
      if (!tracking || !touch) return;
      const dy = touch.clientY - startY;
      if (!pulling) {
        const dx = touch.clientX - startX;
        if (Math.abs(dx) > SLOP && Math.abs(dx) > Math.abs(dy)) {
          tracking = false;
          return;
        }
        if (dy < -SLOP) {
          // A swipe up: the actions scroll.
          tracking = false;
          return;
        }
        if (dy <= SLOP) return;
        pulling = true;
        sheet!.classList.add("lmde-sheet--pulling");
      }
      // The sheet moves instead of the page or the actions.
      if (event.cancelable) event.preventDefault();
      const elapsed = event.timeStamp - lastTime;
      if (elapsed > 0) velocity = (touch.clientY - lastY) / elapsed;
      lastY = touch.clientY;
      lastTime = event.timeStamp;
      setOffset(Math.max(0, dy));
    }

    function onTouchEnd(event: TouchEvent) {
      const wasPulling = pulling;
      tracking = false;
      pulling = false;
      if (!wasPulling) return;
      sheet!.classList.remove("lmde-sheet--pulling");
      const offset = lastY - startY;
      const flick = velocity > SWIPE_CLOSE_VELOCITY && event.timeStamp - lastTime <= FLICK_MAX_REST;
      if (event.type === "touchend" && (offset > SWIPE_CLOSE_DISTANCE || flick)) {
        if (prefersReducedMotion()) {
          onCloseRef.current();
          return;
        }
        sheet!.style.transform = "translateY(100%)";
        backdropRef.current?.style.setProperty("--lmde-sheet-shade", "0");
        closeTimer = setTimeout(() => onCloseRef.current(), CLOSE_MS);
      } else {
        setOffset(0);
      }
    }

    sheet.addEventListener("touchstart", onTouchStart, { passive: true });
    // Not passive: a pull keeps the page from scrolling under it.
    sheet.addEventListener("touchmove", onTouchMove, { passive: false });
    sheet.addEventListener("touchend", onTouchEnd);
    sheet.addEventListener("touchcancel", onTouchEnd);
    return () => {
      clearTimeout(closeTimer);
      sheet.removeEventListener("touchstart", onTouchStart);
      sheet.removeEventListener("touchmove", onTouchMove);
      sheet.removeEventListener("touchend", onTouchEnd);
      sheet.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [sheetRef, scrollerRef, backdropRef]);
}
