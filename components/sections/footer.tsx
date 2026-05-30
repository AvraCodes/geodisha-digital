"use client";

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
import dynamic from 'next/dynamic';
import { Defer } from '@/components/animations/defer';

const Map = dynamic(
  () => import('@/components/ui/map-component').then((mod) => mod.Map),
  { ssr: false }
);

const MapMarker = dynamic(
  () => import('@/components/ui/map-component').then((mod) => mod.MapMarker),
  { ssr: false }
);

const MarkerContent = dynamic(
  () => import('@/components/ui/map-component').then((mod) => mod.MarkerContent),
  { ssr: false }
);

const MarkerTooltip = dynamic(
  () => import('@/components/ui/map-component').then((mod) => mod.MarkerTooltip),
  { ssr: false }
);

const MapControls = dynamic(
  () => import('@/components/ui/map-component').then((mod) => mod.MapControls),
  { ssr: false }
);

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
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-zinc-100/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-white/5 mt-12 sm:mt-16 w-full place-self-end rounded-t-2xl sm:rounded-t-3xl relative z-10 overflow-hidden font-sans">
      
      {/* Decorative Aura Background */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 sm:pt-12 lg:px-12 lg:pt-14 lg:pb-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left justify-start">
            <Link 
              href="/" 
              onClick={handleLogoClick}
              className="flex items-center cursor-pointer relative z-10"
            >
              <Image
                src={data.company.logo}
                alt="GeoDisha logo"
                width={500}
                height={150}
                loading="lazy"
                className="h-20 w-auto object-contain brightness-115 sm:h-24 lg:h-28 -ml-2 sm:-ml-4"
              />
            </Link>

            <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-sm text-sm leading-relaxed font-light sm:max-w-xs">
              {data.company.description}
            </p>

            <ul className="mt-5 flex justify-center gap-5 sm:mt-6 sm:justify-start">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-orange-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-300"
                  >
                    <span className="sr-only">{label}</span>
                    <Icon className="size-5" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Location Mini Map (loads only when scrolled into view) */}
            <div className="mt-6 w-full max-w-sm sm:max-w-xs h-40 rounded-xl overflow-hidden border border-zinc-200 dark:border-white/10 relative shadow-sm group select-none">
              <Defer minHeight={160} rootMargin="200px" className="h-full w-full">
              <Map
                center={[88.3639, 22.5726]}
                zoom={11}
              >
                <MapMarker longitude={88.3639} latitude={22.5726}>
                  <MarkerContent>
                    <div className="relative flex h-3.5 w-3.5 items-center justify-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500 border border-white"></span>
                    </div>
                  </MarkerContent>
                  <MarkerTooltip>
                    <div className="font-semibold text-xs text-zinc-900 dark:text-white">GeoDisha Digital HQ</div>
                    <div className="text-[10px] text-zinc-600 dark:text-zinc-400">Kolkata, WB, India</div>
                  </MarkerTooltip>
                </MapMarker>
                <MapControls showZoom={false} showCompass={false} />
              </Map>
              </Defer>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2 lg:pt-3">
            
            {/* Column 1: About */}
            <div className="text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">About Us</p>
              <ul className="mt-6 space-y-3 text-sm">
                {aboutLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-600 dark:text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)] transition-all duration-300 font-light block w-fit mx-auto sm:mx-0"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div className="text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Solutions</p>
              <ul className="mt-6 space-y-3 text-sm">
                {serviceLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      className="text-zinc-600 dark:text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)] transition-all duration-300 font-light block w-fit mx-auto sm:mx-0"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Help */}
            <div className="text-left">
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
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-orange-400 hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.5)]'
                      )}
                    >
                      <span className="text-zinc-600 dark:text-zinc-400 group-hover:text-orange-400 transition-colors duration-300">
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
            <div className="text-left">
              <p className="text-sm font-mono font-bold tracking-widest text-zinc-500 uppercase">Contact Us</p>
              <ul className="mt-6 space-y-3 text-sm">
                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                  <li key={text}>
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      <Icon className="text-orange-400 size-4 shrink-0" />
                      {isAddress ? (
                        <address className="text-zinc-600 dark:text-zinc-400 not-italic font-light">
                          {text}
                        </address>
                      ) : (
                        <span className="text-zinc-600 dark:text-zinc-400 font-light">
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
        <div className="mt-8 border-t border-zinc-200 dark:border-white/5 pt-5 sm:mt-10 sm:pt-6">
          <div className="text-center sm:flex sm:items-center sm:justify-between sm:text-left">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-zinc-500 dark:text-zinc-400 mt-4 text-xs font-light sm:order-first sm:mt-0">
              &copy; {new Date().getFullYear()} {data.company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
