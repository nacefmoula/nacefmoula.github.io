"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Options {
  /** ms per character */
  speed?: number;
  /** start automatically on mount */
  autoStart?: boolean;
  /** delay before typing begins (ms) */
  startDelay?: number;
}

/**
 * Types `text` out one character at a time. Returns the partial string,
 * whether it's still typing, whether it has finished, and a `restart`
 * trigger so the effect can be replayed on demand (clickable commands).
 */
export function useTypewriter(text: string, opts: Options = {}) {
  const { speed = 38, autoStart = true, startDelay = 0 } = opts;
  const [output, setOutput] = useState("");
  const [done, setDone] = useState(false);
  const [armed, setArmed] = useState(autoStart);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const start = useCallback(() => {
    clearTimers();
    setOutput("");
    setDone(false);
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed) return;
    clearTimers();
    setOutput("");
    setDone(false);

    let i = 0;
    const begin = setTimeout(function tick() {
      if (i <= text.length) {
        setOutput(text.slice(0, i));
        i += 1;
        timers.current.push(setTimeout(tick, speed));
      } else {
        setDone(true);
      }
    }, startDelay);

    timers.current.push(begin);
    return clearTimers;
  }, [armed, text, speed, startDelay]);

  return {
    output,
    typing: armed && !done,
    done,
    restart: start,
  };
}
