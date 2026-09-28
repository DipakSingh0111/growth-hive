"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";
import { site, type FooterData, type SectionProps } from "@/data";

const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case "FaFacebookF":
      return FaFacebookF;
    case "FaInstagram":
      return FaInstagram;
    case "FaLinkedinIn":
      return FaLinkedinIn;
    case "FaYoutube":
      return FaYoutube;
    case "FaXTwitter":
      return FaXTwitter;
    default:
      return FaFacebookF;
  }
};

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 sm:mb-5">
      <h3 className="text-white font-semibold text-base sm:text-lg mb-1.5 sm:mb-2">
        {children}
      </h3>
      <span className="block w-8 sm:w-10 h-[3px] bg-[#3BA9F4] rounded-full" />
    </div>
  );
}

export default function Footer({
  data,
  className,
}: SectionProps<FooterData> = {}) {
  const footer = data ?? site.footer;
  const { global } = site;

  return (
    <footer
      className={`bg-[#001f3f] text-white mt-auto ${className ?? ""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 pt-10 sm:pt-12 md:pt-14 pb-8 sm:pb-10">
        {/* Brand — full width */}
        <div className="mb-8 sm:mb-10 lg:mb-0 lg:hidden">
          <Link href="/" className="inline-block mb-4">
            <Image
              src={global.logo.src}
              alt={global.logo.alt || "GrowthHive Digital Marketing"}
              width={350}
              height={100}
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </Link>
          <p className="text-white/80 text-sm leading-relaxed max-w-md mb-5">
            {footer.description}
          </p>
          <div className="flex items-center gap-2.5 sm:gap-3">
            {global.socials.map((social) => {
              const Icon = getSocialIcon(social.icon);
              return (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  className="size-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-[#3BA9F4] hover:text-[#3BA9F4] transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Desktop + tablet grid / Mobile 2x2 links */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:gap-8">
          {/* Brand — desktop only in grid */}
          <div className="hidden lg:block lg:col-span-4">
            <Link href="/" className="inline-block mb-5">
              <Image
                src={global.logo.src}
                alt={global.logo.alt || "GrowthHive Digital Marketing"}
                width={350}
                height={100}
                className="h-20 md:h-24 w-auto object-contain"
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
                    className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:border-[#3BA9F4] hover:text-[#3BA9F4] transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5 sm:space-y-3">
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
            <ul className="space-y-2.5 sm:space-y-3">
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

          {/* Resources + image side by side */}
          <div className="col-span-2 lg:col-span-4 flex flex-row items-end gap-3 sm:gap-6">
            <div className="shrink-0 min-w-[40%]">
              <FooterHeading>Resources</FooterHeading>
              <ul className="space-y-2.5 sm:space-y-3">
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
            <div className="flex-1 flex items-end justify-end min-w-0">
              <Image
                src={footer.image.src}
                alt={footer.image.alt || "Digital marketing growth illustration"}
                width={640}
                height={540}
                className="w-full max-w-[200px] sm:max-w-[280px] md:max-w-[340px] lg:max-w-[380px] h-auto object-contain mix-blend-lighten"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3BA9F4]/35">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8 py-5 sm:py-4 flex flex-col lg:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-3 lg:gap-6 text-sm">
          <p className="order-2 lg:order-1 text-white/70 sm:text-white/80 text-xs sm:text-sm text-center lg:text-left shrink-0 pt-4 sm:pt-0 border-t border-white/10 sm:border-0">
            {footer.copyright}
          </p>

          <div className="order-1 lg:order-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-center gap-3 sm:gap-y-2 sm:gap-x-0 text-white/85">
            <div className="flex items-start sm:items-center gap-3 sm:gap-1.5 sm:px-4">
              <span className="size-8 sm:size-auto shrink-0 rounded-full bg-[#3BA9F4]/10 sm:bg-transparent flex items-center justify-center">
                <MapPin size={15} className="text-[#3BA9F4]" />
              </span>
              <span className="leading-snug pt-1.5 sm:pt-0">{global.contact.address}</span>
            </div>
            <a
              href={`tel:${global.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 sm:gap-1.5 sm:px-4 sm:border-l sm:border-white/30 hover:text-[#3BA9F4] transition-colors"
            >
              <span className="size-8 sm:size-auto shrink-0 rounded-full bg-[#3BA9F4]/10 sm:bg-transparent flex items-center justify-center">
                <Phone size={15} className="text-[#3BA9F4]" />
              </span>
              <span className="whitespace-nowrap">{global.contact.phone}</span>
            </a>
            <a
              href={`mailto:${global.contact.email}`}
              className="flex items-center gap-3 sm:gap-1.5 sm:px-4 sm:border-l sm:border-white/30 hover:text-[#3BA9F4] transition-colors min-w-0"
            >
              <span className="size-8 sm:size-auto shrink-0 rounded-full bg-[#3BA9F4]/10 sm:bg-transparent flex items-center justify-center">
                <Mail size={15} className="text-[#3BA9F4]" />
              </span>
              <span className="break-all sm:break-normal sm:whitespace-nowrap">{global.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
