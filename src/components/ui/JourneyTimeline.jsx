import { motion } from 'framer-motion';

export default function JourneyTimeline({ stages, activeStage, onStageSelect }) {
  return (
    <div className="glass-dark rounded-3xl overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-white/5">
        <div className="font-display font-bold text-white text-lg">Your 7-Stage Journey</div>
        <div className="text-slate-brand text-sm mt-1">
          Tap a stage to see details below · Total time ~60–90 mins
        </div>
      </div>

      {/* Desktop: horizontal timeline */}
      <div className="hidden lg:block p-6 pb-8">
        <div className="relative">
          <div
            className="absolute top-7 left-7 right-7 h-0.5 rounded-full"
            style={{ background: 'linear-gradient(90deg, #0891B2, #D4A574, #10B981, #EF4444)' }}
          />
          <div className="grid grid-cols-7 gap-2 relative">
            {stages.map((stage, i) => {
              const isActive = activeStage?.id === stage.id;
              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  onClick={() => onStageSelect(stage)}
                  className="flex flex-col items-center text-center group"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center mb-3 transition-all shadow-lg"
                    style={{
                      background: isActive ? `${stage.color}25` : 'rgba(255,255,255,0.04)',
                      border: `2px solid ${isActive ? stage.color : 'rgba(255,255,255,0.08)'}`,
                      boxShadow: isActive ? `0 0 24px ${stage.color}30` : 'none',
                    }}
                  >
                    <span className="text-xl leading-none">{stage.icon}</span>
                    <span
                      className="text-[10px] font-black mt-0.5"
                      style={{ color: isActive ? stage.color : '#64748B' }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div className={`text-xs font-semibold leading-tight ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                    {stage.name}
                  </div>
                  <div className="text-[10px] text-slate-600 mt-1">{stage.duration}</div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & tablet: compact cards */}
      <div className="lg:hidden p-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {stages.map((stage, i) => {
          const isActive = activeStage?.id === stage.id;
          return (
            <motion.button
              key={stage.id}
              type="button"
              onClick={() => onStageSelect(stage)}
              className="rounded-xl p-3 text-left transition-all"
              style={{
                background: isActive ? `${stage.color}15` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isActive ? `${stage.color}50` : 'rgba(255,255,255,0.06)'}`,
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0"
                  style={{ background: `${stage.color}25`, color: stage.color }}
                >
                  {i + 1}
                </span>
                <span className="text-lg">{stage.icon}</span>
              </div>
              <div className="text-white text-xs font-semibold leading-tight">{stage.name}</div>
              <div className="text-slate-600 text-[10px] mt-0.5">{stage.duration}</div>
            </motion.button>
          );
        })}
      </div>

      {activeStage && (
        <div
          className="px-5 sm:px-6 py-4 border-t border-white/5 flex flex-wrap items-center gap-x-4 gap-y-1"
          style={{ background: `${activeStage.color}08` }}
        >
          <span className="text-lg">{activeStage.icon}</span>
          <div>
            <span className="text-white font-semibold text-sm">{activeStage.name}</span>
            <span className="text-slate-500 text-sm"> · {activeStage.location}</span>
          </div>
          <span className="text-xs ml-auto" style={{ color: activeStage.color }}>
            Stage {stages.findIndex(s => s.id === activeStage.id) + 1} of {stages.length}
          </span>
        </div>
      )}
    </div>
  );
}
