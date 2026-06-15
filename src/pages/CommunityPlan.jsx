import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMMUNITY_GROUPS } from '../data/data';

const ACTIVITIES = [
  { name: 'Football', icon: '⚽', category: 'Sports', ages: 'All', difficulty: 'Medium' },
  { name: 'Swimming', icon: '🏊', category: 'Sports', ages: 'All', difficulty: 'Varies' },
  { name: 'Badminton', icon: '🏸', category: 'Sports', ages: '9+', difficulty: 'Easy-Medium' },
  { name: 'Basketball', icon: '🏀', category: 'Sports', ages: '10+', difficulty: 'Medium' },
  { name: 'Gymnastics', icon: '🤸', category: 'Active', ages: '5-14', difficulty: 'Varies' },
  { name: 'Athletics', icon: '🏃', category: 'Sports', ages: '7+', difficulty: 'Easy' },
  { name: 'Table Tennis', icon: '🏓', category: 'Sports', ages: 'All', difficulty: 'Easy' },
  { name: 'Balance Beams', icon: '🎯', category: 'Active', ages: '5-9', difficulty: 'Easy' },
  { name: 'Mini Athletics', icon: '⚡', category: 'Active', ages: '5-10', difficulty: 'Easy' },
  { name: 'Yoga', icon: '🧘', category: 'Wellness', ages: '12+', difficulty: 'Easy' },
  { name: 'Zumba', icon: '💃', category: 'Wellness', ages: '12+', difficulty: 'Easy' },
  { name: 'Team Games', icon: '🤝', category: 'Active', ages: 'All', difficulty: 'Easy' },
  { name: 'Arts & Crafts', icon: '🎨', category: 'Entertainment', ages: '5-10', difficulty: 'Easy' },
  { name: 'Storytelling', icon: '📚', category: 'Entertainment', ages: '5-8', difficulty: 'Easy' },
  { name: 'Dance', icon: '🕺', category: 'Active', ages: 'Girls', difficulty: 'Easy' },
  { name: 'Walking Club', icon: '🚶', category: 'Wellness', ages: 'Women', difficulty: 'Easy' },
  { name: 'Tennis', icon: '🎾', category: 'Sports', ages: '13+', difficulty: 'Medium' },
  { name: 'Volleyball', icon: '🏐', category: 'Sports', ages: '13+', difficulty: 'Medium' },
  { name: 'Cycling', icon: '🚴', category: 'Sports', ages: '15+', difficulty: 'Medium' },
  { name: 'Running', icon: '🏅', category: 'Sports', ages: '10+', difficulty: 'Varies' },
];

const CATEGORY_COLORS = {
  'Sports': '#3B82F6',
  'Active': '#10B981',
  'Wellness': '#A78BFA',
  'Entertainment': '#F59E0B',
};

