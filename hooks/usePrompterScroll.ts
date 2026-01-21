import React, { useEffect, useRef } from 'react';

export const usePrompterScroll = (
  isPlaying: boolean,
  speed: number,
  containerRef: React.RefObject<HTMLDivElement>
) => {
  const requestRef = useRef<number | undefined>(undefined);
  const previousTimeRef = useRef<number | undefined>(undefined);
  // We use a float accumulator to handle sub-pixel scrolling speeds smoothly
  const scrollAccumulator = useRef<number>(0);

  const animate = (time: number) => {
    if (previousTimeRef.current !== undefined) {
      // Calculate delta time in seconds
      // const deltaTime = (time - previousTimeRef.current) / 1000;
      
      // Speed factor: arbitrary multiplier to make speed slider feel right.
      // 1 Speed unit = 1 pixel per frame roughly at 60fps, but let's normalize.
      // Actually simpler: just add speed per frame.
      
      if (containerRef.current) {
        // If speed is 0, don't scroll
        if (speed > 0) {
           scrollAccumulator.current += speed * 0.5; // Adjust multiplier for feel

           if (scrollAccumulator.current >= 1) {
             const pixelsToScroll = Math.floor(scrollAccumulator.current);
             containerRef.current.scrollTop += pixelsToScroll;
             scrollAccumulator.current -= pixelsToScroll;
           }
        }
      }
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      previousTimeRef.current = undefined;
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isPlaying, speed]);
  
  // Reset accumulator when stopping
  useEffect(() => {
    if (!isPlaying) {
      scrollAccumulator.current = 0;
    }
  }, [isPlaying]);
};