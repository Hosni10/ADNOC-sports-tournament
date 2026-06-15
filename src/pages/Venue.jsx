import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { VENUE_ZONES } from '../data/data';

const DIRECTIONS = [
  { icon: '🚗', title: 'By Car', desc: 'Take Abu Dhabi E10 highway, exit at ADNEC junction. Follow brown "Exhibition Centre" signs.' },
  { icon: '🚌', title: 'By Bus', desc: 'Routes 40, 54, and 67 stop directly at ADNEC. Check Abu Dhabi buses schedule.' },
  { icon: '🚕', title: 'By Taxi/Ride-Share', desc: 'Show driver "ADNEC Abu Dhabi - Participant Entrance, Hall 7". ~20 mins from downtown.' },
  { icon: '🅿️', title: 'Parking', desc: 'Participant parking: Zone P3 (free). Overflow: Zones P1 & P2. Color-coded signs.' },
];

const FACILITIES = [
  { icon: '🚽', name: 'Restrooms', locations: 'All halls, near every venue entrance', accessible: true },
  { icon: '🏥', name: 'Medical Center', locations: 'Hall 7, Main Lobby', accessible: true },
  { icon: '🩹', name: 'First Aid', locations: 'Each hall entrance', accessible: true },
  { icon: '🍽️', name: 'Food Court', locations: 'North ADNEC — Halls 1-2 level', accessible: true },
  { icon: '💧', name: 'Water Stations', locations: 'Every 100m, all competition zones', accessible: true },
  { icon: '👕', name: 'Changing Rooms', locations: 'Hall 8, gender-separated', accessible: true },
  { icon: '🔒', name: 'Lockers', locations: 'Hall 8 Changing Area', accessible: true },
  { icon: '📶', name: 'Free WiFi', locations: 'All ADNEC halls', accessible: false },
  { icon: '📱', name: 'Charging Stations', locations: 'Hall 7 lobby, Hall 8 lobby', accessible: false },
  { icon: '♿', name: 'Wheelchair Access', locations: 'All venues fully accessible', accessible: true },
];

const VENUE_SECTIONS = [
  {
    id: 'competition',
    title: 'Competition Halls',
    subtitle: 'Where each sport takes place',
    icon: '🏟️',
    zoneIds: ['hall2', 'hall3', 'hall4', 'hall6', 'hall10_11', 'hall10cycling', 'hall12', 'hallX'],
  },
  {
    id: 'entry',
    title: 'Arrival & Registration',
    subtitle: 'Enter here and check in',
    icon: '🚪',
    zoneIds: ['hall7', 'hall9_10kit'],
  },
  {
    id: 'services',
    title: 'Parking & Services',
    subtitle: 'Food, medical, and parking',
    icon: '🛎️',
    zoneIds: ['medical', 'food', 'parking'],
  },
];

export default function Venue() {
  const [selectedZone, setSelectedZone] = useState(null);
  const zoneById = Object.fromEntries(VENUE_ZONES.map(z => [z.id, z]));

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, #0891B2 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-teal-brand/10 text-teal-brand mb-4 inline-block">Venue & Logistics</span>
            <h1 className="section-title text-white mb-4">
              ADNEC <span className="gold-text">Venue Guide</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Find which hall your sport is in, where to enter, and what facilities are on-site. Tap any location for details.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
                <span className="text-gold">📍</span>
                <span className="text-white text-sm font-medium">ADNEC, Abu Dhabi, UAE</span>
              </div>
              <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
                <span className="text-teal-brand">🚪</span>
                <span className="text-white text-sm">Main entrance: Hall 7</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hall directory */}
      <section className="bg-navy">
        <div className="container-custom px-4 py-8 space-y-10">
          {VENUE_SECTIONS.map((section, si) => {
            const zones = section.zoneIds.map(id => zoneById[id]).filter(Boolean);
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: si * 0.05 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <div>
                    <h2 className="font-display font-bold text-white text-lg">{section.title}</h2>
                    <p className="text-slate-500 text-sm">{section.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {zones.map(zone => {
                    const isSelected = selectedZone?.id === zone.id;
                    return (
                      <motion.button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZone(prev => prev?.id === zone.id ? null : zone)}
                        className="glass-dark rounded-xl p-4 text-left transition-all hover:border-white/20"
                        style={{
                          borderLeft: `3px solid ${zone.color}`,
                          background: isSelected ? `${zone.color}10` : undefined,
                        }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{zone.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-white">{zone.name}</div>
                            <div className="text-slate-brand text-sm">{zone.label}</div>
                          </div>
                          <span className="text-slate-600 text-xs">{isSelected ? '▲' : '▼'}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}

          {/* Selected zone detail */}
          <AnimatePresence>
            {selectedZone && (
              <motion.div
                className="glass-dark rounded-2xl p-6"
                style={{ borderTop: `3px solid ${selectedZone.color}` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedZone.icon}</span>
                    <div>
                      <h3 className="font-display font-bold text-white text-xl">{selectedZone.name}</h3>
                      <p className="text-slate-300">{selectedZone.label}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedZone(null)}
                    className="text-slate-500 hover:text-white p-1"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-slate-500 text-sm mt-4">
                  Need directions from the entrance? Go to{' '}
                  <Link to="/kit" className="text-gold hover:underline">Kit Collection</Link>
                  {' '}for your step-by-step route, or{' '}
                  <Link to="/journey" className="text-gold hover:underline">Participant Journey</Link>
                  {' '}for the full day flow.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Directions */}
      <section className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              🗺️ Getting to <span className="gold-text">ADNEC</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DIRECTIONS.map((dir, i) => (
                <motion.div
                  key={i}
                  className="card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-3xl mb-3">{dir.icon}</div>
                  <h3 className="font-display font-bold text-white mb-2">{dir.title}</h3>
                  <p className="text-slate-brand text-sm leading-relaxed">{dir.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              🏛️ Venue <span className="gold-text">Facilities</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FACILITIES.map((f, i) => (
                <motion.div
                  key={i}
                  className="glass-dark rounded-xl p-4 flex items-start gap-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-white text-sm">{f.name}</span>
                      {f.accessible && <span className="text-xs text-groups-g3">♿</span>}
                    </div>
                    <div className="text-slate-500 text-xs">{f.locations}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
