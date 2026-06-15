import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STAFF_ROLES = [
  {
    department: 'Registration', icon: '📋', color: '#D4A574',
    roles: [
      { title: 'Registration Manager', responsibilities: ['Oversee all registration counters', 'Handle escalations', 'Ensure data accuracy'], contact: 'Ext. 102' },
      { title: 'Registration Staff', responsibilities: ['Verify participant identity', 'Process registrations', 'Issue confirmation slips'], count: 12 },
    ]
  },
  {
    department: 'Activity Coordination', icon: '⚽', color: '#0891B2',
    roles: [
      { title: 'Head Sport Coordinator', responsibilities: ['Coordinate all 13 sports', 'Manage sport-specific staff', 'Resolve disputes'], contact: 'Ext. 105' },
      { title: 'Sport Coordinator (per sport)', responsibilities: ['Manage match flow', 'Keep score records', 'Liaise with referees'], count: 13 },
      { title: 'Referee/Official', responsibilities: ['Enforce sport rules', 'Make final decisions', 'Ensure fair play'], count: 26 },
    ]
  },
  {
    department: 'Community Groups', icon: '👨‍👩‍👧', color: '#10B981',
    roles: [
      { title: 'Community Manager', responsibilities: ['Oversee all 7 community groups', 'Coordinate group activities', 'Parent liaison'], contact: 'Ext. 110' },
      { title: 'Team Manager (per group)', responsibilities: ['Lead assigned community group', 'Manage group schedule', 'Safety supervision'], count: 7 },
      { title: 'Activity Assistant', responsibilities: ['Support group activities', 'Participant assistance', 'Safety monitoring'], count: 20 },
    ]
  },
  {
    department: 'Kit Distribution', icon: '👕', color: '#A78BFA',
    roles: [
      { title: 'Kit Distribution Manager', responsibilities: ['Oversee collection counters', 'Manage inventory', 'Handle exchanges'], contact: 'Ext. 120' },
      { title: 'Kit Collection Staff', responsibilities: ['Verify identities', 'Process kit collection', 'Update system records'], count: 8 },
    ]
  },
  {
    department: 'Medical & Safety', icon: '🏥', color: '#EF4444',
    roles: [
      { title: 'Chief Medical Officer', responsibilities: ['Medical emergency response', 'Staff oversight', 'Ambulance coordination'], contact: 'Ext. 999' },
      { title: 'First Aid Attendant', responsibilities: ['First aid at venues', 'Minor injury treatment', 'Emergency escalation'], count: 16 },
    ]
  },
  {
    department: 'Operations & Logistics', icon: '🔧', color: '#FB923C',
    roles: [
      { title: 'Event Operations Manager', responsibilities: ['Overall event coordination', 'Staff deployment', 'Incident management'], contact: 'Ext. 100' },
      { title: 'Venue Coordinator', responsibilities: ['Hall setup and breakdown', 'Equipment management', 'Venue safety'], count: 6 },
    ]
  },
];

const PROCEDURES = [
  {
    title: 'Morning Setup', icon: '🌅', time: '6:00 AM',
    steps: ['Staff briefing at Hall 7 lobby', 'Equipment check and setup', 'System login verification', 'Position assignment confirmation'],
    color: '#F59E0B',
  },
  {
    title: 'Registration Open', icon: '🚪', time: '8:00 AM',
    steps: ['Open Registration Counters A-F', 'Begin participant verification', 'Issue wristbands to verified participants', 'Direct to changing areas'],
    color: '#0891B2',
  },
  {
    title: 'Activities Begin', icon: '⚡', time: '9:00 AM',
    steps: ['Sport coordinators at all venues', 'Community groups in designated zones', 'Medical staff fully deployed', 'Live updates begin'],
    color: '#10B981',
  },
  {
    title: 'End of Day', icon: '🌙', time: '6:00 PM',
    steps: ['Final match completions', 'Equipment collection and storage', 'Incident report submissions', 'Next-day briefing preparation'],
    color: '#A78BFA',
  },
];

