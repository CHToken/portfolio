import { Github, Twitter, Linkedin, MessageCircle, Send, ArrowUpRight, Mail } from 'lucide-react';
import social from '../../data/social';
import logoImg from '../../assets/images/t-logo.png';

const platformUrls = {
  github: social.github,
  twitter: social.twitter,
  linkedin: social.linkedin,
  discord: social.discord,
  telegram: social.telegram,
};

const iconMap = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  discord: MessageCircle,
  telegram: Send,
};

export default function Footer() {
  return (
    <footer className="bg-surface-600 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand column — dual identity */}
          <div className="space-y-4">
            <img src={logoImg} alt="TechyTro" className="h-8 w-auto" />
            <p className="text-white/40 text-sm leading-relaxed">
              <span className="text-white/60 font-semibold block mb-1">Soledayo Fadakinte</span>
              AI Engineer · LLM Researcher · Senior Backend Engineer
            </p>
            <p className="text-white/30 text-xs leading-relaxed">
              Founder, <span className="text-white/40 font-medium">TechyTro Software Development</span> —
              Registered in Nigeria. Building for a global audience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {['About', 'Experience', 'Skills', 'Projects', 'TechyTro', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/40 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                >
                  {link}
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {Object.entries(platformUrls).map(([platform, url]) => {
                const Icon = iconMap[platform];
                if (!Icon) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                    aria-label={platform}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
            <div className="space-y-1.5">
              <a
                href={social.email.personal}
                className="text-white/40 text-sm hover:text-white/60 transition-colors font-mono flex items-center gap-1.5"
              >
                <Mail size={12} />
                fadakintesoledayo@gmail.com
              </a>
              <a
                href={social.email.business}
                className="text-white/30 text-xs hover:text-white/50 transition-colors font-mono flex items-center gap-1.5"
              >
                <Mail size={10} />
                techytrosoftware@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm">
            &copy; {new Date().getFullYear()} Soledayo Fadakinte &amp; TechyTro Software Development
          </p>
          <p className="text-white/20 text-sm font-mono">
            Built with React + Tailwind + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
