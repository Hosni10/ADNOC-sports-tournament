import { Link } from 'react-router-dom';

export default function Footer() {
  const year = 2026;
  return (
    <footer className="bg-navy-light border-t border-white/5 mt-20">
      <div className="container-custom section-padding !py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-bright flex items-center justify-center">
                <span className="text-navy font-black text-xl">A</span>
              </div>
              <div>
                <div className="font-display font-black text-white text-sm">ADNOC</div>
                <div className="font-display font-semibold text-gold text-xs">Sports Tournament 2026</div>
              </div>
            </div>
            <p className="text-slate-brand text-sm leading-relaxed">
              31 years of sporting excellence, community engagement, and inclusive participation at ADNEC Abu Dhabi.
            </p>
            <div className="flex gap-3 mt-4">
              {['📅', '📍', '📞'].map((icon, i) => (
                <div key={i} className="w-9 h-9 glass rounded-lg flex items-center justify-center text-sm cursor-pointer hover:bg-gold/10 transition-colors">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Tournament Overview', path: '/tournament' },
                { label: 'Participant Journey', path: '/journey' },
                { label: 'Community Plan', path: '/community' },
                { label: 'Kit Distribution', path: '/kit' },
              ].map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-slate-brand hover:text-gold transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Info */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Event Info</h4>
            <ul className="space-y-2">
              {[
                { label: 'Schedule & Fixtures', path: '/schedule' },
                { label: 'Venue & Logistics', path: '/venue' },
                { label: 'Staff & Operations', path: '/staff' },
                { label: 'FAQ & Support', path: '/faq' },
              ].map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-slate-brand hover:text-gold transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Event Details</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-gold text-sm mt-0.5">📅</span>
                <div>
                  <div className="text-white text-sm font-medium">June 22–27, 2026</div>
                  <div className="text-slate-brand text-xs">6 Days of Competition</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gold text-sm mt-0.5">📍</span>
                <div>
                  <div className="text-white text-sm font-medium">ADNEC, Abu Dhabi</div>
                  <div className="text-slate-brand text-xs">Abu Dhabi National Exhibition Centre</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gold text-sm mt-0.5">🏆</span>
                <div>
                  <div className="text-white text-sm font-medium">31st Edition</div>
                  <div className="text-slate-brand text-xs">1,226+ Participants · 13 Sports</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-brand text-xs">
            © {year} ADNOC Sports Tournament. All rights reserved. | 31st Annual Edition
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-brand text-xs">🇦🇪 Abu Dhabi, UAE</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-brand text-xs">Arabic | English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
