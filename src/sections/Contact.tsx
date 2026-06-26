import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLang } from '@/i18n/LangContext';

const SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/caducrs', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/caducrs/', label: 'LinkedIn' },
];

export function Contact() {
  const { t } = useLang();
  const { contact } = t;

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[hsl(211_100%_50%/0.07)] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            // 04
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{contact.title}</h2>
          <p className="text-muted-foreground mt-3 max-w-lg text-sm">{contact.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 max-w-4xl">
          {/* Info */}
          <motion.div
            className="lg:col-span-2 space-y-3"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            {[
              { icon: Mail, label: contact.email_label, value: 'caducrs1@gmail.com', note: contact.email_response, href: 'mailto:caducrs1@gmail.com' },
              { icon: MapPin, label: contact.location_label, value: contact.location_value, note: contact.location_note, href: null },
            ].map(({ icon: Icon, label, value, note, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.03]"
              >
                <div className="w-9 h-9 rounded-lg bg-[hsl(211_100%_50%/0.1)] border border-[hsl(211_100%_50%/0.2)] flex items-center justify-center text-[hsl(211_100%_65%)] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium hover:text-[hsl(211_100%_65%)] transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{value}</p>
                  )}
                  <p className="text-xs text-muted-foreground/60 mt-0.5">{note}</p>
                </div>
              </div>
            ))}

            <div className="p-4 rounded-xl border border-white/[0.07] bg-white/[0.03]">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
                {contact.social_label}
              </p>
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.04] text-muted-foreground hover:text-foreground hover:border-white/[0.18] hover:bg-white/[0.08] transition-all text-xs font-mono"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="lg:col-span-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    {contact.form.name}
                  </Label>
                  <Input
                    id="name"
                    placeholder={contact.form.name_placeholder}
                    className="bg-white/[0.03] border-white/[0.08] focus:border-[hsl(211_100%_50%/0.5)] h-10 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    {contact.form.email}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={contact.form.email_placeholder}
                    className="bg-white/[0.03] border-white/[0.08] focus:border-[hsl(211_100%_50%/0.5)] h-10 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subject" className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  {contact.form.subject}
                </Label>
                <Input
                  id="subject"
                  placeholder={contact.form.subject_placeholder}
                  className="bg-white/[0.03] border-white/[0.08] focus:border-[hsl(211_100%_50%/0.5)] h-10 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  {contact.form.message}
                </Label>
                <Textarea
                  id="message"
                  placeholder={contact.form.message_placeholder}
                  className="min-h-[120px] bg-white/[0.03] border-white/[0.08] focus:border-[hsl(211_100%_50%/0.5)] text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-[hsl(211_100%_50%)] text-white font-semibold text-sm hover:bg-[hsl(211_100%_45%)] transition-colors shadow-[0_0_20px_hsl(211_100%_50%/0.3)] hover:shadow-[0_0_28px_hsl(211_100%_50%/0.5)]"
              >
                {contact.form.submit}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
