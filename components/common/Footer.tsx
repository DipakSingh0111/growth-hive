"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ChevronUp } from "lucide-react";
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";
import data from "../../data/growthHive.json";
import { GrowthHiveData } from "../../types/growthHive";

const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case 'FaFacebookF': return FaFacebookF;
    case 'FaInstagram': return FaInstagram;
    case 'FaLinkedinIn': return FaLinkedinIn;
    case 'FaYoutube': return FaYoutube;
    case 'FaXTwitter': return FaXTwitter;
    default: return FaFacebookF;
  }
};

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-white font-semibold text-lg mb-2">{children}</h3>
      <span className="block w-10 h-[3px] bg-[#3BA9F4] rounded-full" />
    </div>
  );
}

export default function Footer() {
  const typedData = data as GrowthHiveData;
  const { footer, global } = typedData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#001f3f] text-white mt-auto">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand + social */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-5">
              <Image
                src={global.logo.src}
                alt={global.logo.alt || "GrowthHive Digital Marketing"}
                width={350}
                height={100}
                className="h-16 md:h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs mb-6">
              {footer.description}
            </p>
            <div className="flex items-center gap-3">
              {global.socials.map((social) => {
                const Icon = getSocialIcon(social.icon);
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-[#3BA9F4] hover:text-[#3BA9F4] transition-colors"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/85 text-sm hover:text-[#3BA9F4] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <FooterHeading>Our Services</FooterHeading>
            <ul className="space-y-3">
              {footer.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/85 text-sm hover:text-[#3BA9F4] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources + illustration */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-6 lg:gap-4">
            <div className="shrink-0">
              <FooterHeading>Resources</FooterHeading>
              <ul className="space-y-3">
                {footer.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/85 text-sm hover:text-[#3BA9F4] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex items-end justify-center sm:justify-end min-w-0">
              <Image
                src={footer.image.src}
                alt={footer.image.alt || "Digital marketing growth illustration"}
                width={520}
                height={440}
                className="w-full max-w-[380px] lg:max-w-[460px] h-auto object-contain mix-blend-lighten"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3BA9F4]/35">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-white/80 text-center lg:text-left shrink-0">
            {footer.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-white/85">
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-[#3BA9F4] shrink-0" />
              <span>{global.contact.address}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-white/30" />
            <div className="flex items-center gap-2">
              <Phone size={15} className="text-[#3BA9F4] shrink-0" />
              <span>{global.contact.phone}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-white/30" />
            <div className="flex items-center gap-2">
              <Mail size={15} className="text-[#3BA9F4] shrink-0" />
              <span>{global.contact.email}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center text-white hover:border-[#3BA9F4] hover:text-[#3BA9F4] transition-colors shrink-0"
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
