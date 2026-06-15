import { motion } from 'framer-motion';

const HOW_IT_WORKS = [
  { step: 1, title: 'Pick your category', detail: 'Tournament player, junior, community, or team building' },
  { step: 2, title: 'Pick your sport', detail: 'Adults choose their discipline — others skip this step' },
  { step: 3, title: 'Follow the route', detail: 'Walk the numbered stops in order to collect your kit' },
];

function RouteArrow() {
  return (
    <div className="hidden sm:flex items-center justify-center px-1 text-gold text-xl flex-shrink-0">
      →
    </div>
  );
}

export default function KitRouteGuide({ selectedCategory, selectedSport, route, color, onReset }) {
  const kitLabel = selectedSport?.kitType || selectedCategory?.kitType || 'kit';
  const destination = route[route.length - 1];

  if (!selectedCategory) {
    return (
      <div className="p-8 sm:p-12 text-center">
        <div className="text-5xl mb-5">👕</div>
        <h3 className="font-display font-bold text-white text-xl mb-2">
          Where do I collect my kit?
        </h3>
        <p className="text-slate-brand text-sm max-w-md mx-auto mb-8 leading-relaxed">
          This tool tells you exactly which desks and halls to visit at ADNEC — in the right order — so you don&apos;t queue at the wrong office.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
          {HOW_IT_WORKS.map((item, i) => (
            <motion.div
              key={item.step}
              className="glass-dark rounded-2xl p-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black mb-3"
                style={{ background: '#D4A574', color: '#0A1628' }}
              >
                {item.step}
              </div>
              <div className="text-white font-semibold text-sm mb-1">{item.title}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{item.detail}</div>
            </motion.div>
          ))}
        </div>
        <p className="text-slate-600 text-xs mt-8">
          ← Start by selecting your category on the left
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h3 className="font-display font-bold text-white text-lg">Your kit collection route</h3>
          <p className="text-slate-brand text-sm mt-1">
            {selectedCategory.name}
            {selectedSport ? ` · ${selectedSport.sport}` : ''}
            {' — '}
            follow these {route.length} stops in order
          </p>
        </div>
        {onReset && selectedCategory && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-slate-500 hover:text-white glass px-3 py-1.5 rounded-full"
          >
            Start over ✕
          </button>
        )}
      </div>

      {/* Route flow */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-stretch gap-3 mb-6">
        {route.map((zone, i) => (
          <div key={zone.id} className="flex sm:contents items-center gap-2">
            <motion.div
              className="flex-1 sm:flex-none sm:min-w-[140px] rounded-2xl p-4 relative"
              style={{
                background: `${color}12`,
                border: `2px solid ${color}40`,
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <div
                className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shadow-lg"
                style={{ background: color, color: 'white' }}
              >
                {i + 1}
              </div>
              <div className="text-2xl mb-2">{zone.icon}</div>
              <div className="font-bold text-white text-sm leading-tight">{zone.label}</div>
              {zone.sublabel && (
                <div className="text-xs mt-1" style={{ color }}>{zone.sublabel}</div>
              )}
              <div className="text-slate-600 text-[10px] mt-2 uppercase tracking-wide">
                {i === 0 ? 'Start here' : i === route.length - 1 ? 'Collect kit here' : 'Stop ' + (i + 1)}
              </div>
            </motion.div>
            {i < route.length - 1 && <RouteArrow />}
          </div>
        ))}
      </div>

      {/* Destination summary */}
      <div
        className="rounded-2xl p-5 flex flex-wrap items-center gap-4"
        style={{ background: `${color}10`, borderLeft: `4px solid ${color}` }}
      >
        <div className="text-3xl">🎯</div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color }}>
            Your destination
          </div>
          <div className="text-white font-bold text-lg">
            {destination?.label}
            {destination?.sublabel ? ` — ${destination.sublabel}` : ''}
          </div>
          <div className="text-slate-400 text-sm mt-1">
            Collect your <strong className="text-white">{kitLabel}</strong> here after ID check and signature
          </div>
        </div>
      </div>

      {selectedSport && (
        <div className="mt-4 glass-dark rounded-xl p-4 text-sm space-y-2">
          <div className="flex items-start gap-2 text-slate-300">
            <span>📝</span>
            <span><strong className="text-white">Note:</strong> {selectedSport.notes}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span>🏢</span>
            <span>Organizer office: <strong className="text-white">{selectedSport.organizerOffice}</strong></span>
            <span className="text-slate-600">·</span>
            <span>Playing hall: <strong className="text-white">{selectedSport.playingHall}</strong></span>
          </div>
        </div>
      )}

      {selectedCategory && !selectedSport && selectedCategory.id === 'adults' && (
        <p className="mt-4 text-amber-400/90 text-sm bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3">
          ⚠️ Tournament players: also select your sport on the left to see your exact office and hall.
        </p>
      )}
    </div>
  );
}
