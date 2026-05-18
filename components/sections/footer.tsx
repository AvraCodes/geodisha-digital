import {
  Facebook,
  Github,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const data = {
  linkedinLink: 'https://linkedin.com/company/geodisha',
  twitterLink: 'https://twitter.com/geodisha',
  instaLink: 'https://instagram.com/geodisha',
  githubLink: 'https://github.com/geodisha',
  services: {
    education: '/solutions/education',
    entertainment: '/solutions/entertainment',
    healthcare: '/solutions/healthcare',
    retail: '/solutions/retail',
    fnb: '/solutions/food-and-beverage',
  },
  about: {
    approach: '/approach',
    intelligence: '/intelligence',
    aboutUs: '/about',
    careers: '/about#contact',
  },
  help: {
    faqs: '/about#contact',
    support: '/about#contact',
    livechat: '/about#contact',
  },
  contact: {
    email: 'hello@geodishadigital.com',
    phone: '+91 8637373116',
    address: 'Kolkata, West Bengal, India',
  },
  company: {
    name: 'GeoDisha Digital',
    description:
      'Programmatic B2B geofencing and demand generation engines. We consolidate behavioral telemetry into predictable closed-loop sales pathways.',
    logo: '/geodisha-logo.png',
  },
};

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: data.linkedinLink },
  { icon: Twitter, label: 'Twitter', href: data.twitterLink },
  { icon: Instagram, label: 'Instagram', href: data.instaLink },
  { icon: Github, label: 'GitHub', href: data.githubLink },
];

const aboutLinks = [
  { text: 'Our Approach', href: data.about.approach },
  { text: 'Intelligence Model', href: data.about.intelligence },
  { text: 'About GeoDisha', href: data.about.aboutUs },
  { text: 'Careers & Team', href: data.about.careers },
];

const serviceLinks = [
  { text: 'Higher Education', href: data.services.education },
  { text: 'Film & Entertainment', href: data.services.entertainment },
  { text: 'Healthcare & RCM', href: data.services.healthcare },
  { text: 'Retail Brands', href: data.services.retail },
  { text: 'Food & Beverage', href: data.services.fnb },
];

const helpfulLinks = [
  { text: 'Platform FAQs', href: data.help.faqs },
  { text: 'Customer Support', href: data.help.support },
  { text: 'Live Agent Chat', href: data.help.livechat, hasIndicator: true },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email },
  { icon: Phone, text: data.contact.phone },
  { icon: MapPin, text: data.contact.address, isAddress: true },
];

export function Footer() {
  return (
    <footer className="bg-zinc-950/40 border-t border-white/5 mt-16 w-full place-self-end rounded-t-3xl relative z-10 overflow-hidden font-sans">
      
      {/* Decorative Aura Background */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-screen-xl px-6 pt-12 pb-6 sm:px-8 lg:px-12 lg:pt-14 lg:pb-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left justify-start">
            <Link href="/" className="flex items-center">
              <Image
                src={data.company.logo}
                alt="GeoDisha logo"
                width={500}
                height={150}
                loading="lazy"
                className="h-32 w-auto object-contain brightness-115 -ml-4" // slight offset correction for branding alignment
              />
            </Link>

            <p className="text-zinc-400 mt-2 max-w-md text-sm leading-relaxed font-light sm:max-w-xs">
              {data.company.description}
            </p>

            <ul className="mt-6 flex justify-center gap-6 sm:justify-start">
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
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2 lg:pt-3">
            
            {/* Column 1: About */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">About Us</p>
              <ul className="mt-6 space-y-3 text-sm">
                {aboutLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)] transition-all duration-300 font-light block w-fit mx-auto sm:mx-0"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Solutions</p>
              <ul className="mt-6 space-y-3 text-sm">
                {serviceLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)] transition-all duration-300 font-light block w-fit mx-auto sm:mx-0"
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
              <ul className="mt-6 space-y-3 text-sm">
                {helpfulLinks.map(({ text, href, hasIndicator }) => (
                  <li key={text}>
                    <Link
                      href={href}
                      className={cn(
                        "transition-all duration-300 font-light block w-fit mx-auto sm:mx-0",
                        hasIndicator
                          ? 'group flex justify-center gap-1.5 sm:justify-start items-center hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)]'
                          : 'text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)]'
                      )}
                    >
                      <span className="text-zinc-400 group-hover:text-orange-400 transition-colors duration-300">
                        {text}
                      </span>
                      {hasIndicator && (
                        <span className="relative flex size-2 shrink-0">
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
              <ul className="mt-6 space-y-3 text-sm">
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
        <div className="mt-10 border-t border-white/5 pt-6">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-xs text-zinc-500 font-light">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-zinc-500 mt-4 text-xs font-light sm:order-first sm:mt-0">
              &copy; {new Date().getFullYear()} {data.company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
