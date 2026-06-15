import { useState } from 'react';
import { motion } from 'framer-motion';
import { SPORTS } from '../data/data';

// Tournament structure (verified from Excel Planner + Kit Distribution PDF):
// June 22–25 (1PM–6PM): Kit Distribution & Community Activation — NO competition matches
// June 26:              Opening Ceremony + Day 1 of competition
// June 26+:             Main tournament matches (multi-week)
//
// IMPORTANT: Match fixtures, team names, and exact scores must come from the
// official ADNOC registration system / tournament management software.
// The placeholder matches below show the correct SPORTS and VENUES only.
// Replace team names and fixture data with actual registered team data.

const PRE_EVENT_DAYS = ['June 22', 'June 23', 'June 24'];
// Competition period: June 25 – July 14, 2026 (confirmed from official Flyers document)
// June 25: tournament opens + Opening Ceremony (Football, Volleyball, Handball, Padel Men start)
// June 26: Opening Ceremony continuation (no sport matches in flyer data)
const COMPETITION_DAYS = [
  'June 25', 'June 26', 'June 27', 'June 28', 'June 29', 'June 30',
  'July 1', 'July 2', 'July 3', 'July 4', 'July 5',
  'July 6', 'July 7', 'July 8', 'July 9', 'July 10',
  'July 11', 'July 12', 'July 13', 'July 14',
];
const ALL_DAYS = [...PRE_EVENT_DAYS, ...COMPETITION_DAYS];

// Sports with verified halls from official Flyers document + Kit Distribution PDF p.6
// Competition dates per sport confirmed from official Flyers document
// Team names are PLACEHOLDERS — replace with actual registered team names from ADNOC system
const SPORT_FIXTURES = {
  'Football':          { hall: 'Halls 10 & 11', teams: ['Team TBC', 'Team TBC'], format: '5v5 Group Stage + Knockout', color: '#10B981', icon: '⚽', dates: ['June 25', 'June 29', 'June 30', 'July 1', 'July 2', 'July 6', 'July 7', 'July 9', 'July 13', 'July 14'] },
  'Handball':          { hall: 'Hall 3', teams: ['Team TBC', 'Team TBC'], format: 'Group Stage + Knockout', color: '#EF4444', icon: '🤾', dates: ['June 25', 'June 29', 'June 30', 'July 1', 'July 2', 'July 6', 'July 8', 'July 13'] },
  'Basketball':        { hall: 'Hall 4', teams: ['Team TBC', 'Team TBC'], format: 'Group Stage + Knockout', color: '#EA580C', icon: '🏀', dates: ['June 28', 'June 30', 'July 2', 'July 6', 'July 8', 'July 13'] },
  'Volleyball':        { hall: 'Hall 4', teams: ['Team TBC', 'Team TBC'], format: 'Group Stage + Knockout', color: '#3B82F6', icon: '🏐', dates: ['June 25', 'June 27', 'June 29', 'July 1', 'July 6', 'July 7', 'July 9', 'July 13'] },
  'Cricket (Action)':  { hall: 'Hall 6', teams: ['Team TBC', 'Team TBC'], format: 'Action Cricket — Group + Knockout', color: '#D97706', icon: '🏏', dates: ['June 27', 'June 29', 'July 1', 'July 4', 'July 6', 'July 11'] },
  'Padel (Men)':       { hall: 'Hall 2', teams: ['Pair TBC', 'Pair TBC'], format: 'Doubles Knockout', color: '#06B6D4', icon: '🎾', dates: ['June 25', 'June 27', 'June 30', 'July 2', 'July 5', 'July 7', 'July 9', 'July 12'] },
  'Padel (Women)':     { hall: 'Hall 2', teams: ['Pair TBC', 'Pair TBC'], format: 'Doubles Knockout', color: '#F472B6', icon: '🎾', dates: ['June 27', 'June 30', 'July 2', 'July 5', 'July 7', 'July 9'] },
  'Badminton (Men)':   { hall: 'Hall 2', teams: ['Pair TBC', 'Pair TBC'], format: 'Doubles Knockout (64)', color: '#FBBF24', icon: '🏸', dates: ['June 27', 'June 29', 'June 30', 'July 2', 'July 6', 'July 8', 'July 12'] },
  'Badminton (Women)': { hall: 'Hall 2', teams: ['Pair TBC', 'Pair TBC'], format: 'Doubles Knockout', color: '#FB923C', icon: '🏸', dates: ['June 29', 'July 1', 'July 7', 'July 9', 'July 12'] },
  'Chess':             { hall: 'Hall 6', teams: ['Player TBC', 'Player TBC'], format: 'Knockout — Men/Women/Kids', color: '#8B5CF6', icon: '♟️', dates: ['July 7', 'July 9'] },
  'Jiu-Jitsu':         { hall: 'Hall 12', teams: ['Athlete TBC', 'Athlete TBC'], format: 'Knockout by Weight Category', color: '#EC4899', icon: '🥋', dates: ['July 4'] },
  'MyWhoosh Cycling':  { hall: 'Hall 10', teams: ['Rider TBC', 'Rider TBC'], format: 'Road Race / Hill Climb / TTT', color: '#0891B2', icon: '🚴', dates: ['July 3', 'July 4', 'July 5', 'July 10', 'July 11', 'July 12'] },
  'Hyrox':             { hall: 'ADNEC — Hall X', teams: ['Athlete TBC', 'Athlete TBC'], format: 'Individual + Team — Best Timing', color: '#A78BFA', icon: '🏋️', dates: ['July 11', 'July 12'] },
};

