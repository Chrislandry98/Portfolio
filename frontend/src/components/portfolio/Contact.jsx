import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { Logo } from "./Logo";
import { useT } from "./lang";
import { contact, contactCopy, ui } from "../../content";

const LinkRow = ({ testid, href, icon: Icon, label, value }) => (
  <a data-testid={testid} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
    className="contact-row group">
    <span className="flex items-center gap-4 min-w-0">
      <Icon size={18} className="text-emerald-400 shrink-0" />
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 w-28 shrink-0 hidden sm:inline">{label}</span>
      <span className="text-zinc-100 text-base sm:text-lg truncate">{value}</span>
    </span>
    <ArrowUpRight size={20} className="text-zinc-400 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-400" />
  </a>
);

export const Contact = () => {
  const t = useT();
  return (
    <section id="contact" data-testid="contact-section" className="section pb-10">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow mb-6">{t(contactCopy.eyebrow)}</p>
          <a data-testid="contact-email-big" href={`mailto:${contact.email}`} className="block font-display font-semibold tracking-tight text-zinc-50 text-5xl sm:text-7xl lg:text-8xl leading-[0.95] hover:text-emerald-400 transition-colors duration-500">
            {t(contactCopy.title)}
          </a>
          <p className="mt-8 max-w-2xl text-zinc-300 text-base sm:text-lg leading-relaxed">{t(contactCopy.sub)}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-14 border-t border-white/10">
          <LinkRow testid="contact-email-link" href={`mailto:${contact.email}`} icon={Mail} label={t(contactCopy.email)} value={contact.email} />
          <LinkRow testid="contact-phone-link" href={contact.phoneHref} icon={Phone} label={t(contactCopy.phone)} value={contact.phone} />
          <LinkRow testid="contact-linkedin-link" href={contact.linkedin} icon={Linkedin} label="LinkedIn" value={contact.linkedinLabel} />
          <LinkRow testid="contact-github-link" href={contact.github} icon={Github} label="GitHub" value={contact.githubLabel} />
          <div className="contact-row">
            <span className="flex items-center gap-4"><MapPin size={18} className="text-emerald-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 w-28 hidden sm:inline">{t(contactCopy.location)}</span>
              <span className="text-zinc-100 text-base sm:text-lg">{contact.city} · {t(ui.bilingual)}</span>
            </span>
          </div>
        </Reveal>
        <footer data-testid="footer-section" className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center font-mono text-xs text-zinc-400">
          <span className="flex items-center gap-3"><Logo size={26} />© {new Date().getFullYear()} Chris Landry Takam Nzotcha — {t(contactCopy.rights)}</span>
          <span>{t(contactCopy.hobbies)}</span>
        </footer>
      </div>
    </section>
  );
};
