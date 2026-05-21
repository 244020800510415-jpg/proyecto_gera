import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Smile, Meh, Frown } from 'lucide-react';
import { useState } from 'react';

const VINO = '#9B0C1C';
const AMARILLO = '#FCD116';
const CARBON = '#1A1A1A';

export default function SurveyModal({ pelicula, onClose }) {
  const [estrellas, setEstrellas] = useState(0);
  const [hoverEstrella, setHoverEstrella] = useState(0);
  const [comentario, setComentario] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [emojiSelec, setEmojiSelec] = useState(null);

  const emojis = [
    { icon: Frown, label: 'Mala', color: '#ef4444' },
    { icon: Meh, label: 'Regular', color: AMARILLO },
    { icon: Smile, label: 'Excelente', color: '#22c55e' },
  ];

  const handleEnviar = () => {
    if (estrellas === 0) return;
    setEnviado(true);
    setTimeout(() => onClose(), 1800);
  };

  return (
    <AnimatePresence>
      <motion.div
        style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
        <motion.div
          style={{
            position: 'relative', width: '100%', maxWidth: '420px',
            margin: '0 8px 8px', background: 'white', borderRadius: '28px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.35)', overflow: 'hidden',
          }}
          initial={{ y: 80, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
        >
          {/* Header */}
          <div style={{ background: `linear-gradient(135deg, ${VINO}, #7a0916)`, padding: '20px 20px 20px', position: 'relative' }}>
            <button onClick={onClose}
              style={{ position: 'absolute', right: '16px', top: '16px', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', borderRadius: '10px', padding: '6px', display: 'flex' }}
            >
              <X size={18} />
            </button>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 4px' }}>
              Encuesta de evaluación
            </p>
            <h2 style={{ color: 'white', fontWeight: 900, fontSize: '20px', margin: '0 0 4px' }}>{pelicula?.titulo}</h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '13px', margin: 0 }}>{pelicula?.genero} · {pelicula?.duracion}</p>
          </div>

          <div style={{ padding: '24px' }}>
            <AnimatePresence mode="wait">
              {!enviado ? (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {/* Emojis */}
                  <p style={{ color: CARBON, fontWeight: 700, fontSize: '14px', textAlign: 'center', margin: '0 0 16px' }}>
                    ¿Cómo calificarías la película?
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '24px' }}>
                    {emojis.map(({ icon: Icon, label, color }, i) => (
                      <motion.button
                        key={label}
                        whileTap={{ scale: 0.88 }}
                        whileHover={{ scale: 1.12 }}
                        onClick={() => setEmojiSelec(i)}
                        style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                          background: emojiSelec === i ? `${color}18` : 'none',
                          border: emojiSelec === i ? `2px solid ${color}` : '2px solid transparent',
                          borderRadius: '16px', padding: '10px 14px',
                          cursor: 'pointer', transition: 'all 0.2s',
                        }}
                      >
                        <Icon size={36} color={color} />
                        <span style={{ fontSize: '11px', color: '#6b7280', fontWeight: 600 }}>{label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Estrellas */}
                  <p style={{ color: CARBON, fontWeight: 700, fontSize: '14px', textAlign: 'center', margin: '0 0 12px' }}>Puntuación</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <motion.button
                        key={n}
                        whileTap={{ scale: 0.82 }}
                        whileHover={{ scale: 1.18 }}
                        onMouseEnter={() => setHoverEstrella(n)}
                        onMouseLeave={() => setHoverEstrella(0)}
                        onClick={() => setEstrellas(n)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
                      >
                        <Star
                          size={32}
                          fill={(hoverEstrella || estrellas) >= n ? AMARILLO : 'none'}
                          stroke={(hoverEstrella || estrellas) >= n ? AMARILLO : '#d1d5db'}
                          style={{ transition: 'all 0.15s' }}
                        />
                      </motion.button>
                    ))}
                  </div>

                  {/* Comentario */}
                  <textarea
                    value={comentario}
                    onChange={(e) => setComentario(e.target.value)}
                    placeholder="Escribe un comentario opcional..."
                    rows={3}
                    style={{
                      width: '100%', border: '2px solid #e5e7eb', borderRadius: '16px',
                      padding: '12px 16px', fontSize: '13px', color: CARBON,
                      fontFamily: 'Inter, sans-serif', resize: 'none', outline: 'none',
                      transition: 'border-color 0.2s', boxSizing: 'border-box',
                    }}
                    onFocus={e => e.target.style.borderColor = VINO}
                    onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                  />

                  <motion.button
                    id="btn-enviar-encuesta"
                    onClick={handleEnviar}
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.02, backgroundColor: '#c01426' }}
                    disabled={estrellas === 0}
                    style={{
                      marginTop: '16px', width: '100%', background: estrellas === 0 ? '#d1d5db' : VINO,
                      color: 'white', fontWeight: 700, borderRadius: '16px', padding: '16px',
                      border: 'none', cursor: estrellas === 0 ? 'not-allowed' : 'pointer',
                      fontSize: '15px', fontFamily: 'Inter, sans-serif',
                      boxShadow: estrellas > 0 ? '0 8px 24px rgba(155,12,28,0.35)' : 'none',
                      transition: 'all 0.2s',
                    }}
                  >
                    Enviar encuesta
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0' }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    style={{ width: '72px', height: '72px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', fontSize: '32px' }}
                  >
                    ✅
                  </motion.div>
                  <p style={{ color: CARBON, fontWeight: 900, fontSize: '18px', margin: '0 0 6px' }}>¡Gracias por tu opinión!</p>
                  <p style={{ color: '#9ca3af', fontSize: '13px', margin: 0 }}>Tu encuesta fue enviada con éxito.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