// Placeholder fixture generator — uses confirmed competition dates from official Flyers document
// REPLACE team names with actual registered team data from ADNOC system
const generatePlaceholderSchedule = () => {
  const matches = [];
  let id = 1;

  Object.entries(SPORT_FIXTURES).forEach(([sportName, sport]) => {
    sport.dates.forEach((day) => {
      const matchesPerSport = sportName.includes('Football') ? 8 : sportName.includes('Padel') || sportName.includes('Badminton') ? 12 : 4;
      for (let i = 0; i < matchesPerSport; i++) {
        const hour = 16 + Math.floor((i * 2) / matchesPerSport * 6);
        const minute = i % 2 === 0 ? '00' : '30';
        matches.push({
          id: id++,
          day,
          sport: sportName,
          icon: sport.icon,
          color: sport.color,
          time: `${hour}:${String(minute).padStart(2, '0')}`,
          team1: `[Team A — ${sportName}]`,
          team2: `[Team B — ${sportName}]`,
          score1: null,
          score2: null,
          venue: sport.hall,
          status: 'scheduled',
          isPlaceholder: true,
        });
      }
    });
  });
  return matches;
};

const ALL_MATCHES = generatePlaceholderSchedule();

const STATUS_CONFIG = {
  scheduled: { label: 'Scheduled', color: '#64748B', dot: '#64748B' },
  live: { label: 'LIVE', color: '#10B981', dot: '#10B981' },
  completed: { label: 'Completed', color: '#D4A574', dot: '#D4A574' },
};

