import { useEffect, useRef, useState } from 'react';

const ACTIVITY_EVENTS: Array<keyof WindowEventMap> = [
  'mousemove',
  'pointermove',
  'mousedown',
  'touchstart',
  'touchmove',
  'scroll',
  'wheel',
  'keydown',
];

/**
 * Tracks active user interaction and resets to idle (`false`)
 * after `idleTimeoutMs` milliseconds of inactivity.
 * Starts as `false` so initial UI overlays remain hidden on load.
 */
export function useUserActivity(idleTimeoutMs = 3000): boolean {
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleActivity = () => {
      setIsActive(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setIsActive(false);
        timerRef.current = null;
      }, idleTimeoutMs);
    };

    for (const eventName of ACTIVITY_EVENTS) {
      window.addEventListener(eventName, handleActivity, { passive: true });
    }
    document.documentElement.addEventListener('mouseenter', handleActivity, {
      passive: true,
    });

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      for (const eventName of ACTIVITY_EVENTS) {
        window.removeEventListener(eventName, handleActivity);
      }
      document.documentElement.removeEventListener(
        'mouseenter',
        handleActivity
      );
    };
  }, [idleTimeoutMs]);

  return isActive;
}
