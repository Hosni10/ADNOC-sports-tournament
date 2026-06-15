import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroQuickStart from '../components/ui/HeroQuickStart';
import CountdownTimer from '../components/ui/CountdownTimer';
import StatCard from '../components/ui/StatCard';
import { SPORTS, TOURNAMENT_STATS, COMMUNITY_GROUPS } from '../data/data';

const STATS = [
  { icon: '👥', value: `${TOURNAMENT_STATS.totalParticipants.toLocaleString()}+`, label: 'Participants', sublabel: 'Athletes & Community', color: '#D4A574' },
  { icon: '🏅', value: String(TOURNAMENT_STATS.totalSports), label: 'Sports', sublabel: 'Disciplines', color: '#0891B2' },
  { icon: '🎯', value: String(TOURNAMENT_STATS.totalMatches), label: 'Matches', sublabel: 'Across 6 Days', color: '#10B981' },
  { icon: '🏆', value: `${TOURNAMENT_STATS.edition}st`, label: 'Edition', sublabel: 'Years of Excellence', color: '#A78BFA' },
  { icon: '📅', value: '6', label: 'Days', sublabel: `${TOURNAMENT_STATS.kitDistribution.start}–27, ${TOURNAMENT_STATS.dates.year}`, color: '#EA580C' },
  { icon: '🌐', value: String(TOURNAMENT_STATS.communityGroups), label: 'Communities', sublabel: 'Age Groups', color: '#FBBF24' },
];

const AUDIENCE_CARDS = [
  {
    icon: '🏃', title: 'For Participants', color: '#0891B2',
    desc: 'Athletes, coaches, and team leaders get your schedule, kit info, and journey guide.',
    links: [
      { label: 'Your Journey', path: '/journey' },
      { label: 'Kit Collection', path: '/kit' },
      { label: 'Schedule', path: '/schedule' },
    ]
  },
  {
    icon: '👨‍👩‍👧', title: 'Families & Community', color: '#10B981',
    desc: 'Discover community activities for all ages from 5-year-olds to adults.',
    links: [
      { label: 'Community Groups', path: '/community' },
      { label: 'Activities', path: '/community#activities' },
      { label: 'Schedule', path: '/schedule' },
    ]
  },
  {
    icon: '📋', title: 'Staff & Volunteers', color: '#D4A574',
    desc: 'Access operational guides, role assignments, and real-time event coordination.',
    links: [
      { label: 'Staff Guide', path: '/staff' },
      { label: 'Venue Map', path: '/venue' },
      { label: 'Procedures', path: '/staff#procedures' },
    ]
  },
  {
    icon: '📢', title: 'Sponsors & Media', color: '#A78BFA',
    desc: 'Media resources, sponsorship information, and live event coverage.',
    links: [
      { label: 'Media Kit', path: '/sponsors' },
      { label: 'Live Scores', path: '/schedule' },
      { label: 'Statistics', path: '/tournament' },
    ]
  },
];

