"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { FaPaperPlane } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { site, type NavbarData, type SectionProps } from "@/data";

function isActivePath(pathname: string, href?: string) {
  if (!href || href === "#" || href === "/#") return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isItemActive(
  pathname: string,
  item: {
    href?: string;
    hasDropdown?: boolean;
    dropdown?: { href: string }[];
  }
) {
  if (item.hasDropdown && item.dropdown?.length) {
    return item.dropdown.some((sub) => isActivePath(pathname, sub.href));
  }
  return isActivePath(pathname, item.href);
}

const linkBase =
  "relative inline-flex items-center gap-1 py-1 text-[15px] xl:text-base font-medium transition-colors duration-200";

const underlineBase =
  "pointer-events-none absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded-full bg-[#0099ff] transition-transform duration-300 ease-out";

export default function Navbar({
  data,
  className,
}: SectionProps<NavbarData> = {}) {
  const navbar = data ?? site.navbar;
  const { global } = site;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
    document.body.style.overflow = "";
    const activeDropdown = navbar.menu.find(
      (item) => item.hasDropdown && isItemActive(pathname, item)
    );
    setOpenDropdown(activeDropdown?.label ?? null);
  }, [pathname, navbar.menu]);

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <nav
      className={`bg-[#001f3f] text-white relative z-40 ${className ?? ""}`.trim()}
    >
      <div className="max-w-[85rem] mx-auto py-3 md:py-4 px-4 sm:px-6 md:px-8 flex justify-between items-center gap-4">
        <Link href="/" className="flex items-center shrink-0" onClick={closeMenu}>
          <Image
            src={global.logo.src}
            alt={global.logo.alt || "Logo"}
            width={350}
            height={100}
            className="h-16 sm:h-[4.5rem] md:h-16 lg:h-20 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navbar.menu.map((item, index) => {
            const active = isItemActive(pathname, item);

            if (item.hasDropdown) {
              return (
                <div key={index} className="relative group py-2">
                  <div
                    className={`${linkBase} ${
                      active
                        ? "text-[#0099ff]"
                        : "text-white/90 group-hover:text-[#0099ff]"
                    }`}
                  >
                    <Link
                      href={item.href && item.href !== "/#" ? item.href : item.dropdown?.[0]?.href || "#"}
                      className="relative"
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                      <span
                        className={`${underlineBase} ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 transition-transform duration-200 ${
                        active ? "text-[#0099ff]" : ""
                      } group-hover:rotate-180`}
                    />
                  </div>

                  {item.dropdown && (
                    <div className="absolute top-full left-0 mt-0 min-w-[11.5rem] bg-white border border-gray-100 shadow-lg rounded-md py-1.5 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                      {item.dropdown.map((subItem, subIndex) => {
                        const subActive = isActivePath(pathname, subItem.href);
                        return (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            aria-current={subActive ? "page" : undefined}
                            className={`block px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 border-l-2 ${
                              subActive
                                ? "bg-[#e6f0ff] text-[#0066ff] border-[#0099ff]"
                                : "text-gray-700 border-transparent hover:bg-[#e6f0ff] hover:text-[#0066ff] hover:border-[#0099ff]/60"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={index}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group ${linkBase} ${
                  active
                    ? "text-[#0099ff]"
                    : "text-white/90 hover:text-[#0099ff]"
                }`}
              >
                {item.label}
                <span
                  className={`${underlineBase} ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex">
          <Link
            href={navbar.cta.href}
            className="bg-[#0099ff] hover:bg-[#0088e6] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-medium transition-all duration-200 text-[15px] hover:shadow-[0_6px_20px_rgba(0,153,255,0.35)] hover:-translate-y-0.5"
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
              className="h-16 w-auto object-contain"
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
              const active = isItemActive(pathname, item);

              if (item.hasDropdown && item.dropdown) {
                const isOpen = openDropdown === item.label;
                return (
                  <li key={index} className="border-b border-white/10">
                    <button
                      type="button"
                      className={`w-full flex items-center justify-between py-4 text-base font-medium text-left transition-colors ${
                        active ? "text-[#0099ff]" : "hover:text-[#0099ff]"
                      }`}
                      onClick={() => toggleDropdown(item.label)}
                      aria-expanded={isOpen}
                    >
                      <span className="relative">
                        {item.label}
                        {active && (
                          <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#0099ff]" />
                        )}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0099ff]" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen
                          ? "max-h-[min(24rem,50vh)] overflow-y-auto pb-3"
                          : "max-h-0"
                      }`}
                    >
                      <ul className="pl-2 flex flex-col gap-0.5">
                        {item.dropdown.map((subItem, subIndex) => {
                          const subActive = isActivePath(pathname, subItem.href);
                          return (
                            <li key={subIndex}>
                              <Link
                                href={subItem.href}
                                onClick={closeMenu}
                                aria-current={subActive ? "page" : undefined}
                                className={`block py-2.5 px-3 text-[15px] rounded-md transition-colors border-l-2 ${
                                  subActive
                                    ? "text-white bg-white/10 border-[#0099ff]"
                                    : "text-white/70 border-transparent hover:text-white hover:bg-white/5 hover:border-[#0099ff]/50"
                                }`}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          );
                        })}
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
                    aria-current={active ? "page" : undefined}
                    className={`block py-4 text-base font-medium transition-colors ${
                      active
                        ? "text-[#0099ff]"
                        : "hover:text-[#0099ff]"
                    }`}
                  >
                    <span className="relative inline-block">
                      {item.label}
                      {active && (
                        <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#0099ff]" />
                      )}
                    </span>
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
