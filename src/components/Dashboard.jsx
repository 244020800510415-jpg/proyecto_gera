import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Search, ChevronDown, Film, History, LogOut, Home, Settings, User, Bell } from 'lucide-react';
import MovieCard from './MovieCard';
import ProfileView from './ProfileView';
import SettingsView from './SettingsView';
import { PELICULAS_PENDIENTES, PELICULAS_VISTAS, GENEROS, ORDENES } from '../data/mockData';

const VINO = '#9B0C1C';
const AMARILLO = '#FCD116';
const CARBON = '#1A1A1A';

const tabVariants = {
  enter: (dir) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
  exit: (dir) => ({ x: dir > 0 ? -40 : 40, opacity: 0, transition: { duration: 0.2 } }),
};

const navItems = [
  { icon: Home, label: 'Inicio' },
  { icon: Film, label: 'Mis Películas' },
  { icon: History, label: 'Historial' },
  { icon: User, label: 'Mi Perfil' },
  { icon: Settings, label: 'Configuración' },
];

const TITULOS_NAV = {
  Inicio: '🎬 Películas Pendientes',
  'Mis Películas': '🎬 Mis Películas',
  Historial: '📖 Historial de Vistas',
  'Mi Perfil': '👤 Mi Perfil',
  Configuración: '⚙️ Configuración',
};

