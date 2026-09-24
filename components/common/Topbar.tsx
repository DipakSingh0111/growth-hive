import React from 'react';
import { Phone, Mail, MapPin, Search } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6';
import data from '../../data/growthHive.json';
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
      <div className="max-w-[85rem] mx-auto py-2.5 px-4 md:px-8 text-sm flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-2 md:mb-0">
          <div className="flex items-center gap-2">
            <Phone size={22} />
            <span>{contact.phone}</span>
          </div>
          
          <div className="h-4 w-px bg-[#1e4e79] hidden sm:block"></div>
          
          <div className="flex items-center gap-2">
            <Mail size={22} />
            <span>{contact.email}</span>
          </div>
          
          <div className="h-4 w-px bg-[#1e4e79] hidden sm:block"></div>
          
          <div className="flex items-center gap-2">
            <MapPin size={22} />
            <span>{contact.address}</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a key={social.name} href={social.url} className="hover:text-gray-300 transition-colors" aria-label={social.name}>
                {getSocialIcon(social.icon, 20)}
              </a>
            ))}
          </div>
          
          <div className="h-4 w-px bg-[#1e4e79]"></div>
          
          <button className="hover:text-gray-300 transition-colors">
            <Search size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
