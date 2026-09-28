import React from 'react';
import { Phone, Mail, MapPin, Search } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import { site, type GlobalData, type SectionProps } from "@/data";

const getSocialIcon = (iconName: string, className: string) => {
  switch (iconName) {
    case 'FaFacebookF': return <FaFacebookF className={className} />;
    case 'FaInstagram': return <FaInstagram className={className} />;
    case 'FaLinkedinIn': return <FaLinkedinIn className={className} />;
    case 'FaYoutube': return <FaYoutube className={className} />;
    case 'FaXTwitter': return <FaXTwitter className={className} />;
    default: return null;
  }
};

export default function Topbar({
  data,
  className,
}: SectionProps<GlobalData> = {}) {
  const { contact, socials } = data ?? site.global;

  return (
    <div
      className={`bg-[#002951] text-white border-b border-[#003b70] ${className ?? ""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto h-10 md:h-11 px-4 sm:px-6 md:px-8 flex items-center justify-between gap-2 sm:gap-3 text-xs md:text-sm">
        {/* Contact — single row always */}
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-5 min-w-0">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 hover:text-[#0099ff] transition-colors min-w-0"
            aria-label={contact.phone}
          >
            <Phone className="size-3.5 md:size-4 shrink-0" strokeWidth={2} />
            <span className="hidden min-[400px]:inline truncate">{contact.phone}</span>
          </a>

          <span className="hidden sm:block h-3.5 w-px bg-white/20 shrink-0" aria-hidden />

          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 hover:text-[#0099ff] transition-colors min-w-0"
            aria-label={contact.email}
          >
            <Mail className="size-3.5 md:size-4 shrink-0" strokeWidth={2} />
            <span className="hidden md:inline truncate">{contact.email}</span>
          </a>

          <span className="hidden lg:block h-3.5 w-px bg-white/20 shrink-0" aria-hidden />

          <div className="hidden lg:flex items-center gap-1.5 text-white/90 min-w-0">
            <MapPin className="size-4 shrink-0" strokeWidth={2} />
            <span className="truncate">{contact.address}</span>
          </div>
        </div>

        {/* Socials + search */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="flex items-center justify-center size-7 sm:size-8 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={social.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              {getSocialIcon(social.icon, "size-3.5 sm:size-[18px]")}
            </a>
          ))}

          <span className="mx-0.5 h-3.5 w-px bg-white/20" aria-hidden />

          <button
            type="button"
            className="flex items-center justify-center size-7 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Search"
          >
            <Search className="size-3.5 sm:size-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