export default function Dashboard({ usuario, onLogout }) {
  const [tabActiva, setTabActiva] = useState('pendientes');
  const [tabDir, setTabDir] = useState(1);
  const [busqueda, setBusqueda] = useState('');
  const [generoSelec, setGeneroSelec] = useState('Todos los géneros');
  const [ordenSelec, setOrdenSelec] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('cecycine-settings'));
      if (saved?.recordarOrden && saved?.ordenDefault) return saved.ordenDefault;
    } catch { /* ignore */ }
    return 'Mes asignado: Julio a Diciembre';
  });
  const [navActivo, setNavActivo] = useState('Inicio');

  const esVistaPeliculas = ['Inicio', 'Mis Películas', 'Historial'].includes(navActivo);

  const cambiarNav = (label) => {
    setNavActivo(label);
    if (label === 'Historial') setTabActiva('historial');
    else if (label === 'Mis Películas' || label === 'Inicio') setTabActiva('pendientes');
    setBusqueda('');
  };

  const handleOrdenDefaultChange = (orden) => {
    setOrdenSelec(orden);
    try {
      const raw = localStorage.getItem('cecycine-settings');
      const prev = raw ? JSON.parse(raw) : {};
      localStorage.setItem('cecycine-settings', JSON.stringify({ ...prev, ordenDefault: orden }));
    } catch { /* ignore */ }
  };

  const cambiarTab = (tab) => {
    if (tab === tabActiva) return;
    setTabDir(tab === 'pendientes' ? -1 : 1);
    setTabActiva(tab);
    setBusqueda('');
    if (navActivo !== 'Historial' && tab === 'historial') setNavActivo('Historial');
    if (navActivo !== 'Mis Películas' && navActivo !== 'Inicio' && tab === 'pendientes') setNavActivo('Inicio');
  };

  const peliculasFiltradas = (tabActiva === 'pendientes' ? PELICULAS_PENDIENTES : PELICULAS_VISTAS)
    .filter((p) => {
      const matchBusqueda = p.titulo.toLowerCase().includes(busqueda.toLowerCase()) || p.genero.toLowerCase().includes(busqueda.toLowerCase());
      const matchGenero = generoSelec === 'Todos los géneros' || p.genero === generoSelec;
      return matchBusqueda && matchGenero;
    })
    .sort((a, b) => {
      switch (ordenSelec) {
        case 'Lanzamiento: más reciente':
          return new Date(b.fechaLanzamiento) - new Date(a.fechaLanzamiento);
        case 'Lanzamiento: más antiguo':
          return new Date(a.fechaLanzamiento) - new Date(b.fechaLanzamiento);
        case 'Nombre: A-Z':
          return a.titulo.localeCompare(b.titulo, 'es');
        case 'Nombre: Z-A':
          return b.titulo.localeCompare(a.titulo, 'es');
        case 'Mes asignado: Diciembre a Julio':
          return b.mesNumero - a.mesNumero;
        case 'Mes asignado: Julio a Diciembre':
        default:
          return a.mesNumero - b.mesNumero;
      }
    });

  return (
    <div className="app-shell">

      {/* ════════════════════════════════
          SIDEBAR — SOLO DESKTOP
          ════════════════════════════════ */}
      <motion.aside
        className="app-sidebar"
        initial={{ x: -280, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Logo + marca */}
        <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/logo.jpeg" alt="logo" style={{ width: '48px', height: '48px', borderRadius: '14px', objectFit: 'contain' }} />
            <div>
              <h1 style={{ color: 'white', fontWeight: 900, fontSize: '18px', margin: 0, letterSpacing: '1px' }}>CecyCine</h1>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '10px', margin: 0, letterSpacing: '1px', textTransform: 'uppercase' }}>Cineteca CECyTE BC</p>
            </div>
          </div>
        </div>

        {/* Perfil compacto */}
        <div className="profile-card-desktop" style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ background: `linear-gradient(135deg, ${VINO}, #7a0916)`, borderRadius: '18px', padding: '16px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: '-12px', top: '-12px', width: '80px', height: '80px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
              <img src={usuario.avatar} alt="avatar" style={{ width: '52px', height: '52px', borderRadius: '14px', objectFit: 'cover', border: `2px solid ${AMARILLO}` }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ background: AMARILLO, color: CARBON, fontSize: '8px', fontWeight: 900, padding: '2px 6px', borderRadius: '5px', display: 'inline-block', marginBottom: '4px' }}>
                  LINCE
                </div>
                <p style={{ color: 'white', fontWeight: 700, fontSize: '13px', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{usuario.nombre}</p>
                <p style={{ color: AMARILLO, fontWeight: 600, fontSize: '11px', margin: '2px 0 0', fontFamily: 'monospace' }}>{usuario.gradoGrupo}</p>
              </div>
            </div>
            <div style={{ marginTop: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px', padding: '6px 10px' }}>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '1px' }}>Matrícula</p>
              <p style={{ color: 'white', fontFamily: 'monospace', fontSize: '11px', margin: 0, fontWeight: 600, letterSpacing: '1px' }}>{usuario.matricula}</p>
            </div>
          </div>
        </div>

        {/* Navegación */}
        <nav style={{ padding: '16px 16px', flex: 1 }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '10px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', padding: '0 8px', marginBottom: '8px' }}>
            Menú
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {navItems.map(({ icon: Icon, label }) => {
              const isActive = navActivo === label;
              return (
                <motion.button
                  key={label}
                  onClick={() => cambiarNav(label)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '11px 12px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                    background: isActive ? `${VINO}` : 'transparent',
                    color: isActive ? 'white' : 'rgba(255,255,255,0.55)',
                    fontSize: '13px', fontWeight: isActive ? 700 : 500,
                    fontFamily: 'Inter, sans-serif', textAlign: 'left',
                    transition: 'all 0.2s',
                    boxShadow: isActive ? `0 4px 16px rgba(155,12,28,0.4)` : 'none',
                  }}
                >
                  <Icon size={16} />
                  {label}
                  {isActive && (
                    <div style={{ marginLeft: 'auto', width: '6px', height: '6px', background: AMARILLO, borderRadius: '50%' }} />
                  )}
                </motion.button>
              );
            })}
          </div>
        </nav>

        {/* Cerrar sesión */}
        <div style={{ padding: '16px 16px 28px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <motion.button
            onClick={onLogout}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 12px', borderRadius: '12px', border: 'none', cursor: 'pointer', background: 'transparent', color: '#f87171', fontSize: '13px', fontWeight: 600, fontFamily: 'Inter, sans-serif', width: '100%' }}
          >
            <LogOut size={16} /> Cerrar sesión
          </motion.button>
        </div>
      </motion.aside>

      {/* ════════════════════════════════
          ÁREA PRINCIPAL
          ════════════════════════════════ */}
      <div className="app-main">

        {/* HEADER MÓVIL (oculto en desktop) */}
        <MobileHeader
          usuario={usuario}
          onLogout={onLogout}
          navActivo={navActivo}
          onNavigate={cambiarNav}
        />

        {/* TOPBAR DESKTOP (oculto en móvil) */}
        <div className="desktop-topbar" style={{ display: 'none' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ color: CARBON, fontWeight: 800, fontSize: '20px', margin: 0 }}>
              {TITULOS_NAV[navActivo]}
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '13px', margin: '2px 0 0' }}>
              {esVistaPeliculas ? (
                <>Bienvenido de vuelta, <strong style={{ color: VINO }}>{usuario.nombre.split(' ')[0]}</strong></>
              ) : (
                <>Sección de <strong style={{ color: VINO }}>{navActivo}</strong></>
              )}
            </p>
          </div>
          {esVistaPeliculas && (
          <div style={{ position: 'relative', width: '280px' }}>
            <Search size={16} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              type="text" value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar películas..."
              style={{ width: '100%', background: '#f8f9fa', border: '2px solid #f1f1f1', borderRadius: '12px', paddingLeft: '38px', paddingRight: '14px', paddingTop: '10px', paddingBottom: '10px', fontSize: '13px', color: CARBON, fontFamily: 'Inter, sans-serif', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor = VINO}
              onBlur={e => e.target.style.borderColor = '#f1f1f1'}
            />
          </div>
          )}
          <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#9ca3af' }}>
            <Bell size={20} />
            <span style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', background: VINO, borderRadius: '50%' }} />
          </button>
        </div>

        {/* SCROLL CONTENT */}
        <div className="content-scroll">
          <div className="content-inner-wrap">

            {/* Tarjeta perfil MÓVIL — solo en vistas de películas */}
            {esVistaPeliculas && (
            <motion.div
              className="profile-card-mobile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              style={{ marginBottom: '16px', background: `linear-gradient(135deg, ${VINO}, #7a0916)`, borderRadius: '24px', padding: '20px', boxShadow: '0 16px 48px rgba(155,12,28,0.3)', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ position: 'absolute', right: '-24px', top: '-24px', width: '120px', height: '120px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ position: 'relative' }}>
                  <img src={usuario.avatar} alt="Perfil" style={{ width: '76px', height: '76px', borderRadius: '18px', objectFit: 'cover', border: `3px solid ${AMARILLO}` }} />
                  <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', background: AMARILLO, color: CARBON, fontSize: '8px', fontWeight: 900, padding: '2px 5px', borderRadius: '6px' }}>LINCE</div>
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ color: 'white', fontWeight: 900, fontSize: '17px', margin: '0 0 2px' }}>{usuario.nombre}</h2>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', margin: '0 0 2px' }}>Matrícula:</p>
                  <p style={{ color: AMARILLO, fontWeight: 700, fontSize: '12px', fontFamily: 'monospace', margin: '0 0 6px' }}>{usuario.matricula}</p>
                  <span style={{ background: 'rgba(255,255,255,0.12)', color: 'white', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>
                    Grado y Grupo: {usuario.gradoGrupo}
                  </span>
                </div>
              </div>
            </motion.div>
            )}

            {/* TABS — solo en vistas de películas */}
            {esVistaPeliculas && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="tabs-bar"
              style={{ background: 'white', borderRadius: '20px', padding: '6px', display: 'flex', gap: '4px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', border: '1px solid #f1f1f1', marginBottom: '16px' }}
            >
              {[
                { id: 'pendientes', label: 'Películas Pendientes', icon: Film },
                { id: 'historial', label: 'Historial de Vistas', icon: History },
              ].map(({ id, label, icon: Icon }) => (
                <button key={id} id={`tab-${id}`} onClick={() => cambiarTab(id)}
                  style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 8px', borderRadius: '14px', border: 'none', cursor: 'pointer', background: 'transparent', zIndex: 1, color: tabActiva === id ? 'white' : '#9ca3af', fontSize: '13px', fontWeight: 700, fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}
                >
                  {tabActiva === id && (
                    <motion.div layoutId="tab-pill"
                      style={{ position: 'absolute', inset: 0, background: VINO, borderRadius: '14px', boxShadow: '0 4px 16px rgba(155,12,28,0.35)', zIndex: -1 }}
                      transition={{ type: 'spring', damping: 22, stiffness: 300 }}
                    />
                  )}
                  <Icon size={15} style={{ flexShrink: 0 }} />
                  <span>{label}</span>
                </button>
              ))}
            </motion.div>
            )}

            {/* CONTENIDO PRINCIPAL */}
            <AnimatePresence mode="wait">
              {navActivo === 'Mi Perfil' && (
                <motion.div key="perfil" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <ProfileView usuario={usuario} />
                </motion.div>
              )}

              {navActivo === 'Configuración' && (
                <motion.div key="config" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <SettingsView
                    onLogout={onLogout}
                    ordenDefault={ordenSelec}
                    onOrdenDefaultChange={handleOrdenDefaultChange}
                  />
                </motion.div>
              )}

              {esVistaPeliculas && (
              <motion.div key={tabActiva} custom={tabDir} variants={tabVariants} initial="enter" animate="center" exit="exit">

                {/* Búsqueda MÓVIL */}
                <div className="mobile-search" style={{ position: 'relative', marginBottom: '12px' }}>
                  <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  <input id="input-buscar" type="text" value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar..."
                    style={{ width: '100%', background: 'white', border: '2px solid #f1f1f1', borderRadius: '16px', paddingLeft: '40px', paddingRight: '16px', paddingTop: '12px', paddingBottom: '12px', fontSize: '14px', color: CARBON, fontFamily: 'Inter, sans-serif', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', outline: 'none', boxSizing: 'border-box' }}
                    onFocus={e => e.target.style.borderColor = VINO}
                    onBlur={e => e.target.style.borderColor = '#f1f1f1'}
                  />
                </div>

                {/* Filtros */}
                {tabActiva === 'pendientes' && (
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    {[
                      { value: generoSelec, setter: setGeneroSelec, options: GENEROS, aria: 'Filtro de género' },
                      { value: ordenSelec, setter: setOrdenSelec, options: ORDENES, aria: 'Orden de películas' },
                    ].map(({ value, setter, options, aria }, i) => (
                      <div key={i} style={{ position: 'relative', flex: '1', minWidth: '140px' }}>
                        <select
                          value={value}
                          onChange={(e) => setter(e.target.value)}
                          aria-label={aria}
                          style={{ width: '100%', appearance: 'none', background: 'white', border: '2px solid #f1f1f1', borderRadius: '12px', padding: '10px 28px 10px 12px', fontSize: '12px', fontWeight: 600, color: '#6b7280', fontFamily: 'Inter, sans-serif', cursor: 'pointer', outline: 'none', boxSizing: 'border-box' }}
                        >
                          {options.map((o) => <option key={o}>{o}</option>)}
                        </select>
                        <ChevronDown size={13} style={{ position: 'absolute', right: '9px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
                      </div>
                    ))}
                  </div>
                )}

                {/* Grid / Lista películas */}
                {peliculasFiltradas.length > 0 ? (
                  <div className="movie-grid">
                    {peliculasFiltradas.map((pelicula, i) => (
                      <MovieCard key={pelicula.id} pelicula={pelicula} index={i} tipo={tabActiva === 'pendientes' ? 'pendiente' : 'vista'} />
                    ))}
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '64px 0', textAlign: 'center' }}
                  >
                    <span style={{ fontSize: '52px', marginBottom: '16px' }}>🎬</span>
                    <p style={{ color: '#9ca3af', fontWeight: 600, fontSize: '16px', margin: 0 }}>No se encontraron películas</p>
                    <p style={{ color: '#d1d5db', fontSize: '13px', marginTop: '6px' }}>Intenta con otro término de búsqueda</p>
                  </motion.div>
                )}
              </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Header móvil separado ── */
function MobileHeader({ usuario, onLogout, navActivo, onNavigate }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const VINO = '#9B0C1C';
  const AMARILLO = '#FCD116';
  const CARBON = '#1A1A1A';

  const handleNav = (label) => {
    onNavigate(label);
    setMenuAbierto(false);
  };

  return (
    <>
      <motion.header
        className="mobile-header"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ background: CARBON, position: 'sticky', top: 0, zIndex: 40, boxShadow: '0 4px 24px rgba(0,0,0,0.3)', alignItems: 'center', gap: '12px', padding: '12px 16px' }}
      >
        <button id="btn-menu" onClick={() => setMenuAbierto(true)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '12px', color: 'rgba(255,255,255,0.7)' }}
        >
          <div style={{ width: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ display: 'block', height: '2px', background: 'currentColor', borderRadius: '2px' }}/>
            <span style={{ display: 'block', height: '2px', background: 'currentColor', borderRadius: '2px', width: '75%' }}/>
            <span style={{ display: 'block', height: '2px', background: 'currentColor', borderRadius: '2px' }}/>
          </div>
        </button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '12px', padding: '8px 12px' }}>
          <img src="/logo.jpeg" alt="logo" style={{ width: '20px', height: '20px', borderRadius: '4px', objectFit: 'contain' }} />
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 500 }}>cecycine.com</span>
        </div>
        <div style={{ position: 'relative' }}>
          <img src={usuario.avatar} alt="avatar" style={{ width: '38px', height: '38px', borderRadius: '50%', border: `2px solid ${AMARILLO}`, objectFit: 'cover' }} />
          <span style={{ position: 'absolute', bottom: '-1px', right: '-1px', width: '11px', height: '11px', background: '#22c55e', borderRadius: '50%', border: `2px solid ${CARBON}` }}/>
        </div>
      </motion.header>

      {/* Drawer menú móvil */}
      <AnimatePresence>
        {menuAbierto && (
          <>
            <motion.div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 30 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenuAbierto(false)}
            />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              style={{ position: 'fixed', left: 0, top: 0, height: '100%', width: '260px', background: CARBON, zIndex: 50, padding: '32px 20px', display: 'flex', flexDirection: 'column', boxShadow: '8px 0 40px rgba(0,0,0,0.4)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <img src="/logo.jpeg" alt="logo" style={{ width: '44px', height: '44px', borderRadius: '12px', objectFit: 'contain' }} />
                <div>
                  <h2 style={{ color: 'white', fontWeight: 900, fontSize: '16px', margin: 0 }}>CecyCine</h2>
                  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '10px', margin: 0 }}>Cineteca del CECyTE BC</p>
                </div>
              </div>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                {navItems.map(({ icon: Icon, label }) => {
                  const isActive = navActivo === label;
                  return (
                    <button
                      key={label}
                      onClick={() => handleNav(label)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px',
                        color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                        background: isActive ? VINO : 'none',
                        border: 'none', cursor: 'pointer', textAlign: 'left',
                        padding: '11px 14px', borderRadius: '12px', fontSize: '13px',
                        fontWeight: isActive ? 700 : 500, fontFamily: 'Inter, sans-serif',
                        boxShadow: isActive ? '0 4px 16px rgba(155,12,28,0.4)' : 'none',
                      }}
                    >
                      <Icon size={16} />
                      {label}
                    </button>
                  );
                })}
              </nav>
              <button onClick={() => { setMenuAbierto(false); onLogout(); }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', padding: '11px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}
              >
                <LogOut size={15} /> Cerrar sesión
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
