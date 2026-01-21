import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Icon } from './Icon';

interface ResizableWrapperProps {
  children: React.ReactNode;
}

type Direction = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | 'move';

export const ResizableWrapper: React.FC<ResizableWrapperProps> = ({ children }) => {
  const [rect, setRect] = useState({ x: 0, y: 0, w: 400, h: 600 });
  const [isDragging, setIsDragging] = useState(false);
  const dragInfo = useRef<{
    startX: number;
    startY: number;
    startRect: { x: number; y: number; w: number; h: number };
    dir: Direction;
  } | null>(null);

  // Initialize center position
  useEffect(() => {
    const initW = Math.min(480, window.innerWidth - 40);
    const initH = Math.min(700, window.innerHeight - 40);
    setRect({
      x: (window.innerWidth - initW) / 2,
      y: (window.innerHeight - initH) / 2,
      w: initW,
      h: initH,
    });
  }, []);

  const handleMouseDown = (e: React.MouseEvent, dir: Direction) => {
    e.preventDefault();
    setIsDragging(true);
    dragInfo.current = {
      startX: e.clientX,
      startY: e.clientY,
      startRect: { ...rect },
      dir,
    };
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragInfo.current) return;

    const { startX, startY, startRect, dir } = dragInfo.current;
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    const newRect = { ...startRect };
    const minSize = 240;

    if (dir === 'move') {
      newRect.x = startRect.x + deltaX;
      newRect.y = startRect.y + deltaY;
    } else {
      if (dir.includes('e')) {
        newRect.w = Math.max(minSize, startRect.w + deltaX);
      }
      if (dir.includes('w')) {
        const newW = Math.max(minSize, startRect.w - deltaX);
        newRect.x = startRect.x + (startRect.w - newW);
        newRect.w = newW;
      }
      if (dir.includes('s')) {
        newRect.h = Math.max(minSize, startRect.h + deltaY);
      }
      if (dir.includes('n')) {
        const newH = Math.max(minSize, startRect.h - deltaY);
        newRect.y = startRect.y + (startRect.h - newH);
        newRect.h = newH;
      }
    }

    setRect(newRect);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    dragInfo.current = null;
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div
      className="absolute shadow-2xl rounded-lg overflow-hidden flex flex-col group ring-1 ring-white/10 bg-transparent"
      style={{
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        // Ensure z-index is high but allows external overlay if needed
      }}
    >
       {/* Drag Bar (Header) - Only visible on hover or dragging to avoid clutter during prompter use */}
       <div 
          className="h-6 w-full absolute top-0 left-0 right-0 z-[60] opacity-0 group-hover:opacity-100 transition-opacity cursor-move flex justify-center items-center bg-white/5 hover:bg-white/10"
          onMouseDown={(e) => handleMouseDown(e, 'move')}
       >
         <div className="w-8 h-1 rounded-full bg-white/20"></div>
       </div>

      {/* Main Content */}
      <div className="flex-1 relative w-full h-full overflow-hidden">
        {children}
      </div>

      {/* Resize Handles */}
      {/* N */}
      <div className="absolute top-0 left-2 right-2 h-1 cursor-n-resize z-[70]" onMouseDown={(e) => handleMouseDown(e, 'n')} />
      {/* S */}
      <div className="absolute bottom-0 left-2 right-2 h-1 cursor-s-resize z-[70] hover:bg-indigo-500/50 transition-colors" onMouseDown={(e) => handleMouseDown(e, 's')} />
      {/* E */}
      <div className="absolute top-2 bottom-2 right-0 w-1 cursor-e-resize z-[70] hover:bg-indigo-500/50 transition-colors" onMouseDown={(e) => handleMouseDown(e, 'e')} />
      {/* W */}
      <div className="absolute top-2 bottom-2 left-0 w-1 cursor-w-resize z-[70] hover:bg-indigo-500/50 transition-colors" onMouseDown={(e) => handleMouseDown(e, 'w')} />
      
      {/* Corners */}
      <div className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize z-[80]" onMouseDown={(e) => handleMouseDown(e, 'nw')} />
      <div className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize z-[80]" onMouseDown={(e) => handleMouseDown(e, 'ne')} />
      <div className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-[80] bg-white/10 hover:bg-indigo-500 rounded-tl-sm" onMouseDown={(e) => handleMouseDown(e, 'se')} />
      <div className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize z-[80]" onMouseDown={(e) => handleMouseDown(e, 'sw')} />
    </div>
  );
};