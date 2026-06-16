"use client";
import { useTheme } from '../ThemeContext';

export default function AppearancePage() {
  const { theme: selectedTheme, setTheme, themes } = useTheme();

  const ThemeCard = ({ theme }) => {
    const isSelected = selectedTheme.id === theme.id;
    return (
      <div 
        onClick={() => setTheme(theme)}
        className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all border-2 ${isSelected ? 'border-opacity-100' : 'border-transparent hover:border-gray-200 border-[#eaedf3] border-opacity-100'} bg-white`}
        style={{ borderColor: isSelected ? theme.border : undefined, backgroundColor: isSelected ? theme.bg : 'white' }}
      >
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-inner"
          style={{ backgroundColor: theme.color }}
        >
          {isSelected && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </div>
        <span className="font-semibold text-[#1e2a52]">{theme.name}</span>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-8 md:gap-10">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#1e2a52] m-0 mb-2">Appearance</h2>
        <p className="text-[#828a9a] m-0">Customize how the dashboard looks. Changes are saved automatically.</p>
      </div>

      {/* Theme Selection */}
      <div>
        <h3 className="text-lg font-bold text-[#1e2a52] m-0 mb-1">Theme Colors</h3>
        <p className="text-[#828a9a] text-sm m-0 mb-6">Pick a preset or create your own custom theme.</p>
        
        <div className="mb-8">
          <h4 className="text-xs font-extrabold text-[#828a9a] uppercase tracking-wider mb-4">Single Color</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {themes.singleColor.map(theme => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-extrabold text-[#828a9a] uppercase tracking-wider mb-4">Vision Assistive</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {themes.visionAssistive.map(theme => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </div>
        </div>
      </div>

      {/* Live Preview */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1e2a52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <h3 className="text-lg font-bold text-[#1e2a52] m-0">Live Preview</h3>
        </div>
        <p className="text-[#828a9a] text-sm m-0 mb-6">See how your current selections will look across the interface.</p>
        
        {/* Mock Window */}
        <div className="bg-white rounded-2xl border border-[#eaedf3] shadow-lg overflow-hidden flex flex-col sm:flex-row h-auto sm:h-[260px] w-full">
          {/* Mock Sidebar */}
          <div 
            className="w-full sm:w-[160px] flex-shrink-0 flex flex-row sm:flex-col items-center sm:items-stretch gap-3 p-4 transition-colors duration-300"
            style={{ backgroundColor: selectedTheme.color }}
          >
            {/* Logo area */}
            <div className="w-8 h-8 rounded-xl bg-white/20 mb-3"></div>
            {/* Nav items */}
            <div className="hidden sm:block w-full h-6 rounded bg-white/30"></div>
            <div className="hidden sm:block w-full h-6 rounded bg-white/10"></div>
            <div className="hidden sm:block w-2/3 h-6 rounded bg-white/10"></div>
            
            <div className="w-8 h-8 rounded-full bg-white/20 sm:mt-auto ml-auto sm:ml-0"></div>
          </div>
          
          {/* Mock Main Content */}
          <div className="flex-1 flex flex-col bg-[#f8fafc]">
            {/* Mock Header */}
            <div className="h-12 bg-white border-b border-[#eaedf3] flex items-center px-5">
              <div className="w-48 h-3 rounded-full bg-[#eaedf3]"></div>
            </div>
            
            {/* Mock Body */}
            <div className="p-5 flex flex-col gap-4 flex-1">
              <div className="flex gap-3">
                <div 
                  className="px-4 py-1.5 rounded-md text-white text-xs font-semibold transition-colors duration-300 flex items-center justify-center"
                  style={{ backgroundColor: selectedTheme.color }}
                >
                  Button
                </div>
                <div className="px-4 py-1.5 rounded-md bg-white border border-[#eaedf3] text-[#828a9a] text-xs font-semibold flex items-center justify-center">
                  Cancel
                </div>
              </div>

              {/* Mock Table */}
              <div className="bg-white border border-[#eaedf3] rounded-xl flex-1 p-4 flex flex-col gap-3">
                <div className="w-full flex gap-3 items-center">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedTheme.color }}></div>
                  <div className="flex-1 h-2 rounded-full bg-[#eaedf3]"></div>
                </div>
                <div className="w-full flex gap-3 items-center">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedTheme.color }}></div>
                  <div className="flex-1 h-2 rounded-full bg-[#eaedf3]"></div>
                </div>
                <div className="w-full flex gap-3 items-center">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedTheme.color }}></div>
                  <div className="w-3/4 h-2 rounded-full bg-[#eaedf3]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
