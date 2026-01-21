import React, { useRef, useEffect } from 'react';
import { PrompterSettings } from '../types';
import { usePrompterScroll } from '../hooks/usePrompterScroll';
import { Icon } from './Icon';

interface TeleprompterViewProps {
  script: string;
  settings: PrompterSettings;
  isPlaying: boolean;
  onReset: () => void;
}

export const TeleprompterView: React.FC<TeleprompterViewProps> = ({
  script,
  settings,
  isPlaying,
  onReset,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  usePrompterScroll(isPlaying, settings.scrollSpeed, scrollContainerRef);

  // Overlay Color Style (Chroma Key or User Color)
  const overlayStyle: React.CSSProperties = settings.chromaKeyMode
    ? { backgroundColor: '#00b140', opacity: 1 } // Standard Green Screen (opaque)
    : { backgroundColor: settings.bgColor, opacity: settings.opacity }; // User color with opacity

  // Text Style
  const textStyle: React.CSSProperties = settings.chromaKeyMode
    ? { color: '#ffffff', textShadow: '2px 2px 0px rgba(0,0,0,0.5)' } // High contrast for keying
    : { color: settings.textColor };

  // Mirror Transforms
  const transformClasses = [
    settings.isMirroredX ? 'scale-x-[-1]' : '',
    settings.isMirroredY ? 'scale-y-[-1]' : '',
  ].join(' ');

  return (
    <div className="relative flex-1 h-full overflow-hidden">
      
      {/* Layer 1: Color Overlay / Tint */}
      <div className="absolute inset-0 z-10" style={overlayStyle} />

      {/* Layer 2: Markers & Content */}
      <div className="relative z-20 h-full flex flex-col">
        {/* Markers */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-red-500/30 z-30 pointer-events-none flex items-center justify-between px-2">
           <Icon name="Play" size={12} className="text-red-500/50" />
           <Icon name="Play" size={12} className="text-red-500/50 rotate-180" />
        </div>
        
        {/* Scroll Area */}
        <div 
          ref={scrollContainerRef}
          className={`h-full overflow-y-auto no-scrollbar relative scroll-smooth focus:outline-none ${transformClasses}`}
          style={{ scrollBehavior: 'auto' }} // Disable smooth scroll for JS animation
        >
           {/* Padding for start */}
          <div style={{ height: '50vh' }}></div>

          <div 
            className="mx-auto whitespace-pre-wrap outline-none"
            style={{
              ...textStyle,
              fontSize: `${settings.fontSize}px`,
              lineHeight: settings.lineHeight,
              paddingLeft: `${settings.marginPercentage}%`,
              paddingRight: `${settings.marginPercentage}%`,
              maxWidth: '100%',
              fontFamily: 'sans-serif',
              fontWeight: 700,
            }}
          >
            {script}
          </div>

          {/* Padding for end */}
          <div ref={endRef} style={{ height: '50vh' }}></div>
        </div>
      </div>
    </div>
  );
};