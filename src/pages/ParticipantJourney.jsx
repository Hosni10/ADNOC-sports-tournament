import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JOURNEY_STAGES } from '../data/data';
import JourneyTimeline from '../components/ui/JourneyTimeline';

function StageCard({ stage, index, isActive, onClick }) {
  return (
    <motion.div
      className="cursor-pointer rounded-2xl p-5 transition-all border"
      style={{
        background: isActive ? `${stage.color}15` : 'rgba(255,255,255,0.02)',
        borderColor: isActive ? `${stage.color}50` : 'rgba(255,255,255,0.06)',
      }}
      onClick={() => onClick(stage)}
      whileHover={{ scale: 1.02 }}
      layout
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 font-black"
          style={{ background: `${stage.color}20`, color: stage.color }}
        >
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xl">{stage.icon}</span>
            <h3 className="font-display font-bold text-white">{stage.name}</h3>
          </div>
          <div className="text-slate-brand text-xs">{stage.location}</div>
          <div className="text-slate-600 text-xs mt-0.5">⏱ {stage.duration}</div>
        </div>
        <motion.div
          animate={{ rotate: isActive ? 90 : 0 }}
          className="text-slate-600 flex-shrink-0"
        >
          →
        </motion.div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t"
            style={{ borderColor: `${stage.color}20` }}
          >
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">{stage.description}</p>

            <div className="space-y-2 mb-4">
              <div className="text-xs font-semibold text-white mb-2">Step-by-Step:</div>
              {stage.steps.map((step, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: `${stage.color}30`, color: stage.color }}
                  >
                    {i + 1}
                  </div>
                  <span className="text-slate-300">{step}</span>
                </motion.div>
              ))}
            </div>

            <div className="glass rounded-xl p-3 mb-3">
              <div className="text-xs font-semibold text-gold mb-1">💡 Tip</div>
              <div className="text-slate-300 text-xs">{stage.tips}</div>
            </div>

            <div className="flex items-center gap-2 text-xs text-teal-brand">
              <span>📞</span>
              <span>{stage.staffContact}</span>
            </div>

            {stage.accessible && (
              <div className="flex items-center gap-2 text-xs text-groups-g3 mt-2">
                <span>♿</span>
                <span>Wheelchair accessible</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ParticipantJourney() {
  const [activeStage, setActiveStage] = useState(JOURNEY_STAGES[0]);

  const handleStageClick = (stage) => {
    setActiveStage(prev => prev?.id === stage.id ? null : stage);
  };

  const handleTimelineSelect = (stage) => {
    setActiveStage(stage);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #0891B2 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="tag bg-teal-brand/10 text-teal-brand mb-4 inline-block">Your Journey</span>
            <h1 className="section-title text-white mb-4">
              Your <span className="gold-text">Participant Journey</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
              From arrival to activity — a complete 7-stage guide to ensure your tournament day runs seamlessly. Kit Collection happens at Stage 4, before you change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey overview */}
      <section className="bg-navy">
        <div className="container-custom px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <JourneyTimeline
              stages={JOURNEY_STAGES}
              activeStage={activeStage}
              onStageSelect={handleTimelineSelect}
            />
          </motion.div>
        </div>
      </section>

      {/* Journey Stages Detail */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Stages list */}
            <div className="lg:col-span-3 space-y-3">
              <h2 className="font-display font-bold text-2xl text-white mb-6">
                7-Stage Journey — <span className="gold-text">Click to Explore</span>
              </h2>
              {JOURNEY_STAGES.map((stage, i) => (
                <StageCard
                  key={stage.id}
                  stage={stage}
                  index={i}
                  isActive={activeStage?.id === stage.id}
                  onClick={handleStageClick}
                />
              ))}
            </div>

            {/* Sidebar: Tips & Essentials */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-lg mb-2">Total Estimated Time</h3>
                <div className="font-display font-bold text-2xl gold-text">~60–90 mins</div>
                <div className="text-slate-600 text-xs">Before your first activity</div>
              </div>

              {/* What to bring */}
              <div className="glass-dark rounded-2xl p-6">
                <h3 className="font-display font-bold text-white text-lg mb-4">What to Bring ✅</h3>
                <div className="space-y-2">
                  {[
                    { icon: '🪪', text: 'ADNOC Employee ID' },
                    { icon: '📧', text: 'Registration confirmation' },
                    { icon: '💧', text: 'Water bottle (refills available)' },
                    { icon: '👟', text: 'Sport-specific footwear' },
                    { icon: '🩳', text: 'Comfortable sports attire' },
                    { icon: '🔒', text: 'Personal padlock (optional)' },
                    { icon: '📱', text: 'Charged mobile phone' },
                    { icon: '💊', text: 'Personal medication (if needed)' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <span className="text-base">{item.icon}</span>
                      <span className="text-slate-300">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency */}
              <div className="rounded-2xl p-6 border border-red-500/20" style={{ background: 'rgba(239,68,68,0.05)' }}>
                <h3 className="font-display font-bold text-white text-lg mb-3">🚨 Emergency Contacts</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Event Emergency', number: '+971-2-XXX-0001', color: '#EF4444' },
                    { label: 'Medical Station', number: 'Ext. 999', color: '#F59E0B' },
                    { label: 'Lost & Found', number: 'Ext. 150', color: '#0891B2' },
                    { label: 'Security', number: 'Ext. 200', color: '#10B981' },
                  ].map((c, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{c.label}</span>
                      <span className="font-bold" style={{ color: c.color }}>{c.number}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