function Particle({ style }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={style}
      animate={{
        y: [0, -30, 0],
        opacity: [0.3, 0.8, 0.3],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        delay: Math.random() * 2,
      }}
    />
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Generate particle data once
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    style: {
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      background: i % 3 === 0 ? '#D4A574' : i % 3 === 1 ? '#0891B2' : '#10B981',
    }
  }));

  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map(p => <Particle key={p.id} style={p.style} />)}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy" />
        </div>

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="container-custom w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20 pb-10">
            {/* Text content */}
            <div className="order-2 lg:order-1">
              <motion.div
                className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-gold text-sm font-semibold">June 22–27, 2026 · ADNEC Abu Dhabi</span>
              </motion.div>

              <motion.h1
                className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-white">ADNOC</span>
                <br />
                <span className="gold-text">Sports</span>
                <br />
                <span className="text-white">Tournament</span>
                <br />
                <span className="text-white/60 text-4xl sm:text-5xl">2026</span>
              </motion.h1>

              <motion.p
                className="text-slate-300 text-lg max-w-md mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                31 years of sporting excellence. 1,226+ participants, 13 disciplines, and 488 matches across 6 unforgettable days.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4 mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link to="/tournament" className="btn-primary">
                  Explore Tournament →
                </Link>
                <Link to="/schedule" className="btn-secondary">
                  View Schedule
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-slate-brand text-sm mb-3 font-medium">⏳ Tournament begins in:</div>
                <CountdownTimer targetDate={TOURNAMENT_STATS.eventDate} />
              </motion.div>
            </div>

            {/* Quick start panel */}
            <motion.div
              className="order-1 lg:order-2 min-h-[420px] lg:min-h-[520px]"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <HeroQuickStart />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <div className="text-xs">Scroll</div>
            <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ── Key Stats ── */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="tag bg-gold/10 text-gold mb-3 inline-block">By The Numbers</span>
            <h2 className="section-title text-white">Tournament <span className="gold-text">at a Glance</span></h2>
            <p className="section-subtitle mx-auto">Everything you need to know about the 31st ADNOC Sports Tournament.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STATS.map((s, i) => (
              <StatCard key={i} {...s} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Sports ── */}
      <section className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span className="tag bg-teal-brand/10 text-teal-brand mb-3 inline-block">13 Disciplines</span>
              <h2 className="section-title text-white">Featured <span className="gold-text">Sports</span></h2>
            </div>
            <Link to="/tournament" className="btn-outline whitespace-nowrap">View All Sports →</Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {SPORTS.slice(0, 10).map((sport, i) => (
              <motion.div
                key={sport.id}
                className="card group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.03 }}
              >
                <div
                  className="text-4xl mb-3 block text-center transition-transform group-hover:scale-125 duration-300"
                >
                  {sport.icon}
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-white text-sm">{sport.name}</div>
                  <div
                    className="text-xs font-semibold mt-1"
                    style={{ color: sport.color }}
                  >
                    {sport.participants} participants
                  </div>
                  <div className="text-slate-600 text-xs mt-0.5">{sport.matches} matches</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Audience Navigation ── */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="tag bg-orange-brand/10 text-orange-brand mb-3 inline-block">Who Are You?</span>
            <h2 className="section-title text-white">Find Your <span className="gold-text">Path</span></h2>
            <p className="section-subtitle mx-auto">Everything organized for your specific role and needs.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AUDIENCE_CARDS.map((card, i) => (
              <motion.div
                key={i}
                className="glass-dark rounded-2xl p-6 group hover:border-white/20 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{ borderTop: `3px solid ${card.color}` }}
              >
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{card.title}</h3>
                <p className="text-slate-brand text-sm mb-4 leading-relaxed">{card.desc}</p>
                <div className="flex flex-col gap-2">
                  {card.links.map((link, j) => (
                    <Link
                      key={j}
                      to={link.path}
                      className="text-sm flex items-center gap-2 transition-colors"
                      style={{ color: card.color }}
                    >
                      <span>→</span>
                      <span className="hover:underline">{link.label}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Highlights ── */}
      <section className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span className="tag bg-groups-g3/20 text-groups-g3 mb-3 inline-block">Community</span>
              <h2 className="section-title text-white">7 Community <span className="gold-text">Groups</span></h2>
            </div>
            <Link to="/community" className="btn-outline whitespace-nowrap">Explore Community →</Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {COMMUNITY_GROUPS.map((group, i) => (
              <motion.div
                key={group.id}
                className="rounded-2xl p-5 cursor-pointer transition-all hover:-translate-y-1"
                style={{ background: group.bgColor, border: `1px solid ${group.color}30` }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{group.icon}</span>
                  <span
                    className="text-xs font-bold px-2 py-1 rounded-full"
                    style={{ background: `${group.color}30`, color: group.color }}
                  >
                    {group.wristband}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-base mb-1">{group.name}</h3>
                <p className="text-slate-400 text-xs mb-2">{group.ageRange}</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm" style={{ color: group.color }}>{group.participants}</span>
                  <span className="text-slate-500 text-xs">participants</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-mid to-navy-light" />
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, #D4A574 0%, transparent 50%), radial-gradient(circle at 70% 50%, #0891B2 0%, transparent 50%)'
          }}
        />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-4">
              Ready to <span className="gold-text">Compete?</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Join 1,226+ participants in the 31st edition of the ADNOC Sports Tournament. Your journey starts here.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/journey" className="btn-primary text-lg py-4 px-10">
                Start Your Journey
              </Link>
              <Link to="/schedule" className="btn-secondary text-lg py-4 px-10">
                View Full Schedule
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
