import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import KitRouteGuide from '../components/ui/KitRouteGuide';
import {
  COLLECTION_INFO, SPORT_ROUTING, PLAYER_JOURNEY_STEPS,
  TRACKER_STATUSES, CATEGORIES, getKitRoute,
} from '../data/kitDistribution';

function SportButton({ sport, isSelected, onClick }) {
  return (
    <motion.button
      onClick={() => onClick(sport)}
      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all border"
      style={{
        background: isSelected ? `${sport.color}20` : 'rgba(255,255,255,0.03)',
        borderColor: isSelected ? sport.color : 'rgba(255,255,255,0.08)',
        color: isSelected ? sport.color : '#94A3B8',
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="text-lg">{sport.icon}</span>
      <span className="leading-tight text-left">
        <span className="block">{sport.sport}</span>
        {isSelected && (
          <span className="text-xs opacity-70 font-normal">{sport.kitType}</span>
        )}
      </span>
      {isSelected && <span className="ml-auto text-xs">✓</span>}
    </motion.button>
  );
}

function CategoryCard({ cat, isSelected, onClick }) {
  return (
    <motion.button
      onClick={() => onClick(cat)}
      className="rounded-xl p-4 text-left transition-all w-full"
      style={{
        background: isSelected ? `${cat.color}15` : 'rgba(255,255,255,0.03)',
        border: `2px solid ${isSelected ? cat.color : 'rgba(255,255,255,0.06)'}`,
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">{cat.icon}</span>
        <div>
          <div className="font-bold text-white text-sm">{cat.name}</div>
          <div className="text-xs font-semibold" style={{ color: cat.color }}>{cat.kitType}</div>
        </div>
        {isSelected && <div className="ml-auto w-4 h-4 rounded-full flex items-center justify-center" style={{ background: cat.color }}>
          <span className="text-white text-xs">✓</span>
        </div>}
      </div>
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="pt-2 border-t border-white/10"
        >
          <div className="text-xs text-slate-400 leading-relaxed">{cat.rule}</div>
          <div className="mt-2 flex items-start gap-1.5 text-xs" style={{ color: cat.color }}>
            <span>📍</span>
            <span>{cat.collectionPoint}</span>
          </div>
        </motion.div>
      )}
    </motion.button>
  );
}

export default function KitDistribution() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSport, setSelectedSport] = useState(null);
  const [activeTab, setActiveTab] = useState('finder');

  const availableSports = selectedCategory
    ? SPORT_ROUTING.filter(s => s.category === selectedCategory.id)
    : [];

  const route = getKitRoute(selectedSport?.id, selectedCategory?.id);
  const effectiveSport = selectedSport || (selectedCategory ? { color: selectedCategory.color } : null);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(prev => prev?.id === cat.id ? null : cat);
    setSelectedSport(null);
  };

  const handleSportSelect = (sport) => {
    setSelectedSport(prev => prev?.id === sport.id ? null : sport);
  };

  return (
    <div className="min-h-screen pt-20">

      {/* ── Header ── */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #D4A574 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-gold/10 text-gold mb-4 inline-block">Kit Distribution</span>
            <h1 className="section-title text-white mb-3">
              Kit Collection <span className="gold-text">Guide</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mb-8 leading-relaxed">
              Tell us who you are and we&apos;ll show you exactly which desks and halls to visit — in the right order — to collect your kit.
            </p>

            {/* Key info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: '📅', label: 'Collection Days', value: COLLECTION_INFO.period },
                { icon: '⏰', label: 'Daily Hours', value: COLLECTION_INFO.dailyTiming },
                { icon: '👥', label: 'Total Players', value: `${COLLECTION_INFO.expectedPlayers.toLocaleString()}` },
                { icon: '⚡', label: 'Target Flow', value: COLLECTION_INFO.targetFlow },
              ].map((info, i) => (
                <motion.div key={i} className="glass-dark rounded-xl p-3 flex items-center gap-3"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                  <span className="text-xl">{info.icon}</span>
                  <div>
                    <div className="text-slate-500 text-xs">{info.label}</div>
                    <div className="font-bold text-white text-sm">{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Main rules */}
            <div className="flex flex-wrap gap-3 mt-4">
              {COLLECTION_INFO.mainRules.map((rule, i) => (
                <div key={i} className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1">
                  <span className="text-red-400 text-xs">⛔</span>
                  <span className="text-red-300 text-xs font-semibold">{rule}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Tab Navigation ── */}
      <div className="bg-navy-light border-b border-white/5 sticky top-[80px] z-30">
        <div className="container-custom">
          <div className="flex gap-1 py-2 overflow-x-auto">
            {[
              { id: 'finder', label: '👕 Find Your Route' },
              { id: 'process', label: '8-Step Process' },
              { id: 'rules', label: 'Staff Roles' },
              { id: 'tracker', label: 'Status Tracker' },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id ? 'bg-gold text-navy' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Route Finder Tab ── */}
      {activeTab === 'finder' && (
        <section className="section-padding bg-navy">
          <div className="container-custom">
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

              {/* Left sidebar: Category + Sport selector */}
              <div className="xl:col-span-1 space-y-5">
                {/* Step 1: Category */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-navy text-xs font-black">1</div>
                    <div className="font-display font-bold text-white">Select Category</div>
                  </div>
                  <div className="space-y-2">
                    {CATEGORIES.map(cat => (
                      <CategoryCard key={cat.id} cat={cat}
                        isSelected={selectedCategory?.id === cat.id}
                        onClick={handleCategorySelect} />
                    ))}
                  </div>
                </div>

                {/* Step 2: Sport (adults only) */}
                <AnimatePresence>
                  {selectedCategory && availableSports.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 rounded-full bg-teal-brand flex items-center justify-center text-white text-xs font-black">2</div>
                        <div className="font-display font-bold text-white">Select Sport</div>
                      </div>
                      <div className="space-y-2">
                        {availableSports.map(sport => (
                          <SportButton key={sport.id} sport={sport}
                            isSelected={selectedSport?.id === sport.id}
                            onClick={handleSportSelect} />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Main: Route guide */}
              <div className="xl:col-span-3">
                <div className="glass-dark rounded-3xl overflow-hidden">
                  <KitRouteGuide
                    selectedCategory={selectedCategory}
                    selectedSport={selectedSport}
                    route={route}
                    color={effectiveSport?.color || '#D4A574'}
                    onReset={() => { setSelectedCategory(null); setSelectedSport(null); }}
                  />
                </div>

                {/* Hall/Office Quick Reference Table */}
                <div className="mt-6 glass-dark rounded-2xl overflow-hidden">
                  <div className="p-4 border-b border-white/5">
                    <div className="font-display font-bold text-white">Sport → Hall Lookup</div>
                    <div className="text-slate-500 text-xs">Tap your sport to auto-fill your route above</div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/5">
                          {['Sport', 'Playing Hall', 'Organizer Office', 'Staff', 'Notes'].map(h => (
                            <th key={h} className="text-left p-3 text-slate-500 text-xs font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SPORT_ROUTING.filter(s => s.category === 'adults').map((sport, i) => (
                          <motion.tr
                            key={sport.id}
                            className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                            style={selectedSport?.id === sport.id ? { background: `${sport.color}10` } : {}}
                            onClick={() => {
                              setSelectedCategory(CATEGORIES[0]);
                              setSelectedSport(s => s?.id === sport.id ? null : sport);
                            }}
                          >
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <span>{sport.icon}</span>
                                <span className="font-semibold text-white">{sport.sport}</span>
                              </div>
                            </td>
                            <td className="p-3 text-slate-300">{sport.playingHall}</td>
                            <td className="p-3">
                              <span className="font-bold" style={{ color: sport.color }}>{sport.organizerOffice}</span>
                            </td>
                            <td className="p-3 text-slate-400">{sport.staff}</td>
                            <td className="p-3 text-slate-500 text-xs">{sport.notes}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 8-Step Process Tab ── */}
      {activeTab === 'process' && (
        <section className="section-padding bg-navy">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="section-title text-white">Registered Player <span className="gold-text">Journey</span></h2>
                <p className="text-slate-brand mt-2">Follow these 8 steps from arrival to playing clearance</p>
              </div>

              {/* Best setup summary */}
              <div className="glass-dark rounded-2xl p-4 mb-8 flex flex-wrap items-center gap-2">
                <span className="text-gold text-sm font-semibold">Best Setup:</span>
                {['Registration Desk', 'Routing Desk', 'Organizer Office', 'Signature', 'Jersey Handover', 'Exit'].map((step, i, arr) => (
                  <span key={step} className="flex items-center gap-1">
                    <span className="text-white text-sm">{step}</span>
                    {i < arr.length - 1 && <span className="text-gold">→</span>}
                  </span>
                ))}
              </div>

              {/* Steps */}
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-gold via-teal-brand to-green-500 opacity-30 hidden sm:block" />

                <div className="space-y-4">
                  {PLAYER_JOURNEY_STEPS.map((step, i) => (
                    <motion.div
                      key={step.step}
                      className="flex gap-4 sm:gap-6"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                    >
                      {/* Step circle */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl relative z-10"
                        style={{ background: `${step.color}20`, border: `2px solid ${step.color}` }}>
                        {step.icon}
                      </div>

                      {/* Content */}
                      <div className="glass-dark rounded-2xl p-4 flex-1"
                        style={{ borderLeft: `3px solid ${step.color}` }}>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                            style={{ background: `${step.color}20`, color: step.color }}>
                            Step {step.step}
                          </span>
                          <h3 className="font-display font-bold text-white text-lg">{step.label}</h3>
                        </div>
                        <p className="text-slate-300 text-sm">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* No-exception rules */}
              <div className="mt-10 glass-dark rounded-2xl p-6 border border-red-500/20">
                <h3 className="font-display font-bold text-white text-lg mb-4">⛔ No Exception Rules</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { rule: 'No ID = No Kit', desc: 'Emirates ID / Company ID mandatory' },
                    { rule: 'No Signature = No Kit', desc: 'Delivery note must be signed before handover' },
                    { rule: 'Wrong Office = Send Back', desc: 'Direct to correct office, no cross-handover' },
                    { rule: 'Exceptions = Ops Manager Only', desc: 'No exceptions without Operations Manager approval' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/15">
                      <span className="text-red-400 mt-0.5">⛔</span>
                      <div>
                        <div className="font-bold text-red-300 text-sm">{item.rule}</div>
                        <div className="text-slate-500 text-xs">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Staff Roles Tab ── */}
      {activeTab === 'rules' && (
        <section className="section-padding bg-navy">
          <div className="container-custom max-w-3xl">
            <p className="text-slate-brand mb-8">
              Category rules are shown when you select a category in the Route Finder.
              For the full department structure, see the{' '}
              <Link to="/staff" className="text-gold hover:underline">Staff Operations Hub</Link>.
            </p>
            <h2 className="font-display font-bold text-2xl text-white mb-6">
              Kit Day <span className="gold-text">Staff Roles</span>
            </h2>
            <div className="space-y-3">
              {[
                { role: 'Registration Desk', icon: '📋', color: '#D4A574', duties: ['Welcome player and check ID', 'Confirm category and master list', 'Record check-in status', 'Route player to correct desk/office', 'Do NOT issue jersey from registration'] },
                { role: 'Organizer Office Staff', icon: '🏢', color: '#0891B2', duties: ['2 staff minimum at every office', 'Staff 1: list check + signature', 'Staff 2: stock + jersey handover', 'Keep stock separated by sport/size', 'Update tracker immediately'] },
                { role: 'Help Desk', icon: '❓', color: '#EF4444', duties: ['Handle missing names and late registration', 'Check ADNOC eligibility before QR/link', 'Escalate exceptions to Operations Manager', 'Do not approve without documents', 'Keep exception log'] },
                { role: 'Ushers / Marshals', icon: '🦺', color: '#10B981', duties: ['Guide players to correct location', 'Control queues and waiting areas', 'Prevent players entering wrong office', 'Support peak crowd flow', 'Keep routes clear'] },
                { role: 'Operations Manager', icon: '⭐', color: '#FBBF24', duties: ['Approve exceptions only when valid', 'Monitor staff and queues', 'Review daily stock reconciliation', 'Send daily report to core team', 'Close unresolved issues'] },
              ].map((staff, i) => (
                <motion.div key={i}
                  className="glass-dark rounded-xl p-4"
                  style={{ borderTop: `2px solid ${staff.color}30` }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl">{staff.icon}</span>
                    <div className="font-bold text-white text-sm">{staff.role}</div>
                  </div>
                  <ul className="space-y-1">
                    {staff.duties.map((d, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-slate-400">
                        <span style={{ color: staff.color }}>·</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Tracker Tab ── */}
      {activeTab === 'tracker' && (
        <section className="section-padding bg-navy">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display font-bold text-2xl text-white mb-6">
                Check-In & Play <span className="gold-text">Clearance Tracker</span>
              </h2>
              <p className="text-slate-brand mb-8">Every player must be checked-in → receive the correct jersey/bib → be marked cleared → then play</p>

              {/* Status flow */}
              <div className="space-y-3 mb-10">
                {TRACKER_STATUSES.map((status, i) => (
                  <motion.div
                    key={status.status}
                    className="rounded-2xl p-4 flex items-start gap-4"
                    style={{ background: status.bg, border: `1px solid ${status.color}25` }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0" style={{ background: status.color }} />
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <div className="font-bold text-sm" style={{ color: status.color }}>{status.status}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 mb-0.5">Meaning</div>
                        <div className="text-slate-300 text-xs">{status.meaning}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 mb-0.5">Action Required</div>
                        <div className="text-slate-300 text-xs">{status.action}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Delivery note template */}
              <div className="glass-dark rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center gap-3">
                  <span className="text-gold text-xl">📄</span>
                  <div>
                    <div className="font-bold text-white">Player Kit Handover Confirmation</div>
                    <div className="text-slate-500 text-xs">Use one sheet per player or one team sheet with multiple rows</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="border border-white/10 rounded-xl p-4 font-mono text-xs text-slate-400">
                    <div className="text-center font-bold text-white text-sm mb-4 uppercase tracking-wider">
                      PLAYER KIT HANDOVER CONFIRMATION
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                      {['Sport / Game', 'Team Name', 'Player Full Name', 'Player ID / Employee No.', 'Category', 'Jersey Size'].map(field => (
                        <div key={field} className="border-b border-white/5 pb-1">
                          <div className="text-slate-600 text-xs mb-1">{field}</div>
                          <div className="h-4 bg-white/3 rounded" />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {['Kit Items Received', 'Date', 'Collection Status'].map(field => (
                        <div key={field} className="border-b border-white/5 pb-1">
                          <div className="text-slate-600 text-xs mb-1">{field}</div>
                          <div className="h-4 bg-white/3 rounded" />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {['Player Name', 'Player Signature', 'Organizer Signature'].map(field => (
                        <div key={field} className="border-b border-white/5 pb-1">
                          <div className="text-slate-600 text-xs mb-1">{field}</div>
                          <div className="h-8 bg-white/3 rounded" />
                        </div>
                      ))}
                    </div>
                    <div className="text-center text-slate-500 text-xs pt-2 border-t border-white/5">
                      Confirmation: I confirm that I received the correct ADNOC Sports Tournament 2026 jersey / kit.
                    </div>
                    <div className="text-center mt-2 text-red-400 text-xs font-bold">
                      No Registration = No Jersey | No ID = No Jersey | No Signature = No Handover
                    </div>
                  </div>
                </div>
              </div>

              {/* Daily checklist */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { phase: 'Before Opening', icon: '🌅', color: '#F59E0B', items: ['Print latest master lists by category/sport/team', 'Sort stock by office, sport, size and category', 'Place signs and queue barriers', 'Brief staff on roles and escalation', 'Confirm QR / official link ready'] },
                  { phase: 'During Operation', icon: '⚡', color: '#0891B2', items: ['Check ID before any issue', 'Send player to correct collection point', 'Collect signature before handover', 'Update tracker live', 'Escalate missing names immediately'] },
                  { phase: 'Before Closing', icon: '🌙', color: '#A78BFA', items: ['Count remaining stock', 'Match stock with signed delivery notes', 'Close pending exceptions', 'Submit photos of signed sheets', 'Send daily report'] },
                ].map((phase, i) => (
                  <motion.div key={i} className="glass-dark rounded-2xl p-4"
                    style={{ borderTop: `3px solid ${phase.color}` }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{phase.icon}</span>
                      <div className="font-bold text-white text-sm">{phase.phase}</div>
                    </div>
                    <ul className="space-y-1.5">
                      {phase.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-slate-400">
                          <span style={{ color: phase.color }} className="mt-0.5">□</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
