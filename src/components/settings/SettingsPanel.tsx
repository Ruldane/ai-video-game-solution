'use client';

import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Settings2 } from 'lucide-react';

export interface SettingsValue {
  particleDensity: 'none' | 'low' | 'medium' | 'high';
  spoilerProtection: boolean;
  reducedMotion: 'auto' | 'on' | 'off';
}

const defaultSettings: SettingsValue = {
  particleDensity: 'medium',
  spoilerProtection: true,
  reducedMotion: 'auto',
};

const SettingsContext = createContext<{
  settings: SettingsValue;
  updateSettings: (partial: Partial<SettingsValue>) => void;
}>({ settings: defaultSettings, updateSettings: () => {} });

export function useSettings() {
  return useContext(SettingsContext);
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsValue>(defaultSettings);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('gameguide-settings');
      if (stored) setSettings({ ...defaultSettings, ...JSON.parse(stored) });
    } catch { /* ignore */ }
  }, []);

  const updateSettings = useCallback((partial: Partial<SettingsValue>) => {
    setSettings(prev => {
      const next = { ...prev, ...partial };
      localStorage.setItem('gameguide-settings', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { settings, updateSettings } = useSettings();

  const clearChat = () => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('gameguide-chat-'));
    keys.forEach(k => localStorage.removeItem(k));
    onClose();
  };

  const selectStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 14px',
    background: 'rgba(0,0,0,0.3)',
    color: 'var(--color-text)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '12px',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    outline: 'none',
    cursor: 'pointer',
    transition: 'all 200ms ease',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Settings">
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '24px',
      }}>
        <Settings2 size={18} style={{ color: 'var(--color-accent)' }} />
        <h2 style={{
          margin: 0,
          fontFamily: 'var(--font-heading)',
          color: 'var(--color-text)',
          fontSize: '16px',
          letterSpacing: '1px',
        }}>Settings</h2>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '13px',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          letterSpacing: '0.5px',
        }}>
          Particle Density
        </label>
        <select
          value={settings.particleDensity}
          onChange={e => updateSettings({ particleDensity: e.target.value as SettingsValue['particleDensity'] })}
          style={selectStyle}
        >
          <option value="none">None</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '14px',
          color: 'var(--color-text)',
          cursor: 'pointer',
          fontFamily: 'var(--font-body)',
          fontWeight: 400,
        }}>
          <input
            type="checkbox"
            checked={settings.spoilerProtection}
            onChange={e => updateSettings({ spoilerProtection: e.target.checked })}
            style={{ accentColor: 'var(--color-accent)' }}
          />
          Spoiler Protection
        </label>
      </div>

      <div style={{ marginBottom: '28px' }}>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '13px',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          letterSpacing: '0.5px',
        }}>
          Reduced Motion
        </label>
        <select
          value={settings.reducedMotion}
          onChange={e => updateSettings({ reducedMotion: e.target.value as SettingsValue['reducedMotion'] })}
          style={selectStyle}
        >
          <option value="auto">Auto (system preference)</option>
          <option value="on">On</option>
          <option value="off">Off</option>
        </select>
      </div>

      <Button variant="secondary" onClick={clearChat} style={{ width: '100%' }}>
        Clear All Chat History
      </Button>
    </Modal>
  );
}