function MatchCard({ match }) {
  const status = STATUS_CONFIG[match.status];
  return (
    <motion.div
      className="glass-dark rounded-xl p-4 group hover:border-white/20 transition-all"
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span>{match.icon}</span>
          <span className="text-slate-400 text-xs">{match.sport}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: status.dot, animation: match.status === 'live' ? 'pulse 1s infinite' : 'none' }}
          />
          <span className="text-xs font-semibold" style={{ color: status.color }}>{status.label}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-white">{match.team1}</div>
        <div className="text-center px-2">
          {match.status === 'scheduled' ? (
            <div className="font-display font-bold text-slate-500 text-sm">{match.time}</div>
          ) : (
            <div className="font-display font-black text-white text-lg">
              {match.score1 ?? '-'} — {match.score2 ?? '-'}
            </div>
          )}
        </div>
        <div className="text-sm font-medium text-white text-right">{match.team2}</div>
      </div>

      <div className="mt-2 text-slate-600 text-xs truncate">{match.venue}</div>
    </motion.div>
  );
}

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState('June 25');
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [search, setSearch] = useState('');

  const sports = ['All', ...Object.keys(SPORT_FIXTURES)];
  const statuses = ['All', 'scheduled', 'live', 'completed'];

  const filtered = ALL_MATCHES.filter(m =>
    m.day === selectedDay &&
    (selectedSport === 'All' || m.sport === selectedSport) &&
    (selectedStatus === 'All' || m.status === selectedStatus) &&
    (!search || m.team1.toLowerCase().includes(search.toLowerCase()) || m.team2.toLowerCase().includes(search.toLowerCase()) || m.sport.toLowerCase().includes(search.toLowerCase()))
  );

  // Daily stats
  const dayMatches = ALL_MATCHES.filter(m => m.day === selectedDay);
  const liveCount = dayMatches.filter(m => m.status === 'live').length;
  const completedCount = dayMatches.filter(m => m.status === 'completed').length;

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 40% 50%, #3B82F6 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-blue-500/10 text-blue-400 mb-4 inline-block">Match Schedule</span>
            <h1 className="section-title text-white mb-4">
              Schedule & <span className="gold-text">Fixtures</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              13 sports disciplines across the ADNOC Sports Tournament 2026. Kit Distribution runs June 22–24 (1–6 PM). Tournament period: June 25 – July 14, 2026.
            </p>
          </motion.div>

          {/* Pre-event notice */}
          <div className="mt-6 p-3 rounded-xl border border-gold/20 bg-gold/5 text-sm text-slate-300">
            <span className="text-gold font-semibold">June 22–24 (1PM–6PM):</span> Kit Distribution &amp; Community Activation at ADNEC.
            <span className="ml-2 text-gold font-semibold">June 25:</span> Tournament opens — Opening Ceremony + first competition matches.
            <span className="ml-2 text-gold font-semibold">July 14:</span> Final — last match day.
          </div>

          {/* Day selector */}
          <div className="flex flex-wrap gap-2 mt-4 overflow-x-auto pb-1">
            {PRE_EVENT_DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  selectedDay === day
                    ? 'bg-teal-600 text-white font-bold'
                    : 'glass text-slate-500 hover:text-slate-300 cursor-default'
                }`}
              >
                {day}
                <span className="ml-2 text-xs bg-teal-500/20 text-teal-400 px-1.5 py-0.5 rounded-full">Kit Dist.</span>
              </button>
            ))}
            {COMPETITION_DAYS.map((day, i) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  selectedDay === day
                    ? 'bg-gold text-navy font-bold shadow-lg shadow-gold/30'
                    : 'glass text-slate-300 hover:text-white'
                }`}
              >
                {day}
                {i === 0 && <span className="ml-2 text-xs bg-groups-g3/20 text-groups-g3 px-1.5 py-0.5 rounded-full">Opening</span>}
                {day === 'July 14' && <span className="ml-2 text-xs bg-gold/20 text-gold px-1.5 py-0.5 rounded-full">Final</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Matches */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Total Matches', value: dayMatches.length, color: '#D4A574' },
              { label: 'Live Now', value: liveCount, color: '#10B981' },
              { label: 'Completed', value: completedCount, color: '#64748B' },
              { label: 'Upcoming', value: dayMatches.length - liveCount - completedCount, color: '#3B82F6' },
            ].map((s, i) => (
              <div key={i} className="glass-dark rounded-xl p-3 text-center">
                <div className="font-display font-bold text-2xl" style={{ color: s.color }}>{s.value}</div>
                <div className="text-slate-600 text-xs">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="text"
              placeholder="Search teams or sports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-gold/50"
            />
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="bg-navy-light border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-gold/50"
            >
              {sports.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-navy-light border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-gold/50"
            >
              {statuses.map(s => <option key={s} value={s} className="capitalize">{s === 'All' ? 'All Status' : STATUS_CONFIG[s]?.label}</option>)}
            </select>
          </div>

          {/* Match grid */}
          <div className="text-slate-brand text-sm mb-2">
            Showing {filtered.length} of {dayMatches.length} fixtures on {selectedDay}
          </div>

          {/* Pre-event day notice */}
          {PRE_EVENT_DAYS.includes(selectedDay) && (
            <div className="mb-4 p-4 rounded-xl border border-teal-500/30 bg-teal-500/5 text-slate-300 text-sm">
              <div className="font-semibold text-teal-400 mb-1">{selectedDay} — Kit Distribution & Community Activation</div>
              No competition matches on this day. Players collect kits at their assigned hall (1:00 PM – 6:00 PM).
              Community groups participate in activities from 4:00 PM – 10:00 PM.
            </div>
          )}
          {/* June 26 — Opening Ceremony only */}
          {selectedDay === 'June 26' && (
            <div className="mb-4 p-4 rounded-xl border border-gold/30 bg-gold/5 text-slate-300 text-sm">
              <div className="font-semibold text-gold mb-1">June 26 — Opening Ceremony</div>
              Opening Ceremony day. Competition matches begin from June 25 (select that date to view Day 1 fixtures).
            </div>
          )}

          {/* Placeholder data notice */}
          {filtered.some(m => m.isPlaceholder) && (
            <div className="mb-4 p-3 rounded-xl border border-gold/20 bg-gold/5 text-slate-400 text-xs">
              Team names shown are placeholders. Actual fixture data will be populated from the official ADNOC tournament management system.
            </div>
          )}

          {filtered.length > 0 && !PRE_EVENT_DAYS.includes(selectedDay) && selectedDay !== 'June 26' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.slice(0, 60).map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : !PRE_EVENT_DAYS.includes(selectedDay) && selectedDay !== 'June 26' ? (
            <div className="text-center py-16 text-slate-600">
              <div className="text-5xl mb-4">🔍</div>
              <div className="text-lg">No fixtures found</div>
              <div className="text-sm mt-1">Try adjusting your filters</div>
            </div>
          ) : null}

          {filtered.length > 60 && (
            <div className="text-center mt-8 text-slate-600 text-sm">
              Showing 60 of {filtered.length} matches. Use filters to narrow down.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
