import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavSubItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href?: string;
  isDropdown?: boolean;
  items?: NavSubItem[];
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMobileSub, setActiveMobileSub] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveMobileSub(null);
  }, [location.pathname]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks: NavItem[] = [
    { name: 'Home', href: '/' },
    {
      name: 'About',
      isDropdown: true,
      items: [
        { name: 'About DRID', href: '/about' },
        { name: 'Director Profile', href: '/director' },
        { name: 'Schools & Faculties', href: '/schools' },
        { name: 'Institutional Data', href: '/giving/data' },
      ]
    },
    {
      name: 'Research',
      isDropdown: true,
      items: [
        { name: 'Research Portal', href: '/research-portal' },
        { name: 'Publications', href: '/publications' },
        { name: 'FEDPUKA Journals', href: '/fedpukajournals' },
        { name: 'Grants & Funding', href: '/grants' },
        { name: 'Research Policy', href: '/research-policy' },
      ]
    },
    {
      name: 'Innovation',
      isDropdown: true,
      items: [
        { name: 'Innovation Hub', href: '/innovation-hub' },
        { name: 'Product Development', href: '/products' },
        { name: 'Intellectual Property', href: '/ip' },
        { name: 'Incubation Center', href: '/incubation' },
      ]
    },
    {
      name: 'Academics',
      isDropdown: true,
      items: [
        { name: 'Upcoming Events', href: '/events' },
        { name: 'News & Notices', href: '/news' },
        { name: 'Admissions', href: '/admissions' },
      ]
    },
  ];

  const isActive = (href: string) => location.pathname === href;
  const isParentActive = (link: NavItem) => {
    if (link.href && isActive(link.href)) return true;
    if (link.isDropdown) {
      return link.items?.some(item => isActive(item.href));
    }
    return false;
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] bg-white border-b border-stone-200 transition-shadow duration-200",
          scrolled ? "shadow-sm" : "shadow-none"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (Single Line) */}
          <Link to="/" className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <img
              src="https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png"
              alt="Federal Polytechnic Ukana Logo"
              className="h-9 lg:h-10 w-auto shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-base lg:text-lg font-semibold tracking-tight text-brand-text whitespace-nowrap shrink-0">
              DRID <span className="text-stone-400 font-normal">·</span> <span className="text-brand-primary">FedPoly Ukana</span>
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              if (link.isDropdown) {
                const active = isParentActive(link);
                return (
                  <React.Fragment key={link.name}>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        className={cn(
                          "inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors outline-none group whitespace-nowrap shrink-0 border-b-2",
                          active
                            ? "text-brand-primary border-brand-primary"
                            : "text-stone-600 border-transparent hover:text-brand-text"
                        )}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="start"
                        sideOffset={10}
                        className="w-auto min-w-[220px] rounded-xl border border-stone-200 bg-white shadow-lg p-1.5 z-[120]"
                      >
                        {link.items?.map((item) => (
                          <DropdownMenuItem
                            key={item.href}
                            className="rounded-lg p-0 overflow-hidden cursor-pointer focus:bg-brand-primary-tint"
                          >
                            <Link
                              to={item.href}
                              className={cn(
                                "w-full px-3.5 py-2.5 text-sm font-medium block whitespace-nowrap transition-colors",
                                isActive(item.href)
                                  ? "text-brand-primary bg-brand-primary-tint font-semibold"
                                  : "text-stone-700 hover:text-brand-primary hover:bg-brand-primary-tint/60"
                              )}
                            >
                              {item.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </React.Fragment>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.href!}
                  className={cn(
                    "py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2",
                    isActive(link.href!)
                      ? "text-brand-primary border-brand-primary"
                      : "text-stone-600 border-transparent hover:text-brand-text"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact Us
            </Link>

            <button
              type="button"
              className="lg:hidden p-2 text-brand-text hover:text-brand-primary transition-colors rounded-lg border border-stone-200 bg-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[110] bg-stone-950/50 lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[86%] max-w-[360px] bg-white flex flex-col border-l border-stone-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Header */}
              <div className="flex justify-between items-center px-5 h-16 border-b border-stone-200 bg-white shrink-0">
                <span className="font-display text-base font-semibold text-brand-text">
                  DRID · FedPoly Ukana
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <div className="divide-y divide-stone-200">
                  {navLinks.map((link) => (
                    <div key={link.name} className="py-1">
                      {link.isDropdown ? (
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveMobileSub(activeMobileSub === link.name ? null : link.name)}
                            className={cn(
                              "flex items-center justify-between w-full py-3.5 text-left text-base font-semibold transition-colors",
                              activeMobileSub === link.name || isParentActive(link)
                                ? "text-brand-primary"
                                : "text-brand-text"
                            )}
                          >
                            <span>{link.name}</span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                activeMobileSub === link.name && "rotate-180"
                              )}
                            />
                          </button>
                          <AnimatePresence>
                            {activeMobileSub === link.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                className="overflow-hidden mb-3"
                              >
                                <div className="bg-surface-subtle rounded-xl border border-stone-200 p-1.5 space-y-0.5">
                                  {link.items?.map((item) => (
                                    <Link
                                      key={item.href}
                                      to={item.href}
                                      onClick={() => setIsOpen(false)}
                                      className={cn(
                                        "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                        isActive(item.href)
                                          ? "bg-white text-brand-primary font-semibold"
                                          : "text-stone-700 hover:bg-white hover:text-brand-primary"
                                      )}
                                    >
                                      <span>{item.name}</span>
                                      <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={link.href!}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "block py-3.5 text-base font-semibold transition-colors",
                            isActive(link.href!) ? "text-brand-primary" : "text-brand-text"
                          )}
                        >
                          {link.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                {/* Mobile Primary Action */}
                <div className="mt-8 pt-6 border-t border-stone-200 space-y-3">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center py-3 px-4 bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold text-sm rounded-lg transition-colors"
                  >
                    Contact Us
                  </Link>
                  <Link
                    to="/events"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center py-3 px-4 bg-surface-subtle hover:bg-stone-200 text-brand-text border border-stone-200 font-semibold text-sm rounded-lg transition-colors"
                  >
                    Workshop &amp; Events
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
