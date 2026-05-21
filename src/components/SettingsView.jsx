import { motion } from 'framer-motion';
import { useState } from 'react';
import { Bell, Moon, Globe, Shield, Info, LogOut, Check } from 'lucide-react';

const VINO = '#9B0C1C';
const CARBON = '#1A1A1A';

const STORAGE_KEY = 'cecycine-settings';

const defaultSettings = {
  notificaciones: true,
  modoOscuro: false,
  recordarOrden: true,
};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

const cardStyle = {
  background: 'white',
  borderRadius: '20px',
  padding: '20px',
  border: '1px solid #f1f1f1',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  marginBottom: '16px',
};

function Toggle({ checked, onChange, label, desc }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid #f3f4f6' }}>
      <div style={{ flex: 1 }}>
        <p style={{ color: CARBON, fontWeight: 600, fontSize: '14px', margin: '0 0 2px' }}>{label}</p>
        {desc && <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0 }}>{desc}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: '48px', height: '28px', borderRadius: '14px', border: 'none', cursor: 'pointer',
          background: checked ? VINO : '#e5e7eb',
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
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#dcfce7', color: '#16a34a', padding: '10px 14px',
            borderRadius: '12px', marginBottom: '16px', fontSize: '13px', fontWeight: 600,
          }}
        >
          <Check size={16} /> Cambios guardados
        </motion.div>
      )}

      <div style={cardStyle}>
        <h3 style={{ color: CARBON, fontWeight: 800, fontSize: '16px', margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={18} color={VINO} /> Notificaciones
        </h3>
        <p style={{ color: '#9ca3af', fontSize: '12px', margin: '0 0 12px' }}>Controla alertas de nuevas películas y encuestas</p>
        <Toggle
          checked={settings.notificaciones}
          onChange={(v) => updateSetting('notificaciones', v)}
          label="Notificaciones push"
          desc="Avisos cuando haya películas o encuestas pendientes"
        />
      </div>

      <div style={cardStyle}>
        <h3 style={{ color: CARBON, fontWeight: 800, fontSize: '16px', margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Moon size={18} color={VINO} /> Apariencia
        </h3>
        <Toggle
          checked={settings.modoOscuro}
          onChange={(v) => updateSetting('modoOscuro', v)}
          label="Modo oscuro"
          desc="Próximamente: tema oscuro para toda la app"
        />
        <Toggle
          checked={settings.recordarOrden}
          onChange={(v) => updateSetting('recordarOrden', v)}
          label="Recordar orden de películas"
          desc="Mantiene tu última opción del filtro de orden"
        />
      </div>

      <div style={cardStyle}>
        <h3 style={{ color: CARBON, fontWeight: 800, fontSize: '16px', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} color={VINO} /> Catálogo
        </h3>
        <label style={{ color: '#6b7280', fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
          Orden por defecto
        </label>
        <select
          value={ordenDefault}
          onChange={(e) => onOrdenDefaultChange(e.target.value)}
          style={{
            width: '100%', padding: '12px', borderRadius: '12px', border: '2px solid #f1f1f1',
            fontSize: '13px', fontWeight: 600, color: '#6b7280', fontFamily: 'Inter, sans-serif',
            background: 'white', cursor: 'pointer',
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

      <div style={cardStyle}>
        <h3 style={{ color: CARBON, fontWeight: 800, fontSize: '16px', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={18} color={VINO} /> Cuenta
        </h3>
        <p style={{ color: '#6b7280', fontSize: '13px', margin: '0 0 12px', lineHeight: 1.5 }}>
          Para cambiar tu contraseña, contacta al administrador de la cineteca escolar.
        </p>
        <button
          type="button"
          onClick={onLogout}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
            background: 'rgba(248,113,113,0.12)', color: '#dc2626',
            fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}
        >
          <LogOut size={16} /> Cerrar sesión
        </button>
      </div>

      <div style={{ ...cardStyle, marginBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '44px', height: '44px', background: 'rgba(155,12,28,0.08)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Info size={20} color={VINO} />
          </div>
          <div>
            <p style={{ color: CARBON, fontWeight: 700, fontSize: '14px', margin: '0 0 2px' }}>CecyCine v1.0</p>
            <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0 }}>Cineteca CECyTE Baja California · 2026</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
