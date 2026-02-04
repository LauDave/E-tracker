import React, { createContext, useContext, useEffect, useState } from 'react';

interface GazePoint {
  x: number;
  y: number;
  timestamp: number;
}

interface GazeContextValue {
  gaze: GazePoint | null;
}

const GazeContext = createContext<GazeContextValue>({ gaze: null });

export const useGaze = () => useContext(GazeContext);

interface GazeProviderProps {
  children: React.ReactNode;
}

/**
 * GazeProvider
 *
 * This simulates gaze using pointer movement over the app surface.
 * In a real integration, replace the pointer listener with eye-tracker events
 * and call setGaze with the latest coordinates.
 */
export const GazeProvider: React.FC<GazeProviderProps> = ({ children }) => {
  const [gaze, setGaze] = useState<GazePoint | null>(null);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement | null;
      const root = document.getElementById('eyecontrol-root') ?? document.body;
      const rect = root.getBoundingClientRect();

      setGaze({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        timestamp: performance.now(),
      });
    };

    const root = document.getElementById('eyecontrol-root') ?? document.body;
    root.addEventListener('pointermove', handlePointerMove);

    return () => {
      root.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <GazeContext.Provider value={{ gaze }}>
      {children}
    </GazeContext.Provider>
  );
};

/**
 * useGazeTarget
 *
 * Hook to turn any element into a gaze-activatable target via dwell time.
 * - Attach the returned ref to a focusable element.
 * - When the simulated gaze stays within the element for dwellTimeMs,
 *   onDwell is fired once.
 */
export const useGazeTarget = <T extends HTMLElement>(
  options: {
    dwellTimeMs?: number;
    onDwell?: () => void;
    enabled?: boolean;
  } = {}
) => {
  const { dwellTimeMs = 900, onDwell, enabled = true } = options;
  const { gaze } = useGaze();
  const [isGazed, setIsGazed] = useState(false);
  const [enterTime, setEnterTime] = useState<number | null>(null);
  const ref = React.useRef<T | null>(null);

  useEffect(() => {
    if (!enabled || !ref.current || !gaze) {
      setIsGazed(false);
      setEnterTime(null);
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const root = document.getElementById('eyecontrol-root') ?? document.body;
    const rootRect = root.getBoundingClientRect();

    // Convert relative-to-root gaze back into viewport coordinates
    const clientX = gaze.x + rootRect.left;
    const clientY = gaze.y + rootRect.top;

    const inside =
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom;

    if (inside) {
      setIsGazed(true);
      if (enterTime == null) {
        setEnterTime(gaze.timestamp);
      } else if (onDwell && gaze.timestamp - enterTime >= dwellTimeMs) {
        onDwell();
        setEnterTime(null);
      }
    } else {
      setIsGazed(false);
      setEnterTime(null);
    }
  }, [gaze, dwellTimeMs, enabled, enterTime, onDwell]);

  return { ref, isGazed };
};

