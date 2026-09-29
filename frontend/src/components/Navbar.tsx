import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Link as LinkIcon,
  Info as InfoComponent,
  Globe,
  Mail,
  ExternalLink,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { destinations } from "../data/destinations";
import LanguageChanger from "./LanguageChanger";
import { api, resolveImage } from "../api";

const shortenName = (name: string) =>
  name
    .replace(/\bGame Reserve\b/gi, "GR")
    .replace(/\bReserve\b/gi, "GR")
    .replace(/\bGame Controlled Area\b/gi, "GCA")
    .replace(/\bWildlife Management Area\b/gi, "WMA");

const menuItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    bgImage: "/images/destinations/general/about-min.jpeg",
    viewAllHref: "/about",
    viewAllText: "About TAWA",
    dropdownItems: [
      { name: "History", href: "/about#history" },
      { name: "Vision & Mission", href: "/about#vision" },
      { name: "Core Values", href: "/about#values" },
      { name: "Mandate", href: "/about#mandate" },
      { name: "Board of Directors", href: "/about#board" },
      { name: "Management", href: "/about#management" },
      { name: "Organization Structure", href: "/about#structure" },
      {
        name: "Zones",
        href: "/about#zones",
        subItems: [
          { name: "Northern Zone", href: "/about/zones/northern" },
          { name: "Lake Zone", href: "/about/zones/lake" },
          { name: "Central Zone", href: "/about/zones/central" },
          { name: "Southern Highlands Zone", href: "/about/zones/southern-highlands" },
          { name: "Southern Eastern Zone", href: "/about/zones/southern-eastern" },
          { name: "Western Zone", href: "/about/zones/western" },
          { name: "Dar es Salaam Special Zone", href: "/about/zones/special" },
        ],
      },
    ],
  },
  {
    label: "Conservation",
    href: "/destinations",
    bgImage: "/images/destinations/general/conservation-min.jpeg",
    viewAllHref: "/destinations",
    viewAllText: "VIEW ALL PROTECTED AREA",
    dropdownItems: [
      {
        name: "Game Controlled Area (GCA)",
        href: "/conservation#gca",
        subItems: destinations
          .filter((d) => d.category === "Game Controlled Area")
          .map((d) => ({ name: shortenName(d.name), href: `/destinations/${d.id}` }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Game Reserves (GR)",
        href: "/destinations",
        subItems: destinations
          .filter((d) => d.category === "Game Reserve")
          .map((d) => ({ name: shortenName(d.name), href: `/destinations/${d.id}` }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Historical Sites",
        href: "/conservation#historical",
        subItems: [
          { name: "Kilwa Ruins", href: "/destinations/kilwa" },
          { name: "Kunduchi Ruins", href: "/destinations/kunduchi" },
        ].sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Open Areas",
        href: "/destinations",
        subItems: [
          { name: "Kilwa Open Area North", href: "/destinations" },
          { name: "Kisarawe Open Areas", href: "/destinations" },
          { name: "Simbanguru Open Areas", href: "/destinations" },
          { name: "Talamai Open Area", href: "/destinations" },
        ].sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Others",
        href: "/conservation#others",
        subItems: [
          { name: "Lundo Island", href: "/destinations/lundo" },
          { name: "Makuyuni Wildlife Park", href: "/destinations/makuyuni" },
        ].sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Ramsar Site",
        href: "/conservation#ramsar",
        subItems: destinations
          .filter((d) => d.category === "Ramsar Site")
          .map((d) => ({ name: shortenName(d.name), href: `/destinations/${d.id}` }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Wildlife Management Area (WMA)",
        href: "/conservation#wma",
        subItems: destinations
          .filter((d) => d.category === "WMA")
          .map((d) => ({ name: shortenName(d.name), href: `/destinations/${d.id}` }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      },
      {
        name: "Zoos",
        href: "/conservation#zoos",
        subItems: [
          {
            name: "Government Zoos",
            href: "/conservation/zoos/government-zoos",
            nested: [
              { name: "Ikulu-Dodoma", href: "/destinations/ikulu-dodoma" },
              { name: "Ikulu-DSM", href: "/destinations/ikulu-dsm" },
              { name: "Ofisi ya Waziri Mkuu Dodoma", href: "/destinations/prime-minister-office" },
              { name: "Ruhila Wildlife Park", href: "/destinations/ruhila-zoo" },
              { name: "Tabora Wildlife Park", href: "/destinations/tabora-zoo" },
            ]
          },
          {
            name: "Private Zoos",
            href: "/conservation/zoos/private-zoos",
            nested: [
              { name: "Dar es Salaam Zoo", href: "/destinations/dar-zoo" },
              { name: "Mbweni JKT", href: "/destinations/mbweni-jkt" },
              { name: "Ruvu JKT", href: "/destinations/ruvu-jkt" },
            ]
          },
        ],
      },
    ],
  },
  {
    label: "Tourism",
    href: "/tourism",
    bgImage: "/images/destinations/general/tourism-min.jpeg",
    viewAllHref: "/tourism",
    viewAllText: "Tourism Center",
    dropdownItems: [
      { name: "Tourism Overview", href: "/tourism" },
      { name: "Tourism Activities", href: "/tourism/activities" },
      { name: "Tourism Products", href: "/tourism/products" },
    ],
  },
  {
    label: "Investments",
    href: "/investments",
    bgImage: "/images/destinations/general/investiment-min.jpeg",
    viewAllHref: "/investments",
    viewAllText: "Investment Guide",
    dropdownItems: [
      { name: "Investment Overview", href: "/investments" },
      { name: "Why Invest with TAWA", href: "/investments/why-invest" },
      { name: "How Invest with TAWA", href: "/investments/how-invest" },
      { name: "Investment Opportunities", href: "/investments/opportunities" },
      { name: "TAWA Investment Guide", href: "/investments/guide" },
    ],
  },
  {
    label: "Media Centre",
    href: "/media-centre/news-events",
    bgImage: "/images/destinations/general/media-min.jpeg",
    viewAllHref: "/media-centre/news-events",
    viewAllText: "Media Portal",
    dropdownItems: [
      { name: "News & Events", href: "/media-centre/news-events" },
      { name: "Announcements", href: "/media-centre/announcements" },
      {
        name: "Media Gallery",
        href: "/media-centre/photos",
        subItems: [
          { name: "Photo Gallery", href: "/media-centre/photos" },
          { name: "Video Gallery", href: "/media-centre/videos" },
        ],
      },
    ],
  },
  {
    label: "Publication",
    href: "/publications",
    bgImage: "/images/destinations/general/media-min.jpeg",
    viewAllHref: "/publications",
    viewAllText: "All Publications",
    dropdownItems: [
      { name: "Regulations", href: "/publications#regulations" },
      { name: "Newsletter", href: "/publications#newsletter" },
      { name: "Brochures", href: "/publications#brochures" },
      { name: "Research Publications", href: "/publications#research" },
      { name: "Statistical Reports", href: "/publications#statistics" },
      { name: "Financial Reports", href: "/publications#financial" },
      { name: "Other Publications", href: "/publications#other" },
    ],
  },
  {
    label: "E-Service",
    href: "#",
    bgImage: "/images/destinations/general/services-min.jpeg",
    dropdownItems: [
      { name: "MNRT Portal", href: "https://portal.maliasili.go.tz/" },
      { name: "Staff mail", href: "https://mail.tawa.go.tz/" },
      { name: "Utalii Kiganjani", href: "https://utalii.maliasili.go.tz/" },
    ],
  },
  {
    label: "Plan Your Visit",
    href: "/plan-visit",
    isCTA: true,
    bgImage: "/images/destinations/general/tourism-min.jpeg",
    dropdownItems: [
      { name: "Permits & Visas", href: "/permits" },
      { name: "Rules & Regulations", href: "/rules" },
      { name: "Conservation Tariffs (Fees)", href: "/tariffs" },
      { name: "Visit Fee Calculator", href: "/plan-visit#calculator" },
    ],
  },

];


interface DropdownItem {
  name: string;
  href: string;
  subItems?: {
    name: string;
    href: string;
    nested?: { name: string; href: string }[];
  }[];
}

interface MenuItem {
  label: string;
  href: string;
  isLocal?: boolean;
  isCTA?: boolean;
  bgImage?: string;
  viewAllHref?: string;
  viewAllText?: string;
  useDestinations?: boolean;
  dropdownItems?: DropdownItem[];
}

interface NavbarProps {
  customMenuItems?: MenuItem[];
}

const dropdownVariants: any = {
  hidden: { opacity: 0, y: -4, scale: 0.99, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 400,
      mass: 0.4,
    },
  },
  exit: {
    opacity: 0,
    y: -2,
    scale: 1,
    filter: "blur(2px)",
    transition: { duration: 0.1, ease: "easeIn" },
  },
};

const itemVariants = (i: number): any => ({
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 280,
      delay: i * 0.035,
    },
  },
});

const subItemVariants = (i: number): any => ({
  hidden: { opacity: 0, y: 6, filter: "blur(2px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      delay: i * 0.02,
    },
  },
});

const handleLocalNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const targetId = href.substring(1);
    const elem = document.getElementById(targetId);
    if (elem) {
      const navbarHeight = 140; // Approx navbar offset
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }
};

const Navbar = ({ customMenuItems }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [openNestedMenu, setOpenNestedMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nestedCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isDark, setIsDark] = useState(() => {
    return (
      document.documentElement.classList.contains("dark") ||
      localStorage.getItem("theme") === "dark"
    );
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const currentMenuItems = customMenuItems || menuItems;
  const navigate = useNavigate();
  const [dynamicBgImages, setDynamicBgImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

    // Fetch Navbar Images
    api.getNavbarSettings().then(res => {
      if (res.data) setDynamicBgImages(res.data);
    }).catch(err => console.error("Navbar images error:", err));

    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    // Auth Check
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userStr));
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSearchResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await api.search(searchQuery);
        setSearchResults(res.data);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.classList.remove("mobile-menu-open");
    }
  }, [isMobileOpen]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
    window.location.href = '/admin-portal';
  };

  const openMenuFn = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeMenuFn = () => {
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
      setOpenSubMenu(null);
      setOpenNestedMenu(null);
    }, 80);
  };
  const keepOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const openSubMenuFn = (name: string) => {
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenSubMenu(name);
  };
  const closeSubMenuFn = () => {
    subCloseTimer.current = setTimeout(() => {
      setOpenSubMenu(null);
      setOpenNestedMenu(null);
    }, 150);
  };
  const keepSubOpen = () => {
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const openNestedMenuFn = (name: string) => {
    if (nestedCloseTimer.current) clearTimeout(nestedCloseTimer.current);
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenNestedMenu(name);
  };
  const closeNestedMenuFn = () => {
    nestedCloseTimer.current = setTimeout(() => {
      setOpenNestedMenu(null);
    }, 150);
  };
  const keepNestedOpen = () => {
    if (nestedCloseTimer.current) clearTimeout(nestedCloseTimer.current);
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300`}
    >
      {/* Utility / Links Bar */}
      <div
        className={`nav-utility-bar bg-card text-muted-foreground text-[10px] lg:text-xs font-bold uppercase tracking-widest hidden md:block transition-all duration-300 border-b border-border ${isScrolled ? "py-0.5" : "py-1"}`}
      >
        <div className="px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-6">
          {/* Social Media + Contact - Far Left */}
          <div className="flex items-center gap-3">
            <a href="https://www.facebook.com/tawa.tanzania" target="_blank" rel="noopener noreferrer" className="text-[#1877F2] hover:opacity-80 transition-opacity" title="Facebook">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href="https://twitter.com/tawa_tanzania" target="_blank" rel="noopener noreferrer" className="text-[#1DA1F2] hover:opacity-80 transition-opacity" title="Twitter">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.instagram.com/tawa_tanzania" target="_blank" rel="noopener noreferrer" className="text-[#E4405F] hover:opacity-80 transition-opacity" title="Instagram">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.youtube.com/@tawatanzania3492" target="_blank" rel="noopener noreferrer" className="text-[#FF0000] hover:opacity-80 transition-opacity" title="YouTube">
              <Youtube className="w-3.5 h-3.5" />
            </a>
            <span className="w-px h-3 bg-border" />
            <Link to="/contact" className="hover:text-safari-green transition-colors flex items-center gap-1.5 normal-case font-medium tracking-normal text-[11px] lg:text-[13px]">
              <Phone className="w-3 h-3" /> Contact Us
            </Link>
          </div>

          {/* Portal Links - Far Right */}
          <div className="flex items-center gap-5 normal-case font-medium tracking-normal text-[11px] lg:text-[13px]">
            <a href="https://eoffice.gov.go.tz/" target="_blank" rel="noopener noreferrer" className="hover:text-safari-green transition-colors flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> E-Office
            </a>
            <span className="w-px h-3 bg-border" />
            <a href="https://mail.tawa.go.tz/" target="_blank" rel="noopener noreferrer" className="hover:text-safari-green transition-colors flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Staff Mail
            </a>
            <span className="w-px h-3 bg-border" />
            <a href="https://portal.maliasili.go.tz/" target="_blank" rel="noopener noreferrer" className="hover:text-safari-green transition-colors flex items-center gap-1.5">
              <ExternalLink className="w-3.5 h-3.5" /> MNRT Portal
            </a>
            <span className="w-px h-3 bg-border" />
            <LanguageChanger isScrolled={false} variant="light" />
          </div>
        </div>
      </div>

      {/* Top Header Bar */}
      <div
        className={`nav-top-header-bar bg-[#F5F5F5] text-[#5F7F2E] border-b border-[#E5E5E5] transition-all duration-300 hidden md:block relative overflow-hidden ${isScrolled
          ? "opacity-0 h-0 py-0 border-none pointer-events-none"
          : "opacity-100 h-auto py-2"
          }`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-card/0 via-card/30 to-card/0 pointer-events-none shine-anim opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 relative z-10">
          <Link
            to="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <img
              src="/coat_of_arms_transparent.png"
              alt="Tanzania Coat of Arms"
              className="h-12 lg:h-16 w-auto object-contain"
              // @ts-ignore
              fetchpriority="high"
              loading="eager"
            />
          </Link>

          <div className="flex-1 text-center font-montserrat flex flex-col gap-0.5 items-center">
            <span className="text-[10px] lg:text-[11px] font-bold tracking-[0.3em] lg:tracking-[0.4em] text-[#B8860B] uppercase">
              The United Republic of Tanzania
            </span>
            <div className="h-[1px] w-20 bg-[#5F7F2E]/20" />
            <strong className="text-sm lg:text-lg font-black tracking-tight text-[#5F7F2E] uppercase leading-tight">
              Tanzania Wildlife Management Authority
            </strong>
          </div>

          <Link
            to="/"
            className="flex items-center justify-end hover:opacity-80 transition-opacity"
          >
            <img
              src="/tawa_logo_transparent.png"
              alt="TAWA Logo"
              className="h-12 lg:h-16 w-auto object-contain"
              // @ts-ignore
              fetchpriority="high"
              loading="eager"
            />
          </Link>
        </div>
      </div>

      <div
        className={`nav-main-bar-wrapper transition-all duration-500 ${isScrolled
          ? `bg-[#1b321a] shadow-[0_8px_32px_rgba(0,0,0,0.4)] border-b border-tawa-gold/20`
          : `${isDark ? "bg-[#1b321a]/95" : "bg-safari-green"} backdrop-blur-xl border-b border-white/10`
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="nav-main-bar-content flex items-center justify-between h-12 w-full gap-4">
            {/* Mobile Toggle - Left */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className={`p-2.5 -ml-2 rounded-xl transition-all duration-300 text-white bg-white/10 hover:bg-white/20 border border-white/10 shadow-lg active:scale-95`}
                aria-label="Toggle menu"
              >
                {isMobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex flex-1 items-center justify-center">
              <div className="flex items-center gap-3 xl:gap-4 w-full justify-evenly px-2">
                {currentMenuItems.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {item.dropdownItems || item.useDestinations ? (
                      <div
                        className="relative"
                        onMouseEnter={() => openMenuFn(item.label)}
                        onMouseLeave={closeMenuFn}
                      >
                        {item.isCTA ? (
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="rounded-md"
                          >
                            <Link
                              to={item.href}
                              className={`px-4 py-2 rounded-lg font-montserrat text-[10px] xl:text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 shadow-lg flex items-center gap-2 mirror-shine gold-gradient text-white hover:brightness-110 active:scale-95`}
                            >
                              {item.label}
                              <motion.span
                                animate={{
                                  rotate: openMenu === item.label ? 180 : 0,
                                }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                                className="inline-flex"
                              >
                                <ChevronDown className="w-3 h-3" />
                              </motion.span>
                            </Link>
                          </motion.div>
                        ) : (
                          <Link
                            to={item.href}
                            className={`flex items-center gap-0.5 relative px-0.5 py-1 font-montserrat text-[10px] xl:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 text-white hover:text-yellow-300`}
                          >
                            {item.label}
                            <motion.span
                              animate={{
                                rotate: openMenu === item.label ? 180 : 0,
                              }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="inline-flex"
                            >
                              <ChevronDown className="w-3 h-3" />
                            </motion.span>
                            <motion.span
                              className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-safari-gold`}
                              animate={{
                                width:
                                  openMenu === item.label
                                    ? "calc(100% - 0.75rem)"
                                    : "0%",
                              }}
                              transition={{ duration: 0.25 }}
                            />
                          </Link>
                        )}

                        <AnimatePresence>
                          {openMenu === item.label && (
                            <motion.div
                              variants={dropdownVariants as any}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className={`nav-dropdown-wrapper absolute top-full pt-4 z-[90] max-w-[calc(100vw-2rem)] ${idx >= currentMenuItems.length - 4 ? 'right-0 w-[42rem]' : 'left-1/2 -translate-x-1/2 w-[42rem]'} ${!item.bgImage ? '!w-[14rem]' : ''}`}
                              onMouseEnter={keepOpen}
                              onMouseLeave={closeMenuFn}
                            >
                              <div className={`nav-dropdown-container relative rounded-b-3xl flex bg-gradient-to-br from-white/95 via-[#F8FAF5]/95 to-[#E9F0DB]/90 dark:from-[#142914]/98 dark:via-[#0e1f0e]/98 dark:to-[#060c06]/95 backdrop-blur-xl shadow-[0_32px_96px_rgba(27,50,26,0.15)] dark:shadow-[0_48px_128px_rgba(0,0,0,0.6)] border border-[#5F7F2E]/20 dark:border-white/10 w-full`}>
                                {(dynamicBgImages[item.label] || item.bgImage) && (
                                  <div
                                    className={`nav-dropdown-image-col relative hidden md:block overflow-hidden border-r border-safari-green/20 shrink-0 z-10 rounded-bl-3xl group/image ${item.label === "Conservation" ? "w-[16rem]" : "w-[20rem]"}`}
                                  >
                                    <motion.img
                                      initial={{ opacity: 0, scale: 1.05 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ duration: 0.8 }}
                                      src={resolveImage(dynamicBgImages[item.label] || item.bgImage)}
                                      alt={item.label}
                                      className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70" />
                                    <motion.div
                                      initial={{ opacity: 0, y: 12 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                                      className="absolute bottom-6 left-6 right-6"
                                    >
                                      <h4 className="text-white font-black text-lg tracking-wider uppercase drop-shadow-md">{item.label}</h4>
                                      <p className="text-white/90 text-[10px] font-semibold mt-1">Discover the beauty of Tanzania.</p>
                                    </motion.div>
                                  </div>
                                )}

                                <div
                                  className={`nav-dropdown-content-col relative z-20 p-8 ${item.bgImage ? "flex-1" : "w-full"} flex flex-col justify-center bg-white/50 dark:bg-transparent`}
                                >
                                  <div className="w-full">
                                    <div className="nav-dropdown-header mb-5 pb-3 border-b border-safari-green/20 dark:border-white/10 flex justify-between items-end">
                                      <h3 className="text-xs font-black text-safari-green dark:text-safari-gold uppercase tracking-[0.2em]">{item.label} Overview</h3>
                                      <span className="text-[10px] font-bold text-gray-900/50 dark:text-white/40 uppercase">Explore Features</span>
                                    </div>
                                    <div
                                      className="nav-dropdown-items-grid relative grid grid-cols-2 gap-x-6 gap-y-3"
                                    >
                                      {item.useDestinations
                                        ? destinations
                                          .slice(0, 6)
                                          .map((dest, dIdx) => (
                                            <motion.div
                                              key={dest.id}
                                              variants={
                                                itemVariants(dIdx) as any
                                              }
                                              initial="hidden"
                                              animate="visible"
                                              onMouseEnter={keepOpen}
                                            >
                                              <Link
                                                to={`/destinations/${dest.id}`}
                                                className="nav-dropdown-item-link relative px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-safari-green dark:hover:bg-safari-green rounded-lg transition-all flex items-center gap-2 group/link border border-black/5 dark:border-white/5 hover:shadow-md hover:translate-x-1 duration-300"
                                              >
                                                <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/link:bg-gradient-to-r group-hover/link:from-amber-400 group-hover/link:to-emerald-500 group-hover/link:border-transparent group-hover/link:text-white group-hover/link:scale-110 group-hover/link:rotate-6 group-hover/link:shadow-md shrink-0">{dIdx + 1}</span>
                                                <span className="font-outfit tracking-wide">{shortenName(dest.name)}</span>
                                              </Link>
                                            </motion.div>
                                          ))
                                        : item.dropdownItems?.map(
                                          (dropItem, dIdx) => (
                                            <motion.div
                                              key={dIdx}
                                              variants={
                                                itemVariants(dIdx) as any
                                              }
                                              initial="hidden"
                                              animate="visible"
                                              className={`relative ${item.label === "Conservation" ? "w-full" : ""}`}
                                              onMouseEnter={keepOpen}
                                            >
                                              {dropItem.subItems ? (
                                                <div
                                                  className="relative w-full"
                                                  onMouseEnter={() =>
                                                    openSubMenuFn(
                                                      dropItem.name,
                                                    )
                                                  }
                                                  onMouseLeave={
                                                    closeSubMenuFn
                                                  }
                                                >
                                                  <div
                                                    className={`nav-dropdown-item-link px-3 py-1.5 text-xs font-bold rounded-lg transition-all duration-300 flex items-center justify-between gap-2 border shadow-sm cursor-default border-black/5 dark:border-white/5 ${openSubMenu ===
                                                      dropItem.name
                                                      ? "text-white bg-safari-green shadow-md translate-x-1 border-transparent dark:bg-safari-green"
                                                      : "text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-safari-green dark:hover:bg-safari-green hover:shadow-md hover:translate-x-1"
                                                      }`}
                                                  >
                                                    <div className="flex items-center gap-2">
                                                      <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/sub:bg-gradient-to-r group-hover/sub:from-amber-400 group-hover/sub:to-emerald-500 group-hover/sub:border-transparent group-hover/sub:text-white group-hover/sub:scale-110 group-hover/sub:rotate-6 group-hover/sub:shadow-md shrink-0">{dIdx + 1}</span>
                                                      <span className="font-outfit tracking-wide">{dropItem.name}</span>
                                                    </div>
                                                    <div
                                                      className={`transition-transform duration-200 ${openSubMenu === dropItem.name ? "translate-x-1" : ""}`}
                                                    >
                                                      <ChevronDown className={`w-3.5 h-3.5 text-current opacity-70 transition-transform ${idx >= currentMenuItems.length - 4 ? "rotate-90" : "-rotate-90"}`} />
                                                    </div>
                                                  </div>

                                                  <AnimatePresence>
                                                    {openSubMenu ===
                                                      dropItem.name && (
                                                        <motion.div
                                                          initial={{
                                                            opacity: 0,
                                                            x: idx >= currentMenuItems.length - 4 ? 8 : -8,
                                                            filter:
                                                              "blur(4px)",
                                                          }}
                                                          animate={{
                                                            opacity: 1,
                                                            x: 0,
                                                            filter:
                                                              "blur(0px)",
                                                          }}
                                                          exit={{
                                                            opacity: 0,
                                                            x: idx >= currentMenuItems.length - 4 ? 4 : -4,
                                                            filter:
                                                              "blur(2px)",
                                                          }}
                                                          transition={{
                                                            type: "spring",
                                                            damping: 25,
                                                            stiffness: 400,
                                                            mass: 0.4,
                                                          }}
                                                          className={`absolute top-0 ${dropItem.subItems.length > 10 ? 'w-[26rem]' : 'w-[24rem]'} z-[100] ${(idx >= currentMenuItems.length - 4 || dIdx % 2 === 0) ? "right-[calc(100%+1.5rem)] pr-2" : "left-[calc(100%+1.5rem)] pl-2"}`}
                                                          onMouseEnter={
                                                            keepSubOpen
                                                          }
                                                          onMouseLeave={
                                                            closeSubMenuFn
                                                          }
                                                        >
                                                          <div className="bg-gradient-to-br from-white/95 via-[#F8FAF5]/95 to-[#E9F0DB]/90 dark:from-[#142914]/98 dark:via-[#0e1f0e]/98 dark:to-[#060c06]/95 backdrop-blur-xl rounded-2xl shadow-[0_24px_72px_rgba(27,50,26,0.12)] dark:shadow-[0_32px_96px_rgba(0,0,0,0.5)] border border-[#5F7F2E]/20 dark:border-white/10 p-3 relative">
                                                            <div className={`relative z-10 grid ${dropItem.subItems.length > 10 ? 'grid-cols-2 max-h-[35vh]' : 'grid-cols-2 max-h-[45vh]'} gap-x-1.5 gap-y-0.5 overflow-y-auto custom-scrollbar px-1`}>
                                                              {dropItem.subItems.map(
                                                                (
                                                                  sub,
                                                                  sIdx,
                                                                ) => (
                                                                  <motion.div
                                                                    key={sIdx}
                                                                    variants={subItemVariants(sIdx) as any}
                                                                    initial="hidden"
                                                                    animate="visible"
                                                                    className="relative"
                                                                  >
                                                                    {sub.nested ? (
                                                                      <div
                                                                        onMouseEnter={() =>
                                                                          openNestedMenuFn(
                                                                            sub.name,
                                                                          )
                                                                        }
                                                                        onMouseLeave={
                                                                          closeNestedMenuFn
                                                                        }
                                                                      >
                                                                        <Link
                                                                          to={sub.href}
                                                                          onClick={closeMenuFn}
                                                                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all duration-300 flex items-center justify-between gap-2 group/sub hover:shadow-md hover:translate-x-1 ${openNestedMenu ===
                                                                            sub.name
                                                                            ? "text-white bg-safari-green"
                                                                            : "text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white hover:bg-safari-green dark:hover:bg-safari-green"
                                                                            }`}
                                                                        >
                                                                          <div className="flex items-center gap-2">
                                                                            <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/sub:bg-gradient-to-r group-hover/sub:from-amber-400 group-hover/sub:to-emerald-500 group-hover/sub:border-transparent group-hover/sub:text-white group-hover/sub:scale-110 group-hover/sub:rotate-6 group-hover/sub:shadow-md shrink-0">{sIdx + 1}</span>
                                                                            <span className="font-outfit tracking-wide">{sub.name}</span>
                                                                          </div>
                                                                          <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${idx >= currentMenuItems.length - 4 ? "rotate-90" : "-rotate-90"}`} />
                                                                        </Link>

                                                                        <AnimatePresence>
                                                                          {openNestedMenu ===
                                                                            sub.name && (
                                                                              <motion.div
                                                                                initial={{
                                                                                  opacity: 0,
                                                                                  x: idx >= currentMenuItems.length - 4 ? 8 : -8,
                                                                                  filter:
                                                                                    "blur(4px)",
                                                                                }}
                                                                                animate={{
                                                                                  opacity: 1,
                                                                                  x: 0,
                                                                                  filter:
                                                                                    "blur(0px)",
                                                                                }}
                                                                                exit={{
                                                                                  opacity: 0,
                                                                                  x: idx >= currentMenuItems.length - 4 ? 4 : -4,
                                                                                  filter:
                                                                                    "blur(2px)",
                                                                                }}
                                                                                transition={{
                                                                                  type: "spring",
                                                                                  damping: 25,
                                                                                  stiffness: 400,
                                                                                  mass: 0.4,
                                                                                }}
                                                                                className={`absolute top-0 w-72 z-[110] ${idx >= currentMenuItems.length - 4 ? "right-[calc(100%+1rem)] pr-2" : "left-full pl-2"}`}
                                                                                onMouseEnter={
                                                                                  keepNestedOpen
                                                                                }
                                                                                onMouseLeave={
                                                                                  closeNestedMenuFn
                                                                                }
                                                                              >
                                                                                <div className="bg-gradient-to-br from-white/95 via-[#F8FAF5]/95 to-[#E9F0DB]/90 dark:from-[#142914]/98 dark:via-[#0e1f0e]/98 dark:to-[#060c06]/95 backdrop-blur-xl rounded-2xl shadow-[0_32px_96px_rgba(27,50,26,0.15)] dark:shadow-[0_40px_120px_rgba(0,0,0,0.6)] border border-[#5F7F2E]/20 dark:border-white/10 p-4 relative">
                                                                                  <div className="relative z-10 space-y-0.5 max-h-[50vh] overflow-y-auto custom-scrollbar px-1">
                                                                                    {sub.nested.map(
                                                                                      (
                                                                                        nest,
                                                                                        nIdx,
                                                                                      ) => (
                                                                                        <Link
                                                                                          key={
                                                                                            nIdx
                                                                                          }
                                                                                          to={
                                                                                            nest.href
                                                                                          }
                                                                                          className="flex items-center gap-2.5 px-3 py-1 text-xs font-bold text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white hover:bg-safari-green dark:hover:bg-safari-green rounded-lg transition-all duration-300 group/nest hover:shadow-md hover:translate-x-1"
                                                                                        >
                                                                                           <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/nest:bg-gradient-to-r group-hover/nest:from-amber-400 group-hover/nest:to-emerald-500 group-hover/nest:border-transparent group-hover/nest:text-white group-hover/nest:scale-110 group-hover/nest:rotate-6 group-hover/nest:shadow-md shrink-0">{nIdx + 1}</span>
                                                                                           <span className="font-outfit tracking-wide">{nest.name}</span>
                                                                                        </Link>
                                                                                      ),
                                                                                    )}
                                                                                    {sub
                                                                                      .nested
                                                                                      .length ===
                                                                                      0 && (
                                                                                        <div className="px-4 py-3 text-xs italic text-gray-900/50 text-center">
                                                                                          No
                                                                                          areas
                                                                                          listed
                                                                                          yet
                                                                                        </div>
                                                                                      )}
                                                                                  </div>
                                                                                  <div className="mt-2 pt-2 border-t border-black/10">
                                                                                    <Link
                                                                                      to={sub.href}
                                                                                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-[9px] font-black text-white safari-gradient shadow-sm rounded-lg transition-all duration-300 uppercase tracking-widest hover:-translate-y-0.5"
                                                                                    >
                                                                                      <span>
                                                                                        Explore
                                                                                        All{" "}
                                                                                        {
                                                                                          sub.name
                                                                                        }
                                                                                      </span>
                                                                                    </Link>
                                                                                  </div>
                                                                                </div>
                                                                              </motion.div>
                                                                            )}
                                                                        </AnimatePresence>
                                                                      </div>
                                                                    ) : (
                                                                      <Link
                                                                        to={
                                                                          sub.href
                                                                        }
                                                                        className="flex items-center gap-2.5 px-3 py-1 text-xs font-bold text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white hover:bg-safari-green dark:hover:bg-safari-green rounded-lg transition-all duration-300 group/sub hover:shadow-md hover:translate-x-1"
                                                                      >
                                                                         <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/sub:bg-gradient-to-r group-hover/sub:from-amber-400 group-hover/sub:to-emerald-500 group-hover/sub:border-transparent group-hover/sub:text-white group-hover/sub:scale-110 group-hover/sub:rotate-6 group-hover/sub:shadow-md shrink-0">{sIdx + 1}</span>
                                                                        <span className="font-outfit tracking-wide">{sub.name}</span>
                                                                      </Link>
                                                                    )}
                                                                  </motion.div>
                                                                ),
                                                              )}
                                                            </div>
                                                            <div className="mt-2 pt-2 border-t border-black/10">
                                                              <Link
                                                                to={
                                                                  dropItem.href
                                                                }
                                                                className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-[9px] font-black text-white safari-gradient shadow-sm rounded-lg transition-all duration-300 uppercase tracking-widest hover:-translate-y-0.5"
                                                              >
                                                                <span>
                                                                  View All{" "}
                                                                  {
                                                                    dropItem.name
                                                                  }
                                                                </span>
                                                              </Link>
                                                            </div>
                                                          </div>
                                                        </motion.div>
                                                      )}
                                                  </AnimatePresence>
                                                </div>
                                              ) : dropItem.href.startsWith(
                                                "http",
                                              ) ? (
                                                <a
                                                  href={dropItem.href}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="nav-dropdown-item-link relative px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-safari-green dark:hover:bg-safari-green hover:shadow-md rounded-lg transition-all duration-300 flex items-center gap-2 group/link border border-black/5 dark:border-white/5 shadow-sm hover:translate-x-1"
                                                >
                                                  <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/link:bg-gradient-to-r group-hover/link:from-amber-400 group-hover/link:to-emerald-500 group-hover/link:border-transparent group-hover/link:text-white group-hover/link:scale-110 group-hover/link:rotate-6 group-hover/link:shadow-md shrink-0">{dIdx + 1}</span>
                                                  <span className="font-outfit tracking-wide">{dropItem.name}</span>
                                                  <LinkIcon className="w-3 h-3 ml-auto opacity-30" />
                                                </a>
                                              ) : (
                                                <Link
                                                  to={dropItem.href}
                                                  className="nav-dropdown-item-link relative px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-white/80 hover:text-white dark:hover:text-white bg-black/5 dark:bg-white/5 hover:bg-safari-green dark:hover:bg-safari-green hover:shadow-md rounded-lg transition-all duration-300 flex items-center gap-2 group/link border border-black/5 dark:border-white/5 shadow-sm hover:translate-x-1"
                                                >
                                                  <span className="w-5 h-5 rounded-md bg-emerald-500/10 dark:bg-amber-400/15 border border-emerald-500/30 dark:border-amber-400/30 text-emerald-700 dark:text-amber-300 font-montserrat font-black text-[10px] flex items-center justify-center transition-all duration-300 group-hover/link:bg-gradient-to-r group-hover/link:from-amber-400 group-hover/link:to-emerald-500 group-hover/link:border-transparent group-hover/link:text-white group-hover/link:scale-110 group-hover/link:rotate-6 group-hover/link:shadow-md shrink-0">{dIdx + 1}</span>
                                                  <span className="font-outfit tracking-wide">{dropItem.name}</span>
                                                </Link>
                                              )}
                                            </motion.div>
                                          ),
                                        )}
                                    </div>



                                    {item.viewAllHref && (
                                      <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.1 }}
                                        className="nav-dropdown-view-all mt-1.5 pt-1.5 border-t border-black/10 relative z-30"
                                        onMouseEnter={keepOpen}
                                      >
                                        {item.viewAllHref.startsWith(
                                          "http",
                                        ) ? (
                                          <a
                                            href={item.viewAllHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="nav-dropdown-view-all-btn block px-3 py-1.5 text-[9px] font-black text-white safari-gradient dark:gold-gradient dark:text-black shadow-sm rounded-lg text-center uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5"
                                          >
                                            {item.viewAllText}
                                          </a>
                                        ) : (
                                          <Link
                                            to={item.viewAllHref}
                                            className="nav-dropdown-view-all-btn block px-3 py-1.5 text-[9px] font-black text-white safari-gradient dark:gold-gradient dark:text-black shadow-sm rounded-lg text-center uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5"
                                          >
                                            {item.viewAllText}
                                          </Link>
                                        )}
                                      </motion.div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : item.isLocal ? (
                      <a
                        href={item.href}
                        onClick={(e) => handleLocalNavClick(e, item.href)}
                        className={`relative group px-1 py-1 font-montserrat text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 text-white hover:text-yellow-300`}
                      >
                        {item.label}
                        <span
                          className={`absolute left-0 -bottom-0.5 h-[2px] w-0 group-hover:w-full transition-all duration-300 rounded-full bg-yellow-300`}
                        />
                      </a>
                    ) : item.isCTA ? (
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        animate={{
                          boxShadow: [
                            "0px 0px 0px 0px rgba(234, 180, 5, 0)",
                            "0px 0px 15px 5px rgba(234, 180, 5, 0.4)",
                            "0px 0px 0px 0px rgba(234, 180, 5, 0)",
                          ],
                        }}
                        transition={{
                          boxShadow: { repeat: Infinity, duration: 2 },
                        }}
                        className="rounded-md"
                      >
                        <Link
                          to={item.href}
                          className={`px-4 py-2 rounded-lg font-montserrat text-[10px] xl:text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 shadow-lg block mirror-shine gold-gradient text-white hover:brightness-110 active:scale-95`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ) : (
                      <Link
                        to={item.href}
                        className={`relative group px-0.5 py-1 font-montserrat text-[10px] xl:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 text-white hover:text-yellow-300`}
                      >
                        {item.label}
                        <span
                          className={`absolute left-0 -bottom-0.5 h-[2px] w-0 group-hover:w-full transition-all duration-300 rounded-full bg-yellow-300`}
                        />
                      </Link>
                    )}
                  </motion.div>
                ))}

                {/* Search Toggle */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 ml-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10 flex-shrink-0"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Mobile Actions - Right side */}
            <div className="flex lg:hidden items-center gap-1">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Right side group */}
            <div className="flex items-center justify-end gap-1 lg:gap-3 flex-shrink-0">
              <div className="lg:hidden">
                <LanguageChanger isScrolled={isScrolled} variant="dark" />
              </div>
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-colors text-white hover:bg-white/10`}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
            className={`lg:hidden fixed inset-y-0 left-0 z-[2000] w-[85%] max-w-[320px] bg-[#1b321a] flex flex-col shadow-[20px_0_60px_rgba(0,0,0,0.6)] border-r border-tawa-gold/30`}
          >
            {/* Overlay for click-to-close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm -z-10 w-[200vw] -left-[100vw]"
            />
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-border bg-card/50">
              <div className="flex items-center gap-3">
                <img src="/tawa_logo_transparent.png" alt="Logo" className="h-10 w-auto" />
                <span className="font-black text-tawa-gold text-sm tracking-tighter uppercase font-montserrat">TAWA Portal</span>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-3 rounded-2xl bg-safari-green/10 text-safari-green hover:bg-safari-green hover:text-white transition-all"
                aria-label="Close menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-8 space-y-4">
              {currentMenuItems.map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    {item.isLocal ? (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          setIsMobileOpen(false);
                          handleLocalNavClick(e, item.href);
                        }}
                        className="flex-1 px-5 py-3 rounded-2xl text-white font-bold text-lg bg-white/5 hover:bg-tawa-gold hover:text-tawa-green transition-all border border-white/10"
                      >
                        {item.label}
                      </a>
                    ) : item.isCTA ? (
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex-1 px-5 py-3 rounded-2xl gold-gradient text-white font-black text-center text-lg shadow-lg uppercase tracking-tight"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="flex-1 flex items-center justify-between px-5 py-3 rounded-2xl text-white font-black text-lg border border-white/10 bg-white/5 shadow-sm active:scale-[0.98] transition-all group"
                      >
                        {item.label}
                        <ArrowRight className="w-4 h-4 text-tawa-gold opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </Link>
                    )}

                    {(item.dropdownItems || item.useDestinations) && (
                      <button
                        onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === item.label ? null : item.label)}
                        className={`p-3 rounded-xl border transition-all ${activeMobileSubmenu === item.label ? 'bg-tawa-gold border-tawa-gold shadow-lg shadow-tawa-gold/20' : 'bg-safari-green/5 border-safari-green/10'}`}
                      >
                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeMobileSubmenu === item.label ? 'rotate-180 text-tawa-green' : 'text-safari-green'}`} />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {(activeMobileSubmenu === item.label) && (item.dropdownItems || item.useDestinations) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-2 ml-4 border-l-2 border-tawa-gold/20 pl-4 py-2 mt-2">
                          {item.useDestinations && (
                            <div className="space-y-4 mb-4">
                              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-safari-green/60 px-4">Browse by Category</div>
                              <div className="grid grid-cols-1 gap-2">
                                {item.dropdownItems?.map((dropItem, idx) => (
                                  <Link
                                    key={idx}
                                    to={dropItem.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-sm font-black text-white bg-white/5 border border-white/10 rounded-xl transition-all"
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-safari-green" />
                                    {dropItem.name}
                                    <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-30" />
                                  </Link>
                                ))}
                              </div>
                              <div className="h-px bg-border/50 mx-4" />
                              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-safari-green/60 px-4">Featured Destinations</div>
                            </div>
                          )}

                          {item.useDestinations
                            ? destinations.slice(0, 8).map((dest, destIdx) => (
                              <Link
                                key={dest.id}
                                to={`/destinations/${dest.id}`}
                                onClick={() => setIsMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/5"
                              >
                                <span className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-400 to-emerald-600 text-white font-montserrat font-black text-[10px] flex items-center justify-center shadow-sm shrink-0 mr-2">{destIdx + 1}</span>
                                <span className="font-outfit font-medium">{shortenName(dest.name)}</span>
                              </Link>
                            ))
                            : item.dropdownItems?.map((dropItem, idx) => (
                              <div key={idx} className="space-y-1 py-1">
                                {dropItem.href.startsWith("http") ? (
                                  <a
                                    href={dropItem.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsMobileOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-sm font-black text-safari-green bg-safari-green/5 hover:text-white hover:bg-safari-green rounded-xl transition-all duration-300 border border-safari-green/10"
                                  >
                                    <Globe className="w-3.5 h-3.5 opacity-50" />
                                    {dropItem.name}
                                    <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                                  </a>
                                ) : (
                                  <Link
                                    to={dropItem.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 text-sm font-black rounded-xl transition-all duration-300 border ${activeMobileSubmenu === item.label ? 'text-white bg-white/5 border-white/10' : 'text-white/80 border-transparent'}`}
                                  >
                                    <span className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-400 to-emerald-600 text-white font-montserrat font-black text-[10px] flex items-center justify-center shadow-sm shrink-0 mr-2">{idx + 1}</span>
                                    {dropItem.name}
                                    <ChevronDown className="w-3.5 h-3.5 ml-auto opacity-30 -rotate-90" />
                                  </Link>
                                )}

                                {dropItem.subItems && (
                                  <div className="ml-4 border-l-2 border-slate-200 pl-4 py-2 space-y-3">
                                    {dropItem.subItems.slice(0, 8).map((sub, sIdx) => (
                                      <Link
                                        key={sIdx}
                                        to={sub.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="block py-1 text-[13px] font-bold text-muted-foreground hover:text-safari-green transition-colors"
                                      >
                                        <span className="w-5 h-5 rounded-md bg-gradient-to-br from-amber-400 to-emerald-600 text-white font-montserrat font-black text-[10px] flex items-center justify-center shadow-sm shrink-0 mr-2">{sIdx + 1}</span><span className="font-outfit font-medium">{shortenName(sub.name)}</span>
                                      </Link>
                                    ))}
                                    {dropItem.subItems.length > 8 && (
                                      <Link
                                        to={dropItem.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="block py-2 text-[11px] uppercase tracking-[0.1em] font-black text-safari-green hover:text-tawa-gold transition-colors flex items-center gap-2"
                                      >
                                        View all {dropItem.name} <ArrowRight className="w-3 h-3" />
                                      </Link>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}

                          {item.viewAllHref && (
                            <Link
                              to={item.viewAllHref}
                              onClick={() => setIsMobileOpen(false)}
                              className="mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-safari-green text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-tawa-gold transition-all shadow-lg shadow-safari-green/20"
                            >
                              {item.viewAllText}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}


            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-2xl flex flex-col items-center pt-[10vh] px-4 sm:px-6"
            onClick={(e) => e.target === e.currentTarget && setIsSearchOpen(false)}
          >
            <div className="w-full max-w-3xl relative">
              {/* Close Button */}
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute -top-14 right-0 text-white/50 hover:text-white transition-colors p-2"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Search Input Area */}
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40 group-focus-within:text-safari-gold transition-colors" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search destinations, news, journals..."
                  className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-6 pl-16 pr-8 text-xl md:text-2xl text-white placeholder:text-white/20 focus:outline-none focus:ring-4 focus:ring-safari-gold/20 focus:border-safari-gold transition-all shadow-2xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {isSearching && (
                  <div className="absolute right-6 top-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="h-6 w-6 border-2 border-safari-gold border-t-transparent rounded-full"
                    />
                  </div>
                )}
              </div>

              {/* Results area */}
              <div className="mt-6 bg-white/5 border border-white/10 rounded-[2rem] p-4 md:p-8 overflow-y-auto max-h-[65vh] custom-scrollbar shadow-2xl backdrop-blur-3xl">
                {!searchResults && !isSearching && searchQuery.length < 2 && (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search className="w-10 h-10 text-white/20" />
                    </div>
                    <p className="text-white/40 font-bold tracking-widest uppercase text-xs">Start typing to discover Tanzania</p>
                  </div>
                )}

                {searchResults && Object.values(searchResults).every((arr: any) => arr.length === 0) && !isSearching && (
                  <div className="text-center py-16">
                    <InfoComponent className="w-16 h-16 text-white/20 mx-auto mb-6" />
                    <p className="text-white/40 font-bold tracking-widest uppercase text-xs">No records found for "{searchQuery}"</p>
                  </div>
                )}

                {searchResults && (
                  <div className="space-y-10">
                    {/* Destinations Section */}
                    {searchResults.destinations.length > 0 && (
                      <section>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-safari-gold mb-4 flex items-center gap-3">
                          <span className="h-px flex-1 bg-safari-gold/20" />
                          Conservation Units
                          <span className="h-px flex-1 bg-safari-gold/20" />
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {searchResults.destinations.map((d: any) => (
                            <Link
                              key={d.id}
                              to={`/destinations/${d.slug || d.id}`}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] transition-all border border-white/5 hover:border-white/10 group"
                            >
                              <div className="w-14 h-14 rounded-xl overflow-hidden bg-black/20 shrink-0 border border-white/10">
                                <img src={resolveImage(d.image)} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-white font-bold group-hover:text-safari-gold transition-colors truncate">{d.name}</h4>
                                <p className="text-white/30 text-[9px] uppercase font-black tracking-wider mt-0.5">{d.category || 'Protected Area'}</p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-white/0 group-hover:text-safari-gold group-hover:translate-x-1 transition-all" />
                            </Link>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* News Section */}
                    {searchResults.news.length > 0 && (
                      <section>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-safari-gold mb-4 flex items-center gap-3">
                          <span className="h-px flex-1 bg-safari-gold/20" />
                          News & Insights
                          <span className="h-px flex-1 bg-safari-gold/20" />
                        </h3>
                        <div className="space-y-2">
                          {searchResults.news.map((n: any) => (
                            <Link
                              key={n.id}
                              to={`/news/${n.slug || n.id}`}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/[0.05] transition-all group border border-transparent hover:border-white/5"
                            >
                              <div className="w-10 h-10 rounded-full bg-safari-gold/10 flex items-center justify-center shrink-0 group-hover:bg-safari-gold group-hover:text-black transition-colors">
                                <ArrowRight className="w-4 h-4" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-white/90 font-semibold group-hover:text-white transition-colors">{n.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-safari-gold text-[9px] font-black uppercase">{n.category || 'News'}</span>
                                  <span className="w-1 h-1 rounded-full bg-white/20" />
                                  <span className="text-white/30 text-[9px]">{new Date(n.date || n.created_at).toLocaleDateString()}</span>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Publications Section */}
                    {searchResults.publications.length > 0 && (
                      <section>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-safari-gold mb-4 flex items-center gap-3">
                          <span className="h-px flex-1 bg-safari-gold/20" />
                          Official Documents
                          <span className="h-px flex-1 bg-safari-gold/20" />
                        </h3>
                        <div className="grid grid-cols-1 gap-2">
                          {searchResults.publications.map((p: any) => (
                            <a
                              key={p.id}
                              href={resolveImage(p.file_path)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] transition-all border border-white/5 group"
                            >
                              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all">
                                <ShieldCheck className="w-6 h-6" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-white font-bold truncate pr-4">{p.title}</h4>
                                <p className="text-white/40 text-[9px] uppercase tracking-wider mt-1">{p.type} • {p.file_size}</p>
                              </div>
                              <div className="p-2 rounded-lg bg-white/5 group-hover:bg-safari-gold group-hover:text-black transition-all">
                                <ExternalLink className="w-4 h-4" />
                              </div>
                            </a>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
