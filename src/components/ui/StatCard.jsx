import { motion } from 'framer-motion';

export default function StatCard({ icon, value, label, sublabel, color = '#D4A574', delay = 0 }) {
  return (
    <motion.div
      className="card text-center group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.03 }}
    >
      <div
        className="text-4xl mb-3 transition-transform group-hover:scale-110 duration-300"
      >
        {icon}
      </div>
      <div
        className="font-display font-black text-4xl sm:text-5xl mb-1"
        style={{ color }}
      >
        {value}
      </div>
      <div className="text-white font-semibold text-sm sm:text-base">{label}</div>
      {sublabel && <div className="text-slate-brand text-xs mt-1">{sublabel}</div>}
    </motion.div>
  );
}
