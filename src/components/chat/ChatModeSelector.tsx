import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { ChatMode, CHAT_MODE_CONFIGS } from '../../types/conversation';

interface ChatModeSelectorProps {
  currentMode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
  disabled?: boolean;
}

export function ChatModeSelector({ currentMode, onModeChange, disabled }: ChatModeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentConfig = CHAT_MODE_CONFIGS[currentMode];

  const handleModeSelect = (mode: ChatMode) => {
    onModeChange(mode);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg
          bg-gradient-to-r ${currentConfig.color}
          text-white font-medium shadow-md
          transition-all duration-200
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:scale-105'}
        `}
        title={currentConfig.description}
      >
        <span className="text-lg">{currentConfig.icon}</span>
        <span className="hidden sm:inline">{currentConfig.name}</span>
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown menu */}
          <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-20 animate-fade-in">
            <div className="p-2">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-3 py-2">
                Select Chat Mode
              </div>
              {(Object.keys(CHAT_MODE_CONFIGS) as ChatMode[]).map((mode) => {
                const config = CHAT_MODE_CONFIGS[mode];
                const isSelected = mode === currentMode;

                return (
                  <button
                    key={mode}
                    onClick={() => handleModeSelect(mode)}
                    className={`
                      w-full flex items-start gap-3 px-3 py-3 rounded-lg
                      transition-colors text-left
                      ${isSelected
                        ? 'bg-gradient-to-r ' + config.color + ' text-white'
                        : 'hover:bg-gray-50 text-gray-900'
                      }
                    `}
                  >
                    <span className="text-xl flex-shrink-0">{config.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">
                          {config.name}
                        </span>
                        {isSelected && (
                          <Check size={14} className="flex-shrink-0" />
                        )}
                      </div>
                      <p className={`text-xs mt-0.5 ${isSelected ? 'text-white/90' : 'text-gray-500'}`}>
                        {config.description}
                      </p>
                      <div className={`flex gap-2 mt-2 text-xs ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                        <span>Temp: {config.temperature}</span>
                        <span>•</span>
                        <span>Max: {config.maxTokens}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer tip */}
            <div className="bg-gray-50 px-3 py-2 border-t border-gray-200">
              <p className="text-xs text-gray-600">
                Different modes optimize for specific tasks with tailored system prompts and parameters.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
