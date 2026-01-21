import React from 'react';
import { PrompterSettings } from '../types';
import { Icon } from './Icon';

interface ControlPanelProps {
  settings: PrompterSettings;
  onUpdateSettings: (newSettings: Partial<PrompterSettings>) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  isEditorOpen: boolean;
  onToggleEditor: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  onUpdateSettings,
  isPlaying,
  onTogglePlay,
  onReset,
  isEditorOpen,
  onToggleEditor,
}) => {
  
  const handleChange = (key: keyof PrompterSettings, value: any) => {
    onUpdateSettings({ [key]: value });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-950/90 backdrop-blur-md border-t border-slate-800 p-4 z-50 transition-transform duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Playback Controls */}
        <div className="flex items-center gap-4">
           <button
            onClick={onToggleEditor}
            className={`p-2 rounded-lg transition-colors ${isEditorOpen ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
            title="에디터 열기/닫기"
          >
            <Icon name="Edit" size={20} />
          </button>

          <button
            onClick={onTogglePlay}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all shadow-lg ${
              isPlaying 
                ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50' 
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/20'
            }`}
          >
            <Icon name={isPlaying ? 'Pause' : 'Play'} size={20} fill="currentColor" />
            {isPlaying ? '일시정지' : '재생'}
          </button>

          <button
            onClick={onReset}
            className="p-2 text-slate-400 hover:text-white transition-colors hover:bg-slate-800 rounded-lg"
            title="스크롤 초기화"
          >
             <Icon name="Reset" size={20} />
          </button>
        </div>

        {/* Sliders */}
        <div className="flex-1 w-full grid grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          
          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>속도</span>
              <span>{settings.scrollSpeed}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={settings.scrollSpeed}
              onChange={(e) => handleChange('scrollSpeed', Number(e.target.value))}
              className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>글자 크기</span>
              <span>{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="24"
              max="128"
              step="4"
              value={settings.fontSize}
              onChange={(e) => handleChange('fontSize', Number(e.target.value))}
              className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
          
           <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>여백</span>
              <span>{settings.marginPercentage}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={settings.marginPercentage}
              onChange={(e) => handleChange('marginPercentage', Number(e.target.value))}
              className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>투명도</span>
              <span>{Math.round(settings.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={settings.opacity}
              onChange={(e) => handleChange('opacity', Number(e.target.value))}
              className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

        </div>

        {/* Toggles */}
        <div className="flex items-center gap-2">
           <button
            onClick={() => handleChange('isMirroredX', !settings.isMirroredX)}
            className={`p-2 rounded-lg transition-colors ${settings.isMirroredX ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
            title="좌우 반전 (빔 스플리터용)"
          >
            <Icon name="FlipX" size={18} />
          </button>
           <button
            onClick={() => handleChange('isMirroredY', !settings.isMirroredY)}
            className={`p-2 rounded-lg transition-colors ${settings.isMirroredY ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
            title="상하 반전"
          >
            <Icon name="FlipY" size={18} />
          </button>
          
          <div className="w-px h-8 bg-slate-800 mx-2"></div>

          <button
            onClick={() => handleChange('chromaKeyMode', !settings.chromaKeyMode)}
            className={`p-2 rounded-lg transition-colors border ${settings.chromaKeyMode ? 'bg-green-600 border-green-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'}`}
            title="OBS 크로마키 모드 (그린 스크린)"
          >
            <Icon name="Monitor" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};