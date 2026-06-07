import React from 'react';
import { Settings, Role, ArgumentDepth, ToneStyle, FocusAreaOptions } from '../types';
import { ALL_ROLES, ALL_ARGUMENT_DEPTHS, ALL_FOCUS_AREAS, ALL_TONE_STYLES } from '../constants';
import Tooltip from './Tooltip'; 

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400 inline-block ml-1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
);


interface SettingsPanelProps {
  settings: Settings;
  onSettingsChange: <K extends keyof Settings,>(key: K, value: Settings[K]) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange }) => {
  const handleFocusAreaChange = (area: FocusAreaOptions) => {
    const newFocusAreas = settings.focusAreas.includes(area)
      ? settings.focusAreas.filter(a => a !== area)
      : [...settings.focusAreas, area];
    onSettingsChange('focusAreas', newFocusAreas);
  };

  const selectBaseClasses = "mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm py-2 px-3";
  const selectContrastClasses = "bg-white text-slate-900"; // Ensure light background and dark text

  return (
    <div className="space-y-6">
      {/* Role Selection */}
      <div>
        <label htmlFor="role" className="block text-sm font-medium leading-6 text-slate-700">
          Your Role
          <Tooltip text="Select whether you are representing the Plaintiff or Defendant. This guides the AI in framing arguments from your perspective.">
            <InfoIcon />
          </Tooltip>
        </label>
        <select
          id="role"
          name="role"
          value={settings.selectedRole}
          onChange={(e) => onSettingsChange('selectedRole', e.target.value as Role)}
          className={`${selectBaseClasses} ${selectContrastClasses}`}
        >
          {ALL_ROLES.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </div>

      {/* Argument Depth */}
      <div>
        <label htmlFor="argumentDepth" className="block text-sm font-medium leading-6 text-slate-700">
          Argument Depth
           <Tooltip text="Controls the level of detail and complexity. 'Basic' for high-level summaries, 'Intermediate' for detailed points, 'Advanced' for in-depth analysis.">
            <InfoIcon />
          </Tooltip>
        </label>
        <select
          id="argumentDepth"
          name="argumentDepth"
          value={settings.argumentDepth}
          onChange={(e) => onSettingsChange('argumentDepth', e.target.value as ArgumentDepth)}
          className={`${selectBaseClasses} ${selectContrastClasses}`}
        >
          {ALL_ARGUMENT_DEPTHS.map(depth => (
            <option key={depth} value={depth}>{depth}</option>
          ))}
        </select>
      </div>

      {/* Tone/Style */}
      <div>
        <label htmlFor="toneStyle" className="block text-sm font-medium leading-6 text-slate-700">
          Argumentative Tone
          <Tooltip text="Adjusts the style of the generated arguments (e.g., Aggressive, Conservative, Balanced).">
            <InfoIcon />
          </Tooltip>
        </label>
        <select
          id="toneStyle"
          name="toneStyle"
          value={settings.toneStyle}
          onChange={(e) => onSettingsChange('toneStyle', e.target.value as ToneStyle)}
          className={`${selectBaseClasses} ${selectContrastClasses}`}
        >
          {ALL_TONE_STYLES.map(tone => (
            <option key={tone} value={tone}>{tone}</option>
          ))}
        </select>
      </div>
      
      {/* Focus Areas */}
      <div>
        <span className="block text-sm font-medium leading-6 text-slate-700">
            Focus Areas (Optional)
            <Tooltip text="Prioritize specific legal areas or claims. The AI will concentrate more on these if selected.">
                <InfoIcon />
            </Tooltip>
        </span>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
          {ALL_FOCUS_AREAS.map(area => (
            <div key={area} className="relative flex items-start">
              <div className="flex h-6 items-center">
                <input
                  id={`focus-${area.replace(/\s+/g, '-')}`}
                  name={`focus-${area.replace(/\s+/g, '-')}`}
                  type="checkbox"
                  checked={settings.focusAreas.includes(area)}
                  onChange={() => handleFocusAreaChange(area)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                />
              </div>
              <div className="ml-3 text-sm leading-6">
                <label htmlFor={`focus-${area.replace(/\s+/g, '-')}`} className="font-medium text-slate-700 cursor-pointer">
                  {area}
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Citation Requirements */}
      <div className="relative flex items-start">
        <div className="flex h-6 items-center">
          <input
            id="requireCitations"
            name="requireCitations"
            type="checkbox"
            checked={settings.requireCitations}
            onChange={(e) => onSettingsChange('requireCitations', e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-sky-600 focus:ring-sky-600"
          />
        </div>
        <div className="ml-3 text-sm leading-6">
          <label htmlFor="requireCitations" className="font-medium text-slate-700">
            Request Citations
            <Tooltip text="If checked, the AI will attempt to reference document sections or page numbers if discernible from the provided text.">
                <InfoIcon />
            </Tooltip>
          </label>
          <p className="text-xs text-slate-500">AI will attempt page/section references if possible.</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;