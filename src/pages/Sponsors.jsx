import { motion } from 'framer-motion';

const SPONSORS_TIERS = [
  {
    tier: 'Platinum', icon: '💎', color: '#E8C9A0',
    benefits: ['Main logo on all materials', 'Premium booth space', 'VIP access', 'Digital coverage'],
    description: 'The highest level of partnership with maximum brand visibility.',
  },
  {
    tier: 'Gold', icon: '🥇', color: '#D4A574',
    benefits: ['Logo on event materials', 'Exhibition space', 'Social media coverage', 'Tournament access'],
    description: 'Premium partnership with excellent brand exposure across all channels.',
  },
  {
    tier: 'Silver', icon: '🥈', color: '#94A3B8',
    benefits: ['Logo on select materials', 'Event presence', 'Digital mentions', 'Opening ceremony'],
    description: 'Strong brand association with the tournament community.',
  },
  {
    tier: 'Community', icon: '🌐', color: '#10B981',
    benefits: ['Community group naming', 'On-site presence', 'Social media mention', 'Local recognition'],
    description: 'Support the community groups and gain recognition within the ADNOC family.',
  },
];

const MEDIA_RESOURCES = [
  { icon: '📰', title: 'Press Kit', desc: 'Tournament overview, key facts, and media-ready content', type: 'PDF' },
  { icon: '📸', title: 'Photo Gallery', desc: 'High-resolution images from previous editions', type: 'Gallery' },
  { icon: '🎥', title: 'Video Content', desc: 'Highlights and behind-the-scenes footage', type: 'Video' },
  { icon: '📊', title: 'Statistics Pack', desc: 'Historical data and current tournament statistics', type: 'Data' },
  { icon: '🎨', title: 'Brand Assets', desc: 'Logos, color guides, and branding materials', type: 'Design' },
  { icon: '📋', title: 'Media Accreditation', desc: 'Apply for press access and credentials', type: 'Form' },
];

export default function Sponsors() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 60% 50%, #D4A574 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag bg-gold/10 text-gold mb-4 inline-block">Sponsors & Media</span>
            <h1 className="section-title text-white mb-4">
              Partners & <span className="gold-text">Media Centre</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Join us as a sponsor or access media resources for the 31st ADNOC Sports Tournament.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title text-white">Sponsorship <span className="gold-text">Opportunities</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPONSORS_TIERS.map((tier, i) => (
              <motion.div
                key={tier.tier}
                className="glass-dark rounded-2xl p-6 text-center"
                style={{ borderTop: `4px solid ${tier.color}` }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="text-5xl mb-3">{tier.icon}</div>
                <h3 className="font-display font-bold text-white text-xl mb-2">{tier.tier}</h3>
                <p className="text-slate-brand text-sm mb-4">{tier.description}</p>
                <ul className="space-y-2 text-left mb-6">
                  {tier.benefits.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                      <span style={{ color: tier.color }}>✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <button className="btn-secondary w-full text-sm py-2" style={{ '--border-color': tier.color }}>
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-slate-brand mb-4">Interested in sponsoring the 31st ADNOC Sports Tournament?</p>
            <button className="btn-primary text-lg py-4 px-10">Contact Sponsorship Team →</button>
          </div>
        </div>
      </section>

      {/* Media Resources */}
      <section className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              📰 Media <span className="gold-text">Resources</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MEDIA_RESOURCES.map((res, i) => (
                <motion.div
                  key={i}
                  className="card group cursor-pointer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{res.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-bold text-white">{res.title}</div>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold">{res.type}</span>
                      </div>
                      <div className="text-slate-brand text-sm">{res.desc}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-gold text-sm group-hover:underline">Download / Access →</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl text-white mb-6">
              📞 Media <span className="gold-text">Contact</span>
            </h2>
            <div className="glass-dark rounded-2xl p-6 space-y-4">
              {[
                { label: 'Media Relations', email: 'media@adnoc.ae', phone: '+971-2-XXX-0200' },
                { label: 'Sponsorship', email: 'sponsors@adnoc.ae', phone: '+971-2-XXX-0201' },
                { label: 'Press Accreditation', email: 'press@adnoc.ae', phone: '+971-2-XXX-0202' },
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                  <div className="text-white font-medium">{c.label}</div>
                  <div className="text-right">
                    <div className="text-gold text-sm">{c.email}</div>
                    <div className="text-slate-400 text-xs">{c.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
