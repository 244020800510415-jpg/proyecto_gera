import { motion } from 'framer-motion';
import { User, IdCard, GraduationCap, Film, CheckCircle2, ClipboardList, Mail } from 'lucide-react';
import { PELICULAS_PENDIENTES, PELICULAS_VISTAS } from '../data/mockData';

const VINO = '#9B0C1C';
const AMARILLO = '#FCD116';
const CARBON = '#1A1A1A';

const cardStyle = {
  background: 'white',
  borderRadius: '20px',
  padding: '20px',
  border: '1px solid #f1f1f1',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
};

export default function ProfileView({ usuario }) {
  const totalPeliculas = PELICULAS_PENDIENTES.length + PELICULAS_VISTAS.length;
  const vistas = PELICULAS_VISTAS.length;
  const pendientes = PELICULAS_PENDIENTES.length;
  const progreso = Math.round((vistas / totalPeliculas) * 100);

  const stats = [
    { icon: Film, label: 'Películas asignadas', value: totalPeliculas, color: VINO },
    { icon: CheckCircle2, label: 'Vistas', value: vistas, color: '#16a34a' },
    { icon: ClipboardList, label: 'Pendientes', value: pendientes, color: '#d97706' },
  ];

  const datos = [
    { icon: IdCard, label: 'Matrícula', value: usuario.matricula },
    { icon: GraduationCap, label: 'Grado y grupo', value: usuario.gradoGrupo },
    { icon: Mail, label: 'Correo institucional', value: `${usuario.matricula}@cecytebc.edu.mx` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div style={{ ...cardStyle, background: `linear-gradient(135deg, ${VINO}, #7a0916)`, border: 'none', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', position: 'relative' }}>
          <img
            src={usuario.avatar}
            alt={usuario.nombre}
            style={{ width: '88px', height: '88px', borderRadius: '20px', objectFit: 'cover', border: `3px solid ${AMARILLO}` }}
          />
          <div>
            <span style={{ background: AMARILLO, color: CARBON, fontSize: '9px', fontWeight: 900, padding: '3px 8px', borderRadius: '6px', letterSpacing: '1px' }}>
              LINCE CECyTE
            </span>
            <h2 style={{ color: 'white', fontWeight: 900, fontSize: '20px', margin: '8px 0 4px' }}>{usuario.nombre}</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={14} /> Estudiante activo
            </p>
          </div>
        </div>
        <div style={{ marginTop: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600 }}>Progreso del semestre</span>
            <span style={{ color: AMARILLO, fontSize: '12px', fontWeight: 800 }}>{progreso}%</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(0,0,0,0.25)', borderRadius: '8px', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progreso}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ height: '100%', background: AMARILLO, borderRadius: '8px' }}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '16px' }}>
        {stats.map(({ icon: Icon, label, value, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={cardStyle}
          >
            <Icon size={20} color={color} style={{ marginBottom: '8px' }} />
            <p style={{ color: '#9ca3af', fontSize: '11px', fontWeight: 600, margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
            <p style={{ color: CARBON, fontSize: '24px', fontWeight: 800, margin: 0 }}>{value}</p>
          </motion.div>
        ))}
      </div>

      <div style={cardStyle}>
        <h3 style={{ color: CARBON, fontWeight: 800, fontSize: '16px', margin: '0 0 16px' }}>Datos del estudiante</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {datos.map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f8f9fa', borderRadius: '12px' }}>
              <div style={{ width: '36px', height: '36px', background: 'rgba(155,12,28,0.08)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={16} color={VINO} />
              </div>
              <div>
                <p style={{ color: '#9ca3af', fontSize: '11px', fontWeight: 600, margin: '0 0 2px', textTransform: 'uppercase' }}>{label}</p>
                <p style={{ color: CARBON, fontSize: '14px', fontWeight: 600, margin: 0 }}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
