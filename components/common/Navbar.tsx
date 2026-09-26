"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { FaPaperPlane } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import data from "../../data/dataMapper";
import { GrowthHiveData } from "../../types/growthHive";

export default function Navbar() {
  const typedData = data as GrowthHiveData;
  const { global, navbar } = typedData;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
    document.body.style.overflow = "";
  }, [pathname]);

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <nav className="bg-[#001f3f] text-white relative z-40">
      <div className="max-w-[85rem] mx-auto py-3 md:py-4 px-4 md:px-8 flex justify-between items-center gap-4">
        <Link href="/" className="flex items-center shrink-0" onClick={closeMenu}>
          <Image
            src={global.logo.src}
            alt={global.logo.alt || "Logo"}
            width={350}
            height={100}
            className="h-14 sm:h-16 md:h-20 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navbar.menu.map((item, index) => {
            if (item.hasDropdown) {
              return (
                <div key={index} className="relative group py-2">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#0099ff] transition-colors">
                    <Link href={item.href || "#"} className="hover:text-[#0099ff]">
                      {item.label}
                    </Link>
                    <ChevronDown
                      size={14}
                      className="group-hover:rotate-180 transition-transform duration-200"
                    />
                  </div>

                  {item.dropdown && (
                    <div className="absolute top-full left-0 mt-0 w-48 bg-white border border-gray-100 shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      {item.dropdown.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          className="block px-4 py-2.5 text-[15px] font-normal text-gray-700 hover:bg-[#e6f0ff] hover:text-[#0066ff] transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={index}
                href={item.href}
                className={`hover:text-[#0099ff] transition-colors ${
                  item.label === "Home" ? "text-[#0099ff] relative" : ""
                }`}
              >
                {item.label}
                {item.label === "Home" && (
                  <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-[#0099ff]" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex">
          <Link
            href={navbar.cta.href}
            className="bg-[#0099ff] hover:bg-[#0088e6] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-medium transition-colors text-sm"
          >
            <FaPaperPlane size={15} />
            {navbar.cta.label}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden flex items-center justify-center size-10 -mr-1 rounded-md text-white hover:bg-white/10 transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={2} /> : <Menu className="size-6" strokeWidth={2} />}
        </button>
      </div>

      {/* Mobile full-screen menu */}
      <div
        className={`lg:hidden fixed inset-0 z-50 bg-[#001f3f] flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <Link href="/" className="flex items-center" onClick={closeMenu}>
            <Image
              src={global.logo.src}
              alt={global.logo.alt || "Logo"}
              width={280}
              height={80}
              className="h-14 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            className="flex items-center justify-center size-10 rounded-md text-white hover:bg-white/10 transition-colors"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <X className="size-6" strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          <ul className="flex flex-col">
            {navbar.menu.map((item, index) => {
              if (item.hasDropdown && item.dropdown) {
                const isOpen = openDropdown === item.label;
                return (
                  <li key={index} className="border-b border-white/10">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-4 text-base font-medium text-left hover:text-[#0099ff] transition-colors"
                      onClick={() => toggleDropdown(item.label)}
                      aria-expanded={isOpen}
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0099ff]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-96 pb-3" : "max-h-0"
                      }`}
                    >
                      <ul className="pl-2 flex flex-col gap-0.5">
                        {item.dropdown.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={subItem.href}
                              onClick={closeMenu}
                              className="block py-2.5 px-3 text-[15px] text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={index} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-4 text-base font-medium hover:text-[#0099ff] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/10">
          <Link
            href={navbar.cta.href}
            onClick={closeMenu}
            className="bg-[#0099ff] hover:bg-[#0088e6] text-white px-6 py-3.5 rounded-full flex items-center justify-center gap-2 font-medium transition-colors text-sm w-full"
          >
            <FaPaperPlane size={15} />
            {navbar.cta.label}
          </Link>
        </div>
      </div>
    </nav>
  );
}
