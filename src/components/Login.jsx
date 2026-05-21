import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Eye, EyeOff, ChevronRight, AlertTriangle, Film } from 'lucide-react';
import { MOCK_USER, MATRICULA_INVALIDA, PASSWORD_INVALIDA } from '../data/mockData';

const VINO = '#9B0C1C';
const AMARILLO = '#FCD116';
const CARBON = '#1A1A1A';

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

const features = [
  { emoji: '🎬', title: 'Tu Cineteca Personal', desc: 'Accede al catálogo de películas asignadas para tu semestre.' },
  { emoji: '📋', title: 'Registro de Actividades', desc: 'Lleva tu historial de vistas y completa encuestas de retroalimentación.' },
  { emoji: '🏅', title: 'Seguimiento Académico', desc: 'Monitorea tu avance cinematográfico como Lince CECyTE.' },
];

export default function Login({ onLogin }) {
  const [paso, setPaso] = useState(1);
  const [direccion, setDireccion] = useState(1);
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPass, setMostrarPass] = useState(false);
  const [errorMatricula, setErrorMatricula] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [shakeMatricula, setShakeMatricula] = useState(false);
  const [shakePassword, setShakePassword] = useState(false);

  const dispararShake = (tipo) => {
    if (tipo === 'matricula') { setShakeMatricula(true); setTimeout(() => setShakeMatricula(false), 500); }
    else { setShakePassword(true); setTimeout(() => setShakePassword(false), 500); }
  };

  const handleSiguientePaso1 = () => {
    if (!matricula.trim()) { setErrorMatricula('⚠ Ingresa tu matrícula'); dispararShake('matricula'); return; }
    if (matricula.trim() === MATRICULA_INVALIDA) { setErrorMatricula('⚠ Matrícula no existente'); dispararShake('matricula'); return; }
    setErrorMatricula(''); setDireccion(1); setPaso(2);
  };

  const handleSiguientePaso2 = () => {
    if (password === PASSWORD_INVALIDA) { setErrorPassword('⚠ Contraseña incorrecta'); dispararShake('password'); return; }
    if (!password.trim()) { setErrorPassword('⚠ Ingresa tu contraseña'); dispararShake('password'); return; }
    setErrorPassword(''); onLogin(MOCK_USER);
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.10)', border: '2px solid rgba(255,255,255,0.18)',
    borderRadius: '14px', padding: '13px 16px', color: 'white', fontSize: '14px',
    fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s', boxSizing: 'border-box',
  };

  return (
    <div className="login-wrapper">

      {/* ── PANEL IZQUIERDO (solo desktop) ── */}
      <div className="login-branding">
        <div className="login-branding-decor-1" />
        <div className="login-branding-decor-2" />

        {/* Logo grande */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '48px', position: 'relative', zIndex: 1 }}
        >
          <img src="/logo.jpeg" alt="CecyCine" style={{ width: '120px', height: '120px', objectFit: 'contain', borderRadius: '28px', marginBottom: '20px', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }} />
          <h1 style={{ color: AMARILLO, fontWeight: 900, fontSize: '36px', letterSpacing: '8px', margin: '0 0 6px', textTransform: 'uppercase' }}>CECYCINE</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', letterSpacing: '4px', textTransform: 'uppercase', margin: 0 }}>Cineteca del CECyTE BC</p>
        </motion.div>

        {/* Features */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 1 }}>
          {features.map(({ emoji, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}
            >
              <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.08)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                {emoji}
              </div>
              <div>
                <p style={{ color: 'white', fontWeight: 700, fontSize: '15px', margin: '0 0 4px' }}>{title}</p>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', margin: 0, lineHeight: 1.5 }}>{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px', marginTop: '56px', position: 'relative', zIndex: 1 }}>
          © 2026 CECyTE Baja California · Todos los derechos reservados
        </p>
      </div>

      {/* ── PANEL DERECHO / FORMULARIO ── */}
      <div className="login-form-panel">

        {/* Logo mobile (solo se ve en móvil) */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="login-mobile-logo"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '28px' }}
        >
          <img src="/logo.jpeg" alt="CecyCine Logo" style={{ width: '84px', height: '84px', objectFit: 'contain', borderRadius: '20px', marginBottom: '12px', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }} />
          <h1 style={{ color: AMARILLO, fontWeight: 900, fontSize: '22px', letterSpacing: '6px', textTransform: 'uppercase', margin: 0 }}>HOLA LINCE</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', marginTop: '4px' }}>BIENVENIDO A CECYCINE</p>
        </motion.div>

        {/* Card de formulario */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="login-card"
          style={{ width: '100%' }}
        >
          {/* Header desktop dentro del card */}
          <div style={{ padding: '28px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 style={{ color: 'white', fontWeight: 900, fontSize: '22px', margin: '0 0 4px', textAlign: 'center' }}>
              ¡Hola, Lince! 👋
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', margin: '0 0 20px', textAlign: 'center' }}>
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {/* Indicador pasos */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', paddingBottom: '8px' }}>
            {[1, 2].map((n) => (
              <motion.div key={n}
                animate={{ width: paso === n ? 32 : 8, backgroundColor: paso === n ? AMARILLO : 'rgba(255,255,255,0.25)' }}
                transition={{ duration: 0.3 }}
                style={{ height: '8px', borderRadius: '4px' }}
              />
            ))}
          </div>

          <div style={{ padding: '12px 28px 32px' }}>
            <AnimatePresence mode="wait" custom={direccion}>

              {/* PASO 1 */}
              {paso === 1 && (
                <motion.div key="paso1" custom={direccion} variants={slideVariants}
                  initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                >
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontWeight: 600, textAlign: 'center', marginBottom: '20px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    Paso 1 de 2 · Identificación
                  </p>
                  <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
                    Matrícula
                  </label>
                  <motion.div animate={shakeMatricula ? { x: [0,-8,8,-8,8,0] } : { x: 0 }} transition={{ duration: 0.4 }}>
                    <input id="input-matricula" type="text" value={matricula}
                      onChange={(e) => { setMatricula(e.target.value); setErrorMatricula(''); }}
                      placeholder="244020800511084" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = AMARILLO}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.18)'}
                      onKeyDown={(e) => e.key === 'Enter' && handleSiguientePaso1()}
                    />
                  </motion.div>
                  <AnimatePresence>
                    {errorMatricula && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        style={{ color: AMARILLO, fontSize: '12px', fontWeight: 600, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <AlertTriangle size={13} /> {errorMatricula}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <motion.button id="btn-siguiente-1" onClick={handleSiguientePaso1}
                    whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.02, backgroundColor: '#c01426' }}
                    style={{ marginTop: '20px', width: '100%', background: VINO, color: 'white', fontWeight: 700, borderRadius: '14px', padding: '15px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '15px', fontFamily: 'Inter, sans-serif', boxShadow: '0 8px 24px rgba(155,12,28,0.45)' }}
                  >
                    Siguiente <ChevronRight size={18} />
                  </motion.button>
                </motion.div>
              )}

              {/* PASO 2 */}
              {paso === 2 && (
                <motion.div key="paso2" custom={direccion} variants={slideVariants}
                  initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                >
                  <button onClick={() => { setDireccion(-1); setPaso(1); setErrorPassword(''); }}
                    style={{ color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', marginBottom: '16px', fontFamily: 'Inter, sans-serif', padding: 0 }}
                  >
                    ← Cambiar matrícula
                  </button>
                  <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', display: 'block', marginBottom: '8px' }}>
                    Contraseña
                  </label>
                  <motion.div animate={shakePassword ? { x: [0,-8,8,-8,8,0] } : { x: 0 }} transition={{ duration: 0.4 }} style={{ position: 'relative' }}>
                    <input id="input-password" type={mostrarPass ? 'text' : 'password'} value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrorPassword(''); }}
                      placeholder="••••••••" style={{ ...inputStyle, paddingRight: '48px' }}
                      onFocus={e => e.target.style.borderColor = AMARILLO}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.18)'}
                      onKeyDown={(e) => e.key === 'Enter' && handleSiguientePaso2()}
                    />
                    <button type="button" onClick={() => setMostrarPass(!mostrarPass)}
                      style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)' }}
                    >
                      {mostrarPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </motion.div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={mostrarPass} onChange={() => setMostrarPass(!mostrarPass)} style={{ accentColor: AMARILLO }} />
                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Mostrar contraseña</span>
                  </label>
                  <AnimatePresence>
                    {errorPassword && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        style={{ color: AMARILLO, fontSize: '12px', fontWeight: 600, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <AlertTriangle size={13} /> {errorPassword}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  <motion.button id="btn-siguiente-2" onClick={handleSiguientePaso2}
                    whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.02, backgroundColor: '#c01426' }}
                    style={{ marginTop: '20px', width: '100%', background: VINO, color: 'white', fontWeight: 700, borderRadius: '14px', padding: '15px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '15px', fontFamily: 'Inter, sans-serif', boxShadow: '0 8px 24px rgba(155,12,28,0.45)' }}
                  >
                    Ingresar <ChevronRight size={18} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', marginTop: '24px', textAlign: 'center' }}>
          CECyTE BC · Cineteca Escolar
        </p>
      </div>
    </div>
  );
}
