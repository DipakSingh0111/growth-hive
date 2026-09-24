import React from 'react';
import { ChevronDown, Send } from 'lucide-react';
import { FaPaperPlane } from 'react-icons/fa6';
import Link from 'next/link';
import Image from 'next/image';
import data from '../data/growthHive.json';
import { GrowthHiveData } from '../types/growthHive';

export default function Navbar() {
  const typedData = data as GrowthHiveData;
  const { global, navbar } = typedData;

  return (
    <nav className="bg-[#001f3f] text-white relative">
      <div className="max-w-[85rem] mx-auto py-4 px-4 md:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="flex items-center">
          <Image 
            src={global.logo.src} 
            alt={global.logo.alt || "Logo"} 
            width={350} 
            height={100} 
            className="h-16 md:h-20 w-auto object-contain"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navbar.menu.map((item, index) => {
            if (item.hasDropdown) {
              return (
                <div key={index} className="flex items-center gap-1 cursor-pointer hover:text-[#0099ff] transition-colors group relative">
                  {item.label} <ChevronDown size={14} />
                </div>
              );
            }
            return (
              <Link key={index} href={item.href} className={`hover:text-[#0099ff] transition-colors ${item.label === 'Home' ? 'text-[#0099ff] relative' : ''}`}>
                {item.label}
                {item.label === 'Home' && <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-[#0099ff]"></span>}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex">
          <Link href={navbar.cta.href} className="bg-[#0099ff] hover:bg-[#0088e6] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-medium transition-colors text-sm">
            <FaPaperPlane size={15} />
            {navbar.cta.label}
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) - hidden on lg */}
        <div className="lg:hidden flex items-center">
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
