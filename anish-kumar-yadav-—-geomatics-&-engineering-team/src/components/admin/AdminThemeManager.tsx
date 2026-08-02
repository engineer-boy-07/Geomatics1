import React, { useState } from 'react';
import { Palette, Eye, EyeOff, Save, Sparkles, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AccentColor, BgColor, HeadingFont, BodyFont, AnimationIntensity } from '../../types';

export const AdminThemeManager: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();

  const [themeState, setThemeState] = useState({
    theme_accent_color: settings.theme_accent_color || 'cyan',
    theme_bg_color: settings.theme_bg_color || 'navy',
    heading_font: settings.heading_font || 'Space Grotesk',
    body_font: settings.body_font || 'Inter',
    animation_intensity: settings.animation_intensity || 'normal',
    section_visibility: { ...settings.section_visibility },
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(themeState);
  };

  const toggleSection = (key: keyof typeof themeState.section_visibility) => {
    setThemeState({
      ...themeState,
      section_visibility: {
        ...themeState.section_visibility,
        [key]: !themeState.section_visibility[key],
      },
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Theme & Fonts Customization</h2>
          <p className="text-xs text-slate-400">Customize accent highlights, typography fonts, animations, and section visibility.</p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Theme Config</span>
        </button>
      </div>

      {/* Section Visibility Toggles */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white font-heading flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400" />
          <span>Public Website Section Visibility Toggles</span>
        </h3>
        <p className="text-xs text-slate-400">Toggle sections ON/OFF dynamically on the public landing page.</p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
          {[
            { key: 'about', label: 'About Section' },
            { key: 'vision', label: 'My Vision Section' },
            { key: 'team', label: 'Team Members Section' },
            { key: 'resources', label: 'Resources Section' },
            { key: 'contact', label: 'Contact Section' },
          ].map((sec) => {
            const isVisible = themeState.section_visibility[sec.key as keyof typeof themeState.section_visibility] !== false;
            return (
              <button
                type="button"
                key={sec.key}
                onClick={() => toggleSection(sec.key as any)}
                className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                  isVisible
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <span>{sec.label}</span>
                {isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fonts & Animation Controls */}
      <div className="grid md:grid-cols-2 gap-6 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Heading Font</label>
          <select
            value={themeState.heading_font}
            onChange={(e) => setThemeState({ ...themeState, heading_font: e.target.value as HeadingFont })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="Space Grotesk">Space Grotesk (Geomatics Modern)</option>
            <option value="Poppins">Poppins (Clean Display)</option>
            <option value="Manrope">Manrope (Technical Sans)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Body Font</label>
          <select
            value={themeState.body_font}
            onChange={(e) => setThemeState({ ...themeState, body_font: e.target.value as BodyFont })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="Inter">Inter (Highly Readable)</option>
            <option value="Poppins">Poppins (Soft Geometric)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Animation Intensity</label>
          <select
            value={themeState.animation_intensity}
            onChange={(e) => setThemeState({ ...themeState, animation_intensity: e.target.value as AnimationIntensity })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
          >
            <option value="normal">Normal (Smooth reveal animations)</option>
            <option value="gentle">Gentle (Subtle transitions)</option>
            <option value="high">High Motion (Dynamic particles)</option>
            <option value="off">Off (Reduced Motion)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
      >
        <Save className="w-4 h-4" />
        <span>Save Theme Settings</span>
      </button>

    </form>
  );
};
