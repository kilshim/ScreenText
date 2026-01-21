import React, { useRef } from 'react';
import { Icon } from './Icon';
import { PrompterSettings } from '../types';

interface ScriptEditorProps {
  value: string;
  onChange: (value: string) => void;
  isHidden: boolean;
  settings: PrompterSettings;
  onUpdateSettings: (newSettings: Partial<PrompterSettings>) => void;
  onResetScroll: () => void;
  onClearScript: () => void;
  onLoadDefaultScript: () => void;
  onResetSettings: () => void;
  onClose: () => void;
  onPlayAction: () => void;
}

export const ScriptEditor: React.FC<ScriptEditorProps> = ({ 
  value, 
  onChange, 
  isHidden,
  settings,
  onUpdateSettings,
  onResetScroll,
  onClearScript,
  onLoadDefaultScript,
  onResetSettings,
  onClose,
  onPlayAction
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  if (isHidden) return null;

  const handleChange = (key: keyof PrompterSettings, value: any) => {
    onUpdateSettings({ [key]: value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === 'string') {
          onChange(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="absolute inset-0 bg-[#181825] z-50 flex flex-col h-full animate-in slide-in-from-bottom duration-300">
      
      {/* Header */}
      <div className="px-5 py-3 border-b border-white/5 bg-[#181825] flex items-center justify-between sticky top-0 z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Icon name="Settings" className="text-white" size={18} />
          </div>
          <div>
            <h1 className="text-slate-100 font-bold text-lg tracking-wide">설정 및 대본</h1>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
        >
          <Icon name="X" size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-5 flex flex-col gap-6 pb-52 max-w-4xl mx-auto w-full">
        
        {/* Editor Card */}
        <div className="flex flex-col gap-2 flex-1 min-h-[300px]">
            <div className="flex justify-between items-end">
                 <label className="text-slate-400 text-sm font-medium ml-1">대본 입력</label>
                 <span className="text-[10px] text-slate-600 font-mono mb-1">{value.length}자</span>
            </div>
            <div className="bg-[#212130] rounded-2xl p-1 shadow-inner border border-white/5 flex flex-col flex-1 relative group">
              <textarea
                ref={textareaRef}
                className="flex-1 w-full h-full bg-transparent text-slate-300 p-4 resize-none focus:outline-none font-mono text-sm leading-relaxed placeholder-slate-600 no-scrollbar min-h-[200px]"
                placeholder="여기에 대본을 입력하거나 텍스트 파일을 업로드하세요..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                spellCheck={false}
              />
            </div>
        </div>

        {/* Settings Panel */}
        <div className="flex flex-col gap-6 bg-[#212130]/50 p-4 rounded-2xl border border-white/5">
          <h3 className="text-slate-200 font-semibold text-sm">화면 설정</h3>

          {/* Font Size */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-xs font-medium">글자 크기</span>
              <span className="text-indigo-400 text-xs font-bold">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="200"
              step="2"
              value={settings.fontSize}
              onChange={(e) => handleChange('fontSize', Number(e.target.value))}
              className="w-full h-2 bg-[#0b0c15] rounded-full appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Scroll Speed */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-xs font-medium">스크롤 속도</span>
              <span className="text-indigo-400 text-xs font-bold">{settings.scrollSpeed.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={settings.scrollSpeed}
              onChange={(e) => handleChange('scrollSpeed', Number(e.target.value))}
              className="w-full h-2 bg-[#0b0c15] rounded-full appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Opacity */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-xs font-medium">배경 투명도 / 틴트</span>
              <span className="text-indigo-400 text-xs font-bold">{Math.round(settings.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.opacity}
              onChange={(e) => handleChange('opacity', Number(e.target.value))}
              className="w-full h-2 bg-[#0b0c15] rounded-full appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
          
          {/* Colors */}
          <div className="flex gap-4">
             <div className="flex-1 flex flex-col gap-2">
                 <span className="text-slate-400 text-xs font-medium">글자 색상</span>
                 <div className="flex items-center gap-2">
                     <div 
                        className="w-full h-10 rounded-lg border border-white/10 shadow-sm relative overflow-hidden cursor-pointer"
                        style={{ backgroundColor: settings.textColor }}
                     >
                        <input 
                            type="color" 
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            value={settings.textColor}
                            onChange={(e) => handleChange('textColor', e.target.value)}
                        />
                     </div>
                 </div>
             </div>
             <div className="flex-1 flex flex-col gap-2">
                 <span className="text-slate-400 text-xs font-medium">배경 색상</span>
                 <div className="flex items-center gap-2">
                     <div 
                        className="w-full h-10 rounded-lg border border-white/10 shadow-sm relative overflow-hidden cursor-pointer"
                        style={{ backgroundColor: settings.bgColor }}
                     >
                         <input 
                            type="color" 
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            value={settings.bgColor}
                            onChange={(e) => handleChange('bgColor', e.target.value)}
                        />
                     </div>
                 </div>
             </div>
          </div>
          
           {/* Alignment / Mirror Row */}
           <div className="grid grid-cols-3 gap-3 mt-2">
             <button
                onClick={() => handleChange('chromaKeyMode', !settings.chromaKeyMode)}
                className={`py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors border border-white/5 ${
                settings.chromaKeyMode 
                ? 'bg-green-600 text-white' 
                : 'bg-[#2a2a3c] text-slate-400 hover:text-green-400'
                }`}
            >
                <Icon name="Monitor" size={16} />
                OBS 모드
            </button>
            <button
                onClick={() => handleChange('isMirroredX', !settings.isMirroredX)}
                className={`py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors border border-white/5 ${
                    settings.isMirroredX ? 'bg-indigo-600 text-white' : 'bg-[#2a2a3c] text-slate-400'
                }`}
            >
                <Icon name="FlipX" size={16} />
                좌우 반전
            </button>
            <button
                onClick={() => handleChange('isMirroredY', !settings.isMirroredY)}
                className={`py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors border border-white/5 ${
                    settings.isMirroredY ? 'bg-indigo-600 text-white' : 'bg-[#2a2a3c] text-slate-400'
                }`}
            >
                <Icon name="FlipY" size={16} />
                상하 반전
            </button>
            </div>
        </div>

        {/* Credit Link */}
        <div className="flex justify-center mt-2">
            <a 
                href="https://xn--design-hl6wo12cquiba7767a.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-600 text-[11px] hover:text-indigo-400 transition-colors opacity-70 hover:opacity-100"
            >
                떨림과울림Design.com
            </a>
        </div>
        
        <div className="h-4"></div>
      </div>
      
      {/* Fixed Footer Control Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#181825] border-t border-white/5 z-30 flex flex-col shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
         <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-4">
            
            {/* Action Buttons Row */}
            <div className="grid grid-cols-4 gap-3">
              {/* File Upload */}
              <button
                onClick={triggerFileUpload}
                className="col-span-1 h-12 bg-[#2a2a3c] text-slate-400 hover:text-indigo-400 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors border border-white/5 active:scale-95"
              >
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept=".txt" 
                    onChange={handleFileUpload}
                />
                <Icon name="Upload" size={16} />
                <span className="text-[10px]">파일 열기</span>
              </button>

              {/* Load Default */}
              <button
                onClick={onLoadDefaultScript}
                className="col-span-1 h-12 bg-[#2a2a3c] text-slate-400 hover:text-indigo-300 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors border border-white/5 active:scale-95"
              >
                <Icon name="Folder" size={16} />
                <span className="text-[10px]">샘플</span>
              </button>

              {/* Reset Settings */}
              <button
                onClick={onResetSettings}
                className="col-span-1 h-12 bg-[#2a2a3c] text-slate-400 hover:text-white rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors border border-white/5 active:scale-95"
              >
                <Icon name="Reset" size={16} />
                <span className="text-[10px]">설정 초기화</span>
              </button>

              {/* Clear Script */}
              <button
                onClick={onClearScript}
                className="col-span-1 h-12 bg-[#2a2a3c] text-slate-400 hover:text-red-400 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors border border-white/5 active:scale-95"
              >
                <Icon name="Trash" size={16} />
                <span className="text-[10px]">지우기</span>
              </button>
            </div>

            {/* Play Button */}
            <button
              onClick={onPlayAction}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-900/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Icon name="Play" fill="currentColor" />
              재생 및 닫기
            </button>
         </div>
      </div>

    </div>
  );
};