function GroupCard({ group, isExpanded, onClick }) {
  return (
    <motion.div
      className="rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col"
      style={{ background: group.bgColor, border: `1px solid ${group.color}30` }}
      onClick={() => onClick(group.id)}
      layout
      whileHover={{ scale: isExpanded ? 1 : 1.02 }}
    >
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{group.icon}</span>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: `${group.color}30`, color: group.color }}>
              {group.wristband} Wristband
            </span>
            <span className="text-xs text-slate-500">{group.participants} participants</span>
          </div>
        </div>
        <h3 className="font-display font-bold text-white text-xl mb-1">{group.name}</h3>
        <p className="text-slate-400 text-sm mb-2">{group.ageRange}</p>
        <p className="text-slate-300 text-sm leading-relaxed">{group.description}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {group.highlights.map((h, i) => (
            <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-300">
              {h}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t"
            style={{ borderColor: `${group.color}20` }}
          >
            <div className="p-5">
              {/* Schedule */}
              <div className="glass rounded-xl p-4 mb-4">
                <div className="text-sm font-semibold text-white mb-2">📅 Daily Schedule</div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: 'Arrival', time: group.schedule.arrival, icon: '🚗' },
                    { label: 'Activities', time: group.schedule.activities, icon: '⚡' },
                    { label: 'Departure', time: group.schedule.departure, icon: '🏠' },
                  ].map((s, i) => (
                    <div key={i}>
                      <div className="text-lg mb-1">{s.icon}</div>
                      <div className="text-white text-xs font-medium">{s.time}</div>
                      <div className="text-slate-600 text-xs">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div className="mb-4">
                <div className="text-sm font-semibold text-white mb-2">🎯 Activities</div>
                <div className="flex flex-wrap gap-2">
                  {group.activities.map((activity, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{ background: `${group.color}20`, color: group.color }}>
                      {activity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="grid grid-cols-2 gap-3">
                <div className="glass rounded-lg p-3">
                  <div className="text-slate-600 text-xs">Parent Required</div>
                  <div className="text-white text-sm font-semibold mt-0.5">
                    {group.parentRequired ? '✅ Yes' : '❌ No'}
                  </div>
                </div>
                <div className="glass rounded-lg p-3">
                  <div className="text-slate-600 text-xs">Staff Ratio</div>
                  <div className="text-white text-sm font-semibold mt-0.5">{group.staffRatio}</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-5 pb-4 mt-auto">
        <div className="text-center text-xs text-slate-600">
          {isExpanded ? '↑ Collapse' : '↓ View details'}
        </div>
      </div>
    </motion.div>
  );
}

export default function CommunityPlan() {
  const [expandedGroup, setExpandedGroup] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const toggleGroup = (id) => setExpandedGroup(prev => prev === id ? null : id);
  const categories = ['All', 'Sports', 'Active', 'Wellness', 'Entertainment'];
  const filtered = activeCategory === 'All' ? ACTIVITIES : ACTIVITIES.filter(a => a.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 60% 50%, #10B981 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-groups-g3/10 text-groups-g3 mb-4 inline-block">Community Plan</span>
            <h1 className="section-title text-white mb-4">
              Community <span className="gold-text">Engagement Plan</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
              Dedicated programs for all 7 community groups — from Little Champions aged 5 to Women's Wellness programs. Everyone belongs here.
            </p>
          </motion.div>

          {/* Wristband Legend */}
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {COMMUNITY_GROUPS.map(g => (
              <div key={g.id} className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: g.color }} />
                <span className="text-slate-300 text-xs">{g.wristband} — {g.ageRange}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Community Groups */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display font-bold text-2xl text-white">
              7 Community <span className="gold-text">Groups</span>
            </h2>
            <span className="text-slate-brand text-sm">Click a card to expand</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {COMMUNITY_GROUPS.map((group, i) => (
              <motion.div
                key={group.id}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <GroupCard
                  group={group}
                  isExpanded={expandedGroup === group.id}
                  onClick={toggleGroup}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Directory */}
      <section id="activities" className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="tag bg-gold/10 text-gold mb-3 inline-block">20+ Activities</span>
            <h2 className="section-title text-white">Activities <span className="gold-text">Directory</span></h2>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-gold text-navy'
                    : 'glass text-slate-300 hover:text-white'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-2 text-xs opacity-70">
                    ({ACTIVITIES.filter(a => a.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
            layout
          >
            <AnimatePresence>
              {filtered.map((activity, i) => (
                <motion.div
                  key={activity.name}
                  className="card text-center group h-full flex flex-col"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.03 }}
                  layout
                >
                  <div className="text-4xl mb-2 transition-transform group-hover:scale-110 duration-300">
                    {activity.icon}
                  </div>
                  <div className="font-semibold text-white text-sm">{activity.name}</div>
                  <div className="text-xs mt-1" style={{ color: CATEGORY_COLORS[activity.category] }}>
                    {activity.category}
                  </div>
                  <div className="text-slate-600 text-xs mt-1">Ages: {activity.ages}</div>
                  <div className="text-slate-700 text-xs">{activity.difficulty}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              🛡️ Safety & <span className="gold-text">Guidelines</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: '👶', title: 'Children Under 7',
                  points: ['Parent/guardian must be present at all times', 'Dedicated child-safe activity zones', 'Wristbands include parent contact info', 'Regular headcounts every 30 minutes'],
                  color: '#A78BFA',
                },
                {
                  icon: '🏥', title: 'Medical Support',
                  points: ['Qualified first aid at every venue', 'Medical center in Hall 7', 'Emergency medication available', 'Ambulance on standby'],
                  color: '#EF4444',
                },
                {
                  icon: '💧', title: 'Hydration & Nutrition',
                  points: ['Water stations at every venue', 'Breaks every 45 minutes minimum', 'Food Court available all day', 'No outside food in competition zones'],
                  color: '#0891B2',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="glass-dark rounded-2xl p-6 h-full"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ borderTop: `3px solid ${item.color}` }}
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-display font-bold text-white mb-3">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                        <span style={{ color: item.color }}>✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
