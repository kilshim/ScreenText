import React, { useState, useEffect, useCallback } from 'react';
import { ScriptEditor } from './components/ScriptEditor';
import { TeleprompterView } from './components/TeleprompterView';
import { PrompterSettings, DEFAULT_SETTINGS, DEFAULT_SCRIPT } from './types';
import { Icon } from './components/Icon';
import { ResizableWrapper } from './components/ResizableWrapper';

function App() {
  const [script, setScript] = useState<string>(DEFAULT_SCRIPT);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(true); // Start with settings open
  const [settings, setSettings] = useState<PrompterSettings>(DEFAULT_SETTINGS);
  const [resetKey, setResetKey] = useState(0);

  const handleUpdateSettings = (newSettings: Partial<PrompterSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleResetScroll = useCallback(() => {
    setIsPlaying(false);
    setResetKey(prev => prev + 1);
  }, []);
  
  const handleClearScript = () => {
      // Remove confirm dialog to ensure it works in all environments (OBS, etc)
      setScript('');
  };
  
  const handleLoadDefaultScript = () => {
      setScript(DEFAULT_SCRIPT);
  };
  
  const handleResetSettings = () => {
      setSettings(DEFAULT_SETTINGS);
  };

  const handleTogglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const handleCloseSettings = () => {
    setIsSettingsOpen(false);
  }

  const handleOpenSettings = () => {
    setIsSettingsOpen(true);
    setIsPlaying(false); // Pause when opening settings
  }
  
  const handlePlayFromSettings = () => {
      setIsSettingsOpen(false);
      setIsPlaying(true);
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSettingsOpen && (document.activeElement?.tagName === 'TEXTAREA' || document.activeElement?.tagName === 'INPUT')) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          if (!isSettingsOpen) {
            handleTogglePlay();
          } else {
             handlePlayFromSettings();
          }
          break;
        case 'Escape':
          e.preventDefault();
          handleResetScroll();
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSettings(prev => ({ 
            ...prev, 
            scrollSpeed: Math.min(prev.scrollSpeed + 0.5, 10) 
          }));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSettings(prev => ({ 
            ...prev, 
            scrollSpeed: Math.max(prev.scrollSpeed - 0.5, 0) 
          }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTogglePlay, handleResetScroll, isSettingsOpen]);

  return (
    <ResizableWrapper>
        {/* Removed bg-black to allow transparency control from TeleprompterView */}
        <div className="relative w-full h-full overflow-hidden select-none bg-transparent">
        
        {/* 1. Main Prompter View */}
        <div className="absolute inset-0 z-0">
            <TeleprompterView 
            key={resetKey}
            script={script}
            settings={settings}
            isPlaying={isPlaying}
            onReset={handleResetScroll}
            />
        </div>

        {/* 2. Floating Action Controls (Visible when settings closed) */}
        {!isSettingsOpen && (
            <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center items-center gap-6 px-4 animate-in fade-in duration-500">
            
            {/* Settings Button */}
            <button
                onClick={handleOpenSettings}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all shadow-lg"
            >
                <Icon name="Settings" size={20} />
            </button>

            {/* Play/Pause Button (Main) */}
            <button
                onClick={handleTogglePlay}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-all ${
                isPlaying 
                    ? 'bg-rose-500 text-white border-2 border-rose-400' 
                    : 'bg-indigo-600 text-white border-2 border-indigo-400'
                }`}
            >
                <Icon name={isPlaying ? "Pause" : "Play"} size={28} fill="currentColor" className="ml-0.5" />
            </button>

            {/* Reset Button */}
            <button
                onClick={handleResetScroll}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/60 active:scale-95 transition-all shadow-lg"
            >
                <Icon name="Reset" size={20} />
            </button>

            </div>
        )}

        {/* 3. Settings/Editor Overlay */}
        <ScriptEditor 
            value={script} 
            onChange={setScript} 
            isHidden={!isSettingsOpen}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetScroll={handleResetScroll}
            onClearScript={handleClearScript}
            onLoadDefaultScript={handleLoadDefaultScript}
            onResetSettings={handleResetSettings}
            onClose={handleCloseSettings}
            onPlayAction={handlePlayFromSettings}
        />
        
        {/* Helper Overlay for Chroma Key */}
        {!isPlaying && !isSettingsOpen && settings.chromaKeyMode && (
            <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none z-20">
                <div className="bg-black/70 backdrop-blur-md text-green-400 border border-green-500/30 px-3 py-1.5 rounded-full text-xs shadow-lg flex items-center gap-1.5">
                    <Icon name="Monitor" size={12} />
                    <span className="font-semibold">OBS 크로마키 대기중</span>
                </div>
            </div>
        )}
        </div>
    </ResizableWrapper>
  );
}

export default App;