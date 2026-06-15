import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TOURNAMENT_STATS } from '../../data/data';

const QUICK_ANSWERS = [
  {
    icon: '📅',
    title: 'When',
    value: `${TOURNAMENT_STATS.kitDistribution.start}–27, ${TOURNAMENT_STATS.dates.year}`,
    detail: `Kit: ${TOURNAMENT_STATS.kitDistribution.timing}`,
    path: '/schedule',
    color: '#D4A574',
  },
  {
    icon: '📍',
    title: 'Where',
    value: 'ADNEC, Abu Dhabi',
    detail: 'Hall 7 — Main Entrance',
    path: '/venue',
    color: '#0891B2',
  },
  {
    icon: '🎒',
    title: 'What to Bring',
    value: 'ID + confirmation',
    detail: 'Employee ID & sport footwear',
    path: '/journey',
    color: '#10B981',
  },
];

export default function HeroQuickStart() {
  return (
    <div className="glass-dark rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 80% 20%, #D4A574 0%, transparent 45%), radial-gradient(circle at 20% 80%, #0891B2 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10">
        <span className="tag bg-gold/10 text-gold mb-4 inline-block">Plan My Day</span>
        <h2 className="font-display font-bold text-2xl text-white mb-2">
          Three things you need to know
        </h2>
        <p className="text-slate-brand text-sm mb-6 leading-relaxed">
          Everything else is detail — start here.
        </p>

        <div className="space-y-3 mb-6">
          {QUICK_ANSWERS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
            >
              <Link
                to={item.path}
                className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:bg-white/5 group"
                style={{ borderLeft: `3px solid ${item.color}` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${item.color}15` }}
                >
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: item.color }}>
                    {item.title}
                  </div>
                  <div className="text-white font-bold text-sm">{item.value}</div>
                  <div className="text-slate-500 text-xs">{item.detail}</div>
                </div>
                <span className="text-slate-600 group-hover:text-gold transition-colors text-lg">→</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
          <Link to="/journey" className="btn-primary text-sm py-2.5 px-5 flex-1 sm:flex-none text-center">
            Full Journey Guide
          </Link>
          <Link to="/kit" className="btn-secondary text-sm py-2.5 px-5 flex-1 sm:flex-none text-center">
            Kit Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
