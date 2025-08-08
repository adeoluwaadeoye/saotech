"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  AlignRight,
  X,
  ChevronRight,
  Phone,
  Mail,
  Facebook,
  Instagram,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import Image from "next/image";

type Sublink = { label: string; href: string };
type NavLink = { label: string; href?: string; sublinks?: Sublink[] };

const navLinks: NavLink[] = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT",
    href: "/about",
    sublinks: [
      { label: "HISTORY", href: "/about/history" },
      { label: "CAREERS", href: "/about/careers" },
    ],
  },
  {
    label: "PROJECTS",
    href: "/projects",
    sublinks: [
      { label: "RESIDENTIAL", href: "/projects/residential" },
      { label: "COMMERCIAL", href: "/projects/commercial" },
      { label: "RENOVATIONS", href: "/projects/renovation" },
      { label: "ONGOING", href: "/projects/ongoing" },
    ],
  },
  {
    label: "SERVICES",
    href: "/services",
    sublinks: [{ label: "SERVICE DETAILS", href: "/services/service-details" }],
  },
  { label: "CONTACT", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSublinks, setActiveMobileSublinks] = useState<
    Sublink[] | null
  >(null);
  const [isClient, setIsClient] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    document.body.style.overflow =
      isDesktopMenuOpen || isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDesktopMenuOpen, isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDesktopMenuOpen(false);
    setActiveMobileSublinks(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setShowHeader(false); // scrolling down
      } else {
        setShowHeader(true); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isClient) return null;

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 bg-white text-black border-b border-gray-200 shadow-sm font-[Heebo] transition-transform duration-300",
        !showHeader && "-translate-y-full"
      )}
    >
      {/* Topbar */}
      <div className="bg-white text-sm text-gray-700 border-b border-gray-200 font-medium">
        <div className="max-w-screen-xl mx-auto px-4 py-2 flex items-center justify-between flex-wrap gap-y-2">
          <div className="flex items-center gap-6 flex-wrap">
            <a
              href="tel:+2349012345678"
              className="flex items-center gap-2 hover:text-orange-500 transition"
            >
              <Phone className="w-4 h-4 text-orange-500" />
              <span>+234 901 234 5678</span>
            </a>
            <a
              href="mailto:info@saotech.ng"
              className="flex items-center gap-2 hover:text-orange-500 transition"
            >
              <Mail className="w-4 h-4 text-orange-500" />
              <span>info@saotech.ng</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com/saotechng"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-orange-500 transition"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/saotechng"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-orange-500 transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="relative flex items-center justify-between px-4 py-6 lg:px-12">
        <Link href="/" className="text-4xl font-bold tracking-wider">
          <span className="text-orange-500">SAOTECH</span>
        </Link>

        <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-10 text-lg font-medium">
          {navLinks.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href ?? "#"}
                className={clsx(
                  "flex items-center gap-1 transition-all font-medium",
                  pathname?.startsWith(item.href ?? "")
                    ? "text-black"
                    : "text-black hover:text-black"
                )}
              >
                {item.label}
                {item.sublinks && (
                  <ChevronRight className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                )}
              </Link>
              {item.sublinks && (
                <div className="absolute top-full left-0 mt-2 bg-black text-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                  <div className="flex flex-col min-w-[200px]">
                    {item.sublinks.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="px-4 py-3 hover:bg-neutral-800 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="inline-flex lg:hidden"
          aria-label="Open mobile menu"
        >
          <AlignRight className="w-7 h-7" />
        </button>

        <button
          onClick={() => setIsDesktopMenuOpen(true)}
          className="hidden lg:inline-flex"
          aria-label="Open desktop menu"
        >
          <AlignRight className="w-7 h-7" />
        </button>
      </div>

      {(isDesktopMenuOpen || isMobileMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => {
            setIsDesktopMenuOpen(false);
            setIsMobileMenuOpen(false);
            setActiveMobileSublinks(null);
          }}
        />
      )}

      {/* Desktop Panel */}
      <AnimatePresence>
        {isDesktopMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="hidden lg:flex fixed top-0 right-0 w-[400px] h-full bg-white text-black z-50 flex-col p-6"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-3xl font-bold text-orange-500">SAOTECH</h2>
              <button onClick={() => setIsDesktopMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              We build it like we live in it.
            </p>
            <Image
              src="/images/sample.jpg"
              alt="SAOTECH"
              width={350}
              height={200}
              className="shadow"
            />
            <div className="mt-auto pt-12 space-y-4">
              <h3 className="text-lg font-semibold">Say Hello!</h3>
              <a
                href="tel:+2349012345678"
                className="block text-base hover:underline"
              >
                +234 901 234 5678
              </a>
              <h3 className="text-lg font-semibold">Email Us</h3>
              <a
                href="mailto:info@saotech.ng"
                className="block hover:underline"
              >
                info@saotech.ng
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && !activeMobileSublinks && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-full h-full bg-white z-50 p-6 flex flex-col lg:hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-bold text-orange-500">
                SAOTECH
              </span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-xl font-medium">
              {navLinks.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between w-full">
                    <Link href={item.href!} className="block w-full">
                      {item.label}
                    </Link>
                    {item.sublinks && (
                      <button
                        onClick={() => setActiveMobileSublinks(item.sublinks!)}
                        className="ml-2 p-6 text-gray-500 hover:text-orange-500 transition"
                        aria-label={`Expand ${item.label}`}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </nav>
            <div className="mt-auto pt-12 space-y-4">
              <p className="text-sm text-gray-500">
                We build it like we live in it.
              </p>
              <h3 className="text-lg font-semibold">Call Us</h3>
              <a href="tel:+2349012345678" className="block hover:underline">
                +234 901 234 5678
              </a>
              <h3 className="text-lg font-semibold">Say Hello!</h3>
              <a
                href="mailto:info@saotech.ng"
                className="block hover:underline"
              >
                info@saotech.ng
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sublink Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && activeMobileSublinks && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 w-full h-full bg-white z-50 p-6 flex flex-col lg:hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-semibold text-orange-500">
                SAOTECH
              </span>
              <button onClick={() => setActiveMobileSublinks(null)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-lg font-medium">
              {activeMobileSublinks.map((sub) => (
                <Link key={sub.href} href={sub.href} className="block">
                  {sub.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-12 space-y-4">
              <h3 className="text-lg font-semibold">Let’s Build Together</h3>
              <a href="tel:+2349012345678" className="block hover:underline">
                +234 901 234 5678
              </a>
              <a
                href="mailto:info@saotech.ng"
                className="block hover:underline"
              >
                info@saotech.ng
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
