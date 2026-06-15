import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPORTS, TOURNAMENT_STATS } from '../data/data';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const CUSTOM_TOOLTIP_STYLE = {
  background: '#1E293B',
  border: '1px solid rgba(212,165,116,0.2)',
  borderRadius: '12px',
  color: '#F8FAFC',
};

function SportCard({ sport, isSelected, onClick }) {
  return (
    <motion.div
      className="card cursor-pointer group"
      style={{ borderLeft: isSelected ? `3px solid ${sport.color}` : '3px solid transparent' }}
      onClick={() => onClick(sport)}
      whileHover={{ scale: 1.02 }}
      layout
    >
      <div className="flex items-start gap-3">
        <div
          className="text-3xl transition-transform group-hover:scale-110 duration-300 flex-shrink-0"
        >{sport.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-display font-bold text-white truncate">{sport.name}</h3>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
              style={{ background: `${sport.color}20`, color: sport.color }}>
              {sport.participants}
            </span>
          </div>
          <div className="text-slate-brand text-xs">{sport.format}</div>
          <div className="text-slate-600 text-xs">{sport.venue}</div>
        </div>
      </div>

      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-white/10"
          >
            <p className="text-slate-300 text-sm mb-3">{sport.description}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="glass rounded-lg p-2 text-center">
                <div className="font-bold text-white text-sm">{sport.matches}</div>
                <div className="text-slate-600 text-xs">Matches</div>
              </div>
              <div className="glass rounded-lg p-2 text-center">
                <div className="font-bold text-white text-sm">{sport.participants}</div>
                <div className="text-slate-600 text-xs">Participants</div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {sport.ageGroups.map(ag => (
                <span key={ag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-300">{ag}</span>
              ))}
            </div>
            <div className="mt-2 text-xs text-slate-brand">{sport.rules}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TournamentOverview() {
  const [selectedSport, setSelectedSport] = useState(null);

  const handleSportClick = (sport) => {
    setSelectedSport(prev => prev?.id === sport.id ? null : sport);
  };

  const pieData = SPORTS.map(s => ({ name: s.name, value: s.participants, color: s.color }));
  const barData = SPORTS.map(s => ({ name: s.name.substring(0, 6), participants: s.participants, matches: s.matches }));

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #D4A574 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="tag bg-gold/10 text-gold mb-4 inline-block">Tournament Overview</span>
            <h1 className="section-title text-white mb-4">
              13 Sports. 488 Matches. <span className="gold-text">One Tournament.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              The 31st ADNOC Sports Tournament brings together 1,226+ participants across 13 disciplines from June 25 to July 14, 2026 at ADNEC, Abu Dhabi.
            </p>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {[
              { label: 'Total Participants', value: `${TOURNAMENT_STATS.totalParticipants.toLocaleString()}+`, color: '#D4A574' },
              { label: 'Sports Disciplines', value: String(TOURNAMENT_STATS.totalSports), color: '#0891B2' },
              { label: 'Total Matches', value: String(TOURNAMENT_STATS.totalMatches), color: '#10B981' },
              { label: 'Community Groups', value: String(TOURNAMENT_STATS.communityGroups), color: '#A78BFA' },
            ].map((s, i) => (
              <div key={i} className="glass-dark rounded-2xl p-4 text-center">
                <div className="font-display font-black text-3xl mb-1" style={{ color: s.color }}>{s.value}</div>
                <div className="text-slate-brand text-sm">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sports Grid + Charts */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sports List */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-2xl text-white">Sports Directory</h2>
                <span className="text-slate-brand text-sm">Click to expand details</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPORTS.map(sport => (
                  <SportCard
                    key={sport.id}
                    sport={sport}
                    isSelected={selectedSport?.id === sport.id}
                    onClick={handleSportClick}
                  />
                ))}
              </div>
            </div>

            {/* Charts */}
            <div className="space-y-6">
              <div className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-lg mb-4">Participant Distribution</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={CUSTOM_TOOLTIP_STYLE}
                      formatter={(v) => [`${v} participants`, '']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-1 mt-2">
                  {SPORTS.slice(0, 6).map(s => (
                    <div key={s.id} className="flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                      <span className="text-slate-400 truncate">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-lg mb-4">Matches per Sport</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={barData.slice(0, 8)} layout="vertical" margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                    <XAxis type="number" tick={{ fill: '#64748B', fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" tick={{ fill: '#94A3B8', fontSize: 10 }} width={40} />
                    <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                    <Bar dataKey="matches" fill="#D4A574" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Event Timeline */}
              <div className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-lg mb-4">Event Timeline</h3>
                {[
                  { date: 'June 22–24', label: 'Kit Distribution (1–6 PM)', color: '#A78BFA', icon: '👕' },
                  { date: 'June 25', label: 'Opening Ceremony + Day 1', color: '#10B981', icon: '🏁' },
                  { date: 'June 26 – July 12', label: 'Main Competition Rounds', color: '#D4A574', icon: '🏆' },
                  { date: 'July 11–12', label: 'Hyrox Abu Dhabi', color: '#0891B2', icon: '💪' },
                  { date: 'July 13–14', label: 'Finals & Closing', color: '#EF4444', icon: '🎖️' },
                ].map((e, i) => (
                  <div key={i} className="flex items-center gap-3 mb-3">
                    <div className="text-xl w-8 text-center">{e.icon}</div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-semibold">{e.label}</div>
                      <div className="text-slate-600 text-xs">{e.date}, 2026</div>
                    </div>
                    <div className="w-2 h-2 rounded-full" style={{ background: e.color }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
