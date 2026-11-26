import React from 'react';
import { Volume2, VolumeX, Globe } from 'lucide-react';
import { AppLanguage, SceneId } from '../types';
import { audioManager } from '../utils/audio';
import { selectText } from '../utils/i18n';

interface LanguageHeaderProps {
  language: AppLanguage;
  setLanguage: (val: AppLanguage) => void;
  isMuted: boolean;
  setIsMuted: (val: boolean) => void;
  currentScene: SceneId;
  setCurrentScene: (scene: SceneId) => void;
  sceneOrder: SceneId[];
  sceneNames: Record<SceneId, { cn: string; en: string }>;
  isDarkOverride?: boolean;
}

const LANGUAGE_OPTIONS: Array<{ value: AppLanguage; shortLabel: string; title: string }> = [
  { value: 'zh-CN', shortLabel: '简', title: '简体中文' },
  { value: 'zh-TW', shortLabel: '繁', title: '繁體中文' },
  { value: 'en', shortLabel: 'EN', title: 'English' }
];

export const LanguageHeader: React.FC<LanguageHeaderProps> = ({
  language,
  setLanguage,
  isMuted,
  setIsMuted,
  currentScene,
  setCurrentScene,
  sceneOrder,
  sceneNames,
  isDarkOverride = false
}) => {
  const [isMenuHovered, setIsMenuHovered] = React.useState(false);
  const [hoveredScene, setHoveredScene] = React.useState<string | null>(null);

  const toggleMute = () => {
    const nextMuted = audioManager.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      audioManager.playClick();
    }
  };

  const handleLanguageSelect = (nextLang: AppLanguage) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    audioManager.playWaterDrop();
  };

  const handleSceneJump = (sceneId: SceneId) => {
    setCurrentScene(sceneId);
    audioManager.playUI2();
  };

  const isDarkScene = currentScene === 'wisdom_tooth' || currentScene === 'scale_girl' || isDarkOverride;

  return (
    <header 
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-2.5 backdrop-blur-md transition-all duration-500" 
      id="header_nav" 
      style={{ 
        backgroundColor: isDarkScene ? 'rgba(0, 0, 0, 0.65)' : 'rgba(203, 240, 237, 0.35)', 
        borderBottom: isDarkScene ? '1.1px solid rgba(255, 255, 255, 0.08)' : '1.1px solid rgba(203, 240, 237, 0.2)',
        boxShadow: isDarkScene ? '0 2px 10px -4px rgba(0,0,0,0.5)' : '0 2px 10px -4px rgba(0,0,0,0.06)'
      }}
    >
      {/* Brand Title with Menu Return Button */}
      <div 
        className="flex items-center space-x-3 cursor-pointer group h-10 select-none relative z-10"
        onClick={() => handleSceneJump('menu')}
        onMouseEnter={() => setIsMenuHovered(true)}
        onMouseLeave={() => setIsMenuHovered(false)}
        title={selectText(language, "返回主菜单", "Return to Menu")}
      >
        <div className="w-20 h-20 md:w-24 md:h-24 relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shrink-0 -mb-8 md:-mb-10 translate-y-1 -ml-5 md:-ml-8 pointer-events-none">
          <img 
            src={isMenuHovered ? "/src/assets/UI/menu-hover.png" : "/src/assets/UI/menu.png"} 
            alt="Menu" 
            className="w-full h-full object-contain select-none filter drop-shadow-md pointer-events-auto"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className={`text-[10px] md:text-xs font-mono font-black tracking-widest leading-none block uppercase ${isDarkScene ? 'text-stone-200' : 'text-stone-850'}`}>
            WUHUANXING
          </span>
          <span className={`text-[9px] font-mono tracking-wider uppercase hidden sm:block mt-1 ${isDarkScene ? 'text-stone-400' : 'text-stone-500'}`}>
            {selectText(language, '/ 个人作品集网站', '/ PERSONAL PORTFOLIO')}
          </span>
        </div>
      </div>

      {/* Chapters Navigator redesigned with custom menubar UI assets */}
      <nav className="hidden md:flex items-center space-x-2.5 lg:space-x-3.5 max-w-2xl">
        {sceneOrder.map((sceneId) => {
          const isActive = currentScene === sceneId;
          const isHovered = hoveredScene === sceneId;
          const name = sceneNames[sceneId];
          const localizedName = selectText(language, name.cn, name.en);

          const frameImg = isHovered 
            ? "/src/assets/UI/menubar-hover.png" 
            : (isActive ? "/src/assets/UI/menubar-chosen.png" : null);

          return (
            <button
              key={sceneId}
              onClick={() => handleSceneJump(sceneId)}
              onMouseEnter={() => setHoveredScene(sceneId)}
              onMouseLeave={() => setHoveredScene(null)}
              className="group relative text-[11px] md:text-xs font-serif font-bold tracking-wider px-3.5 md:px-4 py-1.5 md:py-2 cursor-pointer flex items-center justify-center transition-all duration-200 whitespace-nowrap"
              style={{
                color: isActive 
                  ? '#ffffff' 
                  : (isHovered 
                    ? (isDarkScene ? '#ffffff' : '#1c1916') 
                    : (isDarkScene ? 'rgba(255, 255, 255, 0.65)' : 'rgba(28, 25, 22, 0.55)')),
              }}
              title={localizedName}
            >
              {frameImg && (
                <img 
                  src={frameImg} 
                  alt="Tab frame" 
                  className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none filter drop-shadow-sm transform scale-[1.2]"
                  referrerPolicy="no-referrer"
                />
              )}
              <span className="relative z-10 px-1 whitespace-nowrap drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]">
                {localizedName}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Utility Actions in Ink Style */}
      <div className="flex items-center space-x-2">
        {/* Language switcher (Simplified Chinese / Traditional Chinese / English) */}
        <div
          role="group"
          aria-label={selectText(language, "语言切换", "Language switcher")}
          className="px-1.5 py-0.5 rounded transition-all font-mono text-[9px] font-bold flex items-center space-x-1 border"
          style={{
            backgroundColor: isDarkScene ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.65)',
            borderColor: isDarkScene ? 'rgba(255, 255, 255, 0.2)' : 'rgba(28, 25, 22, 0.12)',
            color: isDarkScene ? '#f5f5f4' : '#1c1916'
          }}
        >
          <Globe size={11} className={`mr-0.5 shrink-0 ${isDarkScene ? "text-stone-300" : "text-stone-600"}`} />
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = language === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleLanguageSelect(option.value)}
                title={option.title}
                aria-pressed={isSelected}
                className={`px-1.5 py-0.5 rounded-[2px] transition-all cursor-pointer leading-none ${
                  isSelected
                    ? isDarkScene
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'bg-stone-900 text-white shadow-xs'
                    : isDarkScene
                      ? 'text-stone-300 hover:text-white hover:bg-white/10'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-900/5'
                }`}
              >
                {option.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Mute switcher */}
        <button
          onClick={toggleMute}
          className="p-1.5 rounded transition-all flex items-center justify-center cursor-pointer border"
          style={{
            backgroundColor: isDarkScene ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.65)',
            borderColor: isDarkScene ? 'rgba(255, 255, 255, 0.2)' : 'rgba(28, 25, 22, 0.12)',
            color: isDarkScene ? '#f5f5f4' : '#1c1916'
          }}
          title={
            isMuted
              ? selectText(language, "取消静音", "Unmute Ambient sound")
              : selectText(language, "静音", "Mute Sound")
          }
        >
          {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
        </button>
      </div>
    </header>
  );
};
