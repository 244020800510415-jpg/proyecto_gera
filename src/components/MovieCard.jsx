import { motion } from 'framer-motion';
import { useState } from 'react';
import { Clock, Tag, ClipboardCheck, CheckCircle2, CalendarDays } from 'lucide-react';
import SurveyModal from './SurveyModal';

const VINO = '#9B0C1C';
const CARBON = '#1A1A1A';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.38, ease: 'easeOut' },
  }),
};

export default function MovieCard({ pelicula, index, tipo }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [imgError, setImgError] = useState(false);
  const esPendiente = tipo === 'pendiente';

  return (
    <>
      <motion.div
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        layout
        whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(0,0,0,0.14)' }}
        style={{
          background: 'white', borderRadius: '20px',
          boxShadow: '0 2px 14px rgba(0,0,0,0.07)',
          overflow: 'hidden', border: '1px solid #f3f4f6',
          transition: 'box-shadow 0.25s, transform 0.25s',
          display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Poster en desktop (arriba) */}
        <div className="card-poster-top" style={{ display: 'none' }}>
          {!imgError ? (
            <img src={pelicula.imagen} alt={pelicula.titulo}
              style={{ width: '100%', height: '180px', objectFit: 'contain', background: '#111827' }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ width: '100%', height: '180px', background: `linear-gradient(135deg, ${VINO}, ${CARBON})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
              🎬
            </div>
          )}
          {/* Overlay con badge */}
          <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
            <span style={{
              background: esPendiente ? '#fef3c7' : '#dcfce7',
              color: esPendiente ? '#d97706' : '#16a34a',
              fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '20px',
              border: `1px solid ${esPendiente ? '#fde68a' : '#86efac'}`,
              textTransform: 'uppercase', letterSpacing: '0.5px', backdropFilter: 'blur(4px)',
            }}>
              {esPendiente ? 'Pendiente' : 'Vista ✓'}
            </span>
          </div>
        </div>

        {/* Row layout (móvil) */}
        <div className="card-row" style={{ display: 'flex', gap: '12px', padding: '16px', flex: 1 }}>
          {/* Poster mini */}
          <div className="card-poster-mini" style={{ position: 'relative', flexShrink: 0, width: '80px', height: '112px', borderRadius: '14px', overflow: 'hidden', background: '#f1f5f9', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}>
            {!imgError ? (
              <img src={pelicula.imagen} alt={pelicula.titulo}
                style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#111827' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${VINO}, ${CARBON})`, fontSize: '28px' }}>
                🎬
              </div>
            )}
            {!esPendiente && (
              <div style={{ position: 'absolute', top: '4px', right: '4px', background: '#22c55e', borderRadius: '50%', padding: '2px', display: 'flex' }}>
                <CheckCircle2 size={12} color="white" />
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
              <h3 style={{ fontWeight: 700, color: CARBON, fontSize: '15px', margin: 0, lineHeight: 1.3 }}>{pelicula.titulo}</h3>
              <span className="card-row-badge" style={{
                flexShrink: 0, background: esPendiente ? '#fef3c7' : '#dcfce7',
                color: esPendiente ? '#d97706' : '#16a34a',
                fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '20px',
                border: `1px solid ${esPendiente ? '#fde68a' : '#86efac'}`,
                textTransform: 'uppercase', letterSpacing: '0.5px',
              }}>
                {esPendiente ? 'Pendiente' : 'Vista'}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginTop: '8px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                <Tag size={11} color={VINO} /> {pelicula.genero}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                <Clock size={11} color={VINO} /> {pelicula.duracion}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                <CalendarDays size={11} color={VINO} /> {pelicula.mesCine}
              </span>
            </div>

            {!esPendiente && (
              <p style={{ fontSize: '12px', color: '#16a34a', fontWeight: 600, marginTop: '6px', marginBottom: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={12} /> Vista el {pelicula.fechaVista}
              </p>
            )}

            {!esPendiente && (
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <motion.button
                  id={`btn-encuesta-${pelicula.id}`}
                  onClick={() => setModalAbierto(true)}
                  whileTap={{ scale: 0.93 }}
                  whileHover={{ backgroundColor: VINO, color: 'white' }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    background: 'rgba(155,12,28,0.07)', color: VINO,
                    fontSize: '12px', fontWeight: 700,
                    padding: '8px 14px', borderRadius: '12px',
                    border: '1px solid rgba(155,12,28,0.15)',
                    cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
                  }}
                >
                  <ClipboardCheck size={13} /> Hacer encuesta
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {modalAbierto && <SurveyModal pelicula={pelicula} onClose={() => setModalAbierto(false)} />}
    </>
  );
}
