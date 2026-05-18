import {
  Dribbble,
  Facebook,
  Github,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const data = {
  facebookLink: 'https://facebook.com/mvpblocks',
  instaLink: 'https://instagram.com/mvpblocks',
  twitterLink: 'https://twitter.com/mvpblocks',
  githubLink: 'https://github.com/mvpblocks',
  dribbbleLink: 'https://dribbble.com/mvpblocks',
  services: {
    webdev: '/web-development',
    webdesign: '/web-design',
    marketing: '/marketing',
    googleads: '/google-ads',
  },
  about: {
    history: '/company-history',
    team: '/meet-the-team',
    handbook: '/employee-handbook',
    careers: '/careers',
  },
  help: {
    faqs: '/faqs',
    support: '/support',
    livechat: '/live-chat',
  },
  contact: {
    email: 'hello@mvpblocks.com',
    phone: '+91 8637373116',
    address: 'Kolkata, West Bengal, India',
  },
  company: {
    name: 'Mvpblocks',
    description:
      'Building beautiful and functional web experiences with modern technologies. We help startups and businesses create their digital presence.',
    logo: '/logo.webp',
  },
};

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: data.facebookLink },
  { icon: Instagram, label: 'Instagram', href: data.instaLink },
  { icon: Twitter, label: 'Twitter', href: data.twitterLink },
  { icon: Github, label: 'GitHub', href: data.githubLink },
  { icon: Dribbble, label: 'Dribbble', href: data.dribbbleLink },
];

const aboutLinks = [
  { text: 'Company History', href: data.about.history },
  { text: 'Meet the Team', href: data.about.team },
  { text: 'Employee Handbook', href: data.about.handbook },
  { text: 'Careers', href: data.about.careers },
];

const serviceLinks = [
  { text: 'Web Development', href: data.services.webdev },
  { text: 'Web Design', href: data.services.webdesign },
  { text: 'Marketing', href: data.services.marketing },
  { text: 'Google Ads', href: data.services.googleads },
];

const helpfulLinks = [
  { text: 'FAQs', href: data.help.faqs },
  { text: 'Support', href: data.help.support },
  { text: 'Live Chat', href: data.help.livechat, hasIndicator: true },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email },
  { icon: Phone, text: data.contact.phone },
  { icon: MapPin, text: data.contact.address, isAddress: true },
];

export function Footer() {
  return (
    <footer className="bg-zinc-950/40 border-t border-white/5 mt-24 w-full place-self-end rounded-t-3xl relative z-10 overflow-hidden font-sans">
      
      {/* Decorative Aura Background */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-screen-xl px-6 pt-16 pb-8 sm:px-8 lg:px-12 lg:pt-24 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link href="/" className="flex items-center gap-3">
              <img
                src={data.company.logo || '/placeholder.svg'}
                alt="logo"
                className="h-10 w-auto object-contain brightness-115 rounded-full"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
                {data.company.name}
              </span>
            </Link>

            <p className="text-zinc-400 mt-6 max-w-md text-sm leading-relaxed font-light sm:max-w-xs">
              {data.company.description}
            </p>

            <ul className="mt-8 flex justify-center gap-6 sm:justify-start">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-orange-400 hover:text-white transition-colors duration-300"
                  >
                    <span className="sr-only">{label}</span>
                    <Icon className="size-5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2">
            
            {/* Column 1: About */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">About Us</p>
              <ul className="mt-6 space-y-3.5 text-sm">
                {aboutLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-400 hover:text-white transition-colors duration-300 font-light"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Services */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Our Services</p>
              <ul className="mt-6 space-y-3.5 text-sm">
                {serviceLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-400 hover:text-white transition-colors duration-300 font-light"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Help */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Helpful Links</p>
              <ul className="mt-6 space-y-3.5 text-sm">
                {helpfulLinks.map(({ text, href, hasIndicator }) => (
                  <li key={text}>
                    <Link
                      href={href}
                      className={cn(
                        hasIndicator
                          ? 'group flex justify-center gap-1.5 sm:justify-start items-center'
                          : 'text-zinc-400 hover:text-white transition-colors duration-300 font-light'
                      )}
                    >
                      <span className="text-zinc-400 group-hover:text-white transition-colors duration-300 font-light">
                        {text}
                      </span>
                      {hasIndicator && (
                        <span className="relative flex size-2">
                          <span className="bg-orange-500 absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                          <span className="bg-orange-500 relative inline-flex size-2 rounded-full" />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Contact Us</p>
              <ul className="mt-6 space-y-3.5 text-sm">
                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                  <li key={text}>
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      <Icon className="text-orange-400 size-4 shrink-0" />
                      {isAddress ? (
                        <address className="text-zinc-400 not-italic font-light">
                          {text}
                        </address>
                      ) : (
                        <span className="text-zinc-400 font-light">
                          {text}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="mt-16 border-t border-white/5 pt-8">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-xs text-zinc-500 font-light">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-zinc-500 mt-4 text-xs font-light sm:order-first sm:mt-0">
              &copy; 2026 {data.company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