export default function Staff() {
  const [expandedDept, setExpandedDept] = useState(null);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 40%, #FB923C 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-orange-brand/10 text-orange-brand mb-4 inline-block">Staff & Operations</span>
            <h1 className="section-title text-white mb-4">
              Staff <span className="gold-text">Operations Hub</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Complete operational guide for all staff, volunteers, and event coordinators. Role assignments, procedures, and contact information.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {[
                { label: 'Total Staff', value: '100+', color: '#D4A574' },
                { label: 'Departments', value: '6', color: '#0891B2' },
                { label: 'Coordinators', value: '30+', color: '#10B981' },
                { label: 'Volunteers', value: '50+', color: '#A78BFA' },
              ].map((s, i) => (
                <div key={i} className="glass-dark rounded-xl p-4 text-center">
                  <div className="font-display font-black text-3xl mb-1" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-slate-brand text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Staff Structure */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <h2 className="font-display font-bold text-2xl text-white mb-8">
            Department <span className="gold-text">Structure</span>
          </h2>
          <div className="space-y-4">
            {STAFF_ROLES.map((dept, i) => (
              <motion.div
                key={dept.department}
                className="glass-dark rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <button
                  onClick={() => setExpandedDept(prev => prev === dept.department ? null : dept.department)}
                  className="w-full p-5 flex items-center gap-4 hover:bg-white/5 transition-colors text-left"
                >
                  <div className="text-3xl">{dept.icon}</div>
                  <div className="flex-1">
                    <div className="font-display font-bold text-white text-lg">{dept.department}</div>
                    <div className="text-slate-500 text-sm">{dept.roles.length} roles</div>
                  </div>
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: dept.color }}
                  />
                  <motion.div
                    className="text-slate-500"
                    animate={{ rotate: expandedDept === dept.department ? 90 : 0 }}
                  >→</motion.div>
                </button>

                <AnimatePresence>
                  {expandedDept === dept.department && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-white/5"
                    >
                      <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {dept.roles.map((role, j) => (
                          <div
                            key={j}
                            className="glass rounded-xl p-4"
                            style={{ borderLeft: `2px solid ${dept.color}40` }}
                          >
                            <div className="font-semibold text-white text-sm mb-2">{role.title}</div>
                            {role.count && (
                              <div className="text-xs mb-2" style={{ color: dept.color }}>{role.count} positions</div>
                            )}
                            <ul className="space-y-1">
                              {role.responsibilities.map((r, k) => (
                                <li key={k} className="text-slate-400 text-xs flex items-start gap-1.5">
                                  <span style={{ color: dept.color }}>·</span>
                                  {r}
                                </li>
                              ))}
                            </ul>
                            {role.contact && (
                              <div className="mt-3 text-teal-brand text-xs">📞 {role.contact}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Procedures */}
      <section id="procedures" className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              📋 Daily <span className="gold-text">Procedures</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROCEDURES.map((proc, i) => (
                <motion.div
                  key={i}
                  className="glass-dark rounded-2xl p-6"
                  style={{ borderTop: `3px solid ${proc.color}` }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{proc.icon}</span>
                    <div>
                      <div className="font-display font-bold text-white">{proc.title}</div>
                      <div className="text-sm font-bold" style={{ color: proc.color }}>{proc.time}</div>
                    </div>
                  </div>
                  <ol className="space-y-2">
                    {proc.steps.map((step, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <span className="font-bold text-xs mt-0.5" style={{ color: proc.color }}>{j + 1}.</span>
                        <span className="text-slate-300">{step}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="font-display font-bold text-2xl text-white mb-6">
              🚨 Emergency <span className="gold-text">Contacts</span>
            </h2>
            <div className="glass-dark rounded-2xl p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { role: 'Event Director', contact: '+971-2-XXX-0100', type: 'Primary', color: '#D4A574' },
                  { role: 'Operations Manager', contact: 'Ext. 100', type: 'Operations', color: '#0891B2' },
                  { role: 'Medical Emergency', contact: 'Ext. 999', type: 'Medical', color: '#EF4444' },
                  { role: 'Security Control', contact: 'Ext. 200', type: 'Security', color: '#A78BFA' },
                  { role: 'ADNEC Facility Manager', contact: '+971-2-406-3000', type: 'Venue', color: '#FB923C' },
                  { role: 'Abu Dhabi Police', contact: '999', type: 'External', color: '#10B981' },
                ].map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 glass rounded-xl">
                    <div>
                      <div className="text-white text-sm font-semibold">{c.role}</div>
                      <div className="text-slate-600 text-xs">{c.type}</div>
                    </div>
                    <div className="font-bold" style={{ color: c.color }}>{c.contact}</div>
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
