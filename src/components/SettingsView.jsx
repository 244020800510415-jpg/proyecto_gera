import { motion } from 'framer-motion';
import { useState } from 'react';
import { Bell, Moon, Globe, Shield, Info, LogOut, Check } from 'lucide-react';
import { loadSettings, saveSettings, applyTheme } from '../utils/settings';

const VINO = '#9B0C1C';

function Toggle({ checked, onChange, label, desc }) {
  return (
    <div className="theme-settings-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '14px 0' }}>
      <div style={{ flex: 1 }}>
        <p className="theme-settings-label">{label}</p>
        {desc && <p className="theme-settings-desc">{desc}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: '48px', height: '28px', borderRadius: '14px', border: 'none', cursor: 'pointer',
          background: checked ? VINO : 'var(--border)',
          position: 'relative', transition: 'background 0.2s', flexShrink: 0,
        }}
      >
        <span style={{
          position: 'absolute', top: '4px', left: checked ? '24px' : '4px',
          width: '20px', height: '20px', borderRadius: '50%', background: 'white',
          transition: 'left 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
  );
}

export default function SettingsView({ onLogout, ordenDefault, onOrdenDefaultChange }) {
  const [settings, setSettings] = useState(loadSettings);
  const [guardado, setGuardado] = useState(false);

  const updateSetting = (key, value) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    saveSettings(next);
    if (key === 'modoOscuro') applyTheme(value);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {guardado && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="theme-saved-banner"
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 14px', borderRadius: '12px', marginBottom: '16px',
            fontSize: '13px', fontWeight: 600,
          }}
        >
          <Check size={16} /> Cambios guardados
        </motion.div>
      )}

      <div className="theme-settings-card">
        <h3 className="theme-settings-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={18} color={VINO} /> Notificaciones
        </h3>
        <p className="theme-settings-desc" style={{ margin: '0 0 12px' }}>Controla alertas de nuevas películas y encuestas</p>
        <Toggle
          checked={settings.notificaciones}
          onChange={(v) => updateSetting('notificaciones', v)}
          label="Notificaciones push"
          desc="Avisos cuando haya películas o encuestas pendientes"
        />
      </div>

      <div className="theme-settings-card">
        <h3 className="theme-settings-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Moon size={18} color={VINO} /> Apariencia
        </h3>
        <Toggle
          checked={settings.modoOscuro}
          onChange={(v) => updateSetting('modoOscuro', v)}
          label="Modo oscuro"
          desc="Tema oscuro para toda la aplicación"
        />
        <Toggle
          checked={settings.recordarOrden}
          onChange={(v) => updateSetting('recordarOrden', v)}
          label="Recordar orden de películas"
          desc="Mantiene tu última opción del filtro de orden"
        />
      </div>

      <div className="theme-settings-card">
        <h3 className="theme-settings-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Globe size={18} color={VINO} /> Catálogo
        </h3>
        <label className="theme-text-secondary" style={{ fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
          Orden por defecto
        </label>
        <select
          className="theme-select"
          value={ordenDefault}
          onChange={(e) => onOrdenDefaultChange(e.target.value)}
          style={{
            width: '100%', padding: '12px', borderRadius: '12px',
            fontSize: '13px', fontWeight: 600, fontFamily: 'Inter, sans-serif', cursor: 'pointer',
          }}
        >
          <option>Mes asignado: Julio a Diciembre</option>
          <option>Mes asignado: Diciembre a Julio</option>
          <option>Lanzamiento: más reciente</option>
          <option>Lanzamiento: más antiguo</option>
          <option>Nombre: A-Z</option>
          <option>Nombre: Z-A</option>
        </select>
      </div>

      <div className="theme-settings-card">
        <h3 className="theme-settings-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Shield size={18} color={VINO} /> Cuenta
        </h3>
        <p className="theme-text-secondary" style={{ fontSize: '13px', margin: '0 0 12px', lineHeight: 1.5 }}>
          Para cambiar tu contraseña, contacta al administrador de la cineteca escolar.
        </p>
        <button
          type="button"
          onClick={onLogout}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
            background: 'rgba(248,113,113,0.12)', color: '#f87171',
            fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}
        >
          <LogOut size={16} /> Cerrar sesión
        </button>
      </div>

      <div className="theme-settings-card" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '44px', height: '44px', background: 'rgba(155,12,28,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Info size={20} color={VINO} />
          </div>
          <div>
            <p className="theme-settings-label" style={{ fontSize: '14px' }}>CecyCine v1.0</p>
            <p className="theme-settings-desc">Cineteca CECyTE Baja California · 2026</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
