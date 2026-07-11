import { Github, Twitter, Linkedin, Send, Mail, ArrowUpRight } from 'lucide-react';
import { SiDiscord } from 'react-icons/si';
import social from '../../data/social';

const platformUrls = {
  github: social.github, twitter: social.twitter, linkedin: social.linkedin,
  discord: social.discord, telegram: social.telegram, email: social.email.personal,
};
const iconMap = {
  github: Github, twitter: Twitter, linkedin: Linkedin, discord: SiDiscord, telegram: Send, email: Mail,
};

export default function Footer() {
  return (
    <footer className="bg-paper-500 border-t border-ink-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <p className="text-ink-600 text-xs leading-relaxed">
              <span className="text-ink-400 font-semibold block mb-0.5">Soledayo Fadakinte</span>
              AI Engineer · LLM Researcher · Senior Backend Engineer
            </p>
            <p className="text-ink-700 text-[11px] leading-relaxed">
              Founder, TechyTro Software Development — Registered in Nigeria.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-mono font-semibold text-ink-500 mb-3 tracking-wider uppercase">Quick Links</h4>
            <div className="grid grid-cols-2 gap-1">
              {['About', 'Experience', 'Skills', 'Projects', 'TechyTro', 'Contact'].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-ink-600 hover:text-ink-300 transition-colors text-xs py-1 flex items-center gap-1 group focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600">
                  {link}
                  <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-mono font-semibold text-ink-500 mb-3 tracking-wider uppercase">Connect</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(platformUrls).map(([platform, url]) => {
                const Icon = iconMap[platform];
                if (!Icon) return null;
                return (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className="p-2 border border-ink-900 text-ink-500 hover:text-ink-200 hover:border-ink-700 hover:bg-paper-100 transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600" aria-label={platform}>
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <hr className="section-rule mt-10 mb-4" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-ink-700 text-[11px]">&copy; {new Date().getFullYear()} Soledayo Fadakinte</p>
          <p className="text-ink-700 text-[11px] font-mono">Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
