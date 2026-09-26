import React from 'react';
import { Phone, Mail, MapPin, Search } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import data from "../../data/dataMapper";
import { GrowthHiveData } from '../../types/growthHive';

const getSocialIcon = (iconName: string, size: number) => {
  switch (iconName) {
    case 'FaFacebookF': return <FaFacebookF size={size} />;
    case 'FaInstagram': return <FaInstagram size={size} />;
    case 'FaLinkedinIn': return <FaLinkedinIn size={size} />;
    case 'FaYoutube': return <FaYoutube size={size} />;
    case 'FaXTwitter': return <FaXTwitter size={size} />;
    default: return null;
  }
};

export default function Topbar() {
  const typedData = data as GrowthHiveData;
  const { contact, socials } = typedData.global;

  return (
    <div className="bg-[#002951] text-white border-b border-[#003b70]">
      <div className="max-w-[85rem] mx-auto h-10 md:h-11 px-4 md:px-8 flex items-center justify-between gap-3 text-xs md:text-sm">
        {/* Contact — single row always */}
        <div className="flex items-center gap-3 md:gap-5 min-w-0">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 hover:text-[#0099ff] transition-colors shrink-0"
          >
            <Phone className="size-3.5 md:size-4 shrink-0" strokeWidth={2} />
            <span className="whitespace-nowrap">{contact.phone}</span>
          </a>

          <span className="hidden sm:block h-3.5 w-px bg-white/20 shrink-0" aria-hidden />

          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 hover:text-[#0099ff] transition-colors min-w-0"
            aria-label={contact.email}
          >
            <Mail className="size-3.5 md:size-4 shrink-0" strokeWidth={2} />
            <span className="hidden sm:inline truncate">{contact.email}</span>
          </a>

          <span className="hidden lg:block h-3.5 w-px bg-white/20 shrink-0" aria-hidden />

          <div className="hidden lg:flex items-center gap-1.5 text-white/90">
            <MapPin className="size-4 shrink-0" strokeWidth={2} />
            <span className="truncate">{contact.address}</span>
          </div>
        </div>

        {/* Socials + search */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="flex items-center justify-center size-7 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={social.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              {getSocialIcon(social.icon, 13)}
            </a>
          ))}

          <span className="mx-0.5 h-3.5 w-px bg-white/20" aria-hidden />

          <button
            type="button"
            className="flex items-center justify-center size-7 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Search"
          >
            <Search className="size-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
