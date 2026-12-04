import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { api } from "@/api";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  Search,
  ArrowRight,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Compass,
  Building2,
  ChevronRight,
  MessageSquare,
  LayoutGrid,
  List,
  PhoneCall,
  UserCheck,
  Sparkles
} from "lucide-react";

interface ZoneContactInfo {
  id: string;
  slug: string;
  name: string;
  hqCity: string;
  officeAddress: string;
  phone: string;
  emergencyPhone?: string;
  email: string;
  commander: {
    name: string;
    rank: string;
  };
  regions: string;
  conservationAreas: string[];
  theme: {
    badgeClass: string;
    glowClass: string;
    borderHoverClass: string;
    topBarClass: string;
    iconBgClass: string;
    iconColorClass: string;
    ringClass: string;
  };
}

export const ALL_SEVEN_ZONES: ZoneContactInfo[] = [
  {
    id: "northern",
    slug: "northern",
    name: "Northern Zone",
    hqCity: "Arusha",
    officeAddress: "TAWA Northern Zone Headquarters, Arusha",
    phone: "+255 27 254 4160",
    emergencyPhone: "+255 784 100 201",
    email: "northern@tawa.go.tz",
    commander: {
      name: "Comm. Josephat Msaki",
      rank: "Zone Conservation Commander"
    },
    regions: "Arusha, Kilimanjaro & Manyara",
    conservationAreas: ["Lake Natron GCA", "Mkungunero GR", "Longido GCA", "Kitwai GCA", "Enduimet WMA"],
    theme: {
      badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
      glowClass: "from-amber-500/20 via-amber-500/5 to-transparent",
      borderHoverClass: "hover:border-amber-500/60 hover:shadow-lg hover:shadow-amber-500/15",
      topBarClass: "from-transparent via-amber-400 to-transparent",
      iconBgClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
      iconColorClass: "text-amber-500",
      ringClass: "focus:ring-amber-500/30"
    }
  },
  {
    id: "lake",
    slug: "lake",
    name: "Lake Zone",
    hqCity: "Bunda / Mwanza",
    officeAddress: "TAWA Lake Zone Headquarters, Bunda, Mara Region",
    phone: "+255 28 250 0627",
    emergencyPhone: "+255 784 100 202",
    email: "lake@tawa.go.tz",
    commander: {
      name: "Comm. Happiness Kivele",
      rank: "Zone Conservation Commander"
    },
    regions: "Mwanza, Kagera, Geita, Mara, Shinyanga & Simiyu",
    conservationAreas: ["Biharamulo GR", "Burigi GR", "Ikorongo GR", "Grumeti GR", "Maswa GR"],
    theme: {
      badgeClass: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
      glowClass: "from-cyan-500/20 via-blue-500/5 to-transparent",
      borderHoverClass: "hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/15",
      topBarClass: "from-transparent via-cyan-400 to-transparent",
      iconBgClass: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
      iconColorClass: "text-cyan-500",
      ringClass: "focus:ring-cyan-500/30"
    }
  },
  {
    id: "central",
    slug: "central",
    name: "Central Zone",
    hqCity: "Manyoni / Dodoma",
    officeAddress: "TAWA Central Zone Headquarters, Manyoni, Singida Region",
    phone: "+255 26 232 1568",
    emergencyPhone: "+255 784 100 203",
    email: "central@tawa.go.tz",
    commander: {
      name: "Comm. Emmanuel Mwakalebela",
      rank: "Zone Conservation Commander"
    },
    regions: "Dodoma & Singida",
    conservationAreas: ["Rungwa GR", "Kizigo GR", "Muhesi GR", "Swagaswaga GR", "Wembere GR"],
    theme: {
      badgeClass: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
      glowClass: "from-orange-500/20 via-amber-500/5 to-transparent",
      borderHoverClass: "hover:border-orange-500/60 hover:shadow-lg hover:shadow-orange-500/15",
      topBarClass: "from-transparent via-orange-400 to-transparent",
      iconBgClass: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
      iconColorClass: "text-orange-500",
      ringClass: "focus:ring-orange-500/30"
    }
  },
  {
    id: "southern-highlands",
    slug: "southern-highlands",
    name: "Southern Highland Zone",
    hqCity: "Iringa",
    officeAddress: "TAWA Southern Highland Zone Headquarters, Iringa",
    phone: "+255 26 270 2748",
    emergencyPhone: "+255 784 100 204",
    email: "highlands@tawa.go.tz",
    commander: {
      name: "Comm. Jane Lyamuya",
      rank: "Zone Conservation Commander"
    },
    regions: "Iringa, Mbeya, Njombe, Songwe & Rukwa",
    conservationAreas: ["Mpanga Kipengere GR", "Uwanda GR", "Lukwati GR", "Kilombero GR"],
    theme: {
      badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
      glowClass: "from-emerald-500/20 via-teal-500/5 to-transparent",
      borderHoverClass: "hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/15",
      topBarClass: "from-transparent via-emerald-400 to-transparent",
      iconBgClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
      iconColorClass: "text-emerald-500",
      ringClass: "focus:ring-emerald-500/30"
    }
  },
  {
    id: "southern-eastern",
    slug: "southern-eastern",
    name: "Southern Eastern Zone",
    hqCity: "Masasi / Morogoro",
    officeAddress: "TAWA Southern Eastern Zone Headquarters, Masasi, Mtwara Region",
    phone: "+255 23 233 3658",
    emergencyPhone: "+255 784 100 205",
    email: "southeast@tawa.go.tz",
    commander: {
      name: "Comm. Fortunatus Mnyali",
      rank: "Zone Conservation Commander"
    },
    regions: "Pwani, Morogoro, Tanga, Lindi, Mtwara & Ruvuma",
    conservationAreas: ["Selous GR", "Liparamba GR", "Msima GR", "Lukwika-Lumesule GR"],
    theme: {
      badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
      glowClass: "from-rose-500/20 via-red-500/5 to-transparent",
      borderHoverClass: "hover:border-rose-500/60 hover:shadow-lg hover:shadow-rose-500/15",
      topBarClass: "from-transparent via-rose-400 to-transparent",
      iconBgClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
      iconColorClass: "text-rose-500",
      ringClass: "focus:ring-rose-500/30"
    }
  },
  {
    id: "western",
    slug: "western",
    name: "Western Zone",
    hqCity: "Tabora",
    officeAddress: "TAWA Western Zone Headquarters, Tabora",
    phone: "+255 26 260 4118",
    emergencyPhone: "+255 784 100 206",
    email: "western@tawa.go.tz",
    commander: {
      name: "Comm. Ramadhani Bakari",
      rank: "Zone Conservation Commander"
    },
    regions: "Tabora, Kigoma & Katavi",
    conservationAreas: ["Moyowosi GR", "Ugalla River GR", "Lwafi GR", "Malagarasi-Muyovozi"],
    theme: {
      badgeClass: "bg-amber-600/15 text-amber-700 dark:text-amber-300 border-amber-600/30",
      glowClass: "from-yellow-500/20 via-amber-500/5 to-transparent",
      borderHoverClass: "hover:border-amber-600/60 hover:shadow-lg hover:shadow-yellow-500/15",
      topBarClass: "from-transparent via-amber-400 to-transparent",
      iconBgClass: "bg-amber-600/15 text-amber-700 dark:text-amber-300",
      iconColorClass: "text-amber-600",
      ringClass: "focus:ring-amber-500/30"
    }
  },
  {
    id: "special",
    slug: "special",
    name: "Dar es Salaam Special Zone",
    hqCity: "Dar es Salaam",
    officeAddress: "TAWA Dar Special Zone Headquarters, Dar es Salaam",
    phone: "+255 22 286 6418",
    emergencyPhone: "+255 784 100 207",
    email: "dar.special@tawa.go.tz",
    commander: {
      name: "Comm. Dar Special",
      rank: "Zone Conservation Commander"
    },
    regions: "Dar es Salaam Region & Coastline",
    conservationAreas: ["Wami-Mbiki GR", "Pande GR", "Kunduchi Ruins", "Ikulu Zoo"],
    theme: {
      badgeClass: "bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30",
      glowClass: "from-teal-500/20 via-cyan-500/5 to-transparent",
      borderHoverClass: "hover:border-teal-500/60 hover:shadow-lg hover:shadow-teal-500/15",
      topBarClass: "from-transparent via-teal-400 to-transparent",
      iconBgClass: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
      iconColorClass: "text-teal-500",
      ringClass: "focus:ring-teal-500/30"
    }
  }
];

const TOLL_FREE_NUMBER = "0800 750 440";
const TOLL_FREE_RAW = "0800750440";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

const Contact = () => {
  const [zonesList, setZonesList] = useState<ZoneContactInfo[]>(ALL_SEVEN_ZONES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    targetZone: "headquarters",
    category: "general",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load dynamically merged zones if backend API responds
  useEffect(() => {
    api.getZones()
      .then((res) => {
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          const merged = ALL_SEVEN_ZONES.map((staticZone) => {
            const apiZone = res.data.find(
              (z: any) => z.slug === staticZone.slug || z.slug === staticZone.id
            );
            if (apiZone) {
              return {
                ...staticZone,
                name: apiZone.name || staticZone.name,
                officeAddress: apiZone.commander_office || staticZone.officeAddress,
                phone: apiZone.commander_contact || staticZone.phone,
                commander: {
                  name: apiZone.commander_name || staticZone.commander.name,
                  rank: apiZone.commander_rank || staticZone.commander.rank
                }
              };
            }
            return staticZone;
          });
          setZonesList(merged);
        }
      })
      .catch(() => {
        // Fallback silently to static dataset
      });
  }, []);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    toast.success(`Copied ${label}`);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Thank you! Your inquiry has been submitted successfully.");
    }, 1000);
  };

  const filteredZones = zonesList.filter((zone) => {
    const matchesFilter =
      selectedFilter === "all" || zone.slug === selectedFilter;
    const matchesSearch =
      searchQuery === "" ||
      zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.hqCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.regions.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.commander.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.conservationAreas.some((ca) =>
        ca.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-[115px] md:pt-[150px] relative overflow-x-hidden">
      <Navbar />

      {/* ── AMBIENT LUMINOUS GLOWS & AURORAS ───────────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-75 dark:opacity-55">
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
            opacity: [0.35, 0.55, 0.35]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-primary/25 via-emerald-500/15 to-transparent blur-[110px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -35, 0],
            y: [0, 35, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/3 -left-32 w-[580px] h-[580px] rounded-full bg-gradient-to-tr from-safari-gold/20 via-amber-500/15 to-transparent blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-gradient-to-tl from-cyan-500/15 via-primary/10 to-transparent blur-[120px]"
        />
      </div>

      {/* ── BREADCRUMB & HERO HEADER ─────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-border/70 bg-gradient-to-b from-card/80 via-background/60 to-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 md:py-14">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex items-center gap-2 text-xs text-muted-foreground mb-4"
          >
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1 font-medium">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-foreground font-semibold">Contact Directory</span>
          </motion.nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              {/* Shimmering Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-primary/15 via-safari-gold/15 to-primary/15 border border-primary/30 text-primary text-xs font-bold tracking-wide mb-3 shadow-[0_0_20px_rgba(46,74,48,0.15)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-safari-gold" />
                  Official Contact Directory
                </span>
              </div>

              {/* Radiant Title with Shimmer */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold tracking-tight text-foreground font-montserrat leading-tight">
                Contact{" "}
                <span className="bg-gradient-to-r from-primary via-safari-gold to-emerald-600 bg-clip-text text-transparent drop-shadow-sm">
                  TAWA
                </span>{" "}
                Headquarters & 7 Zones
              </h1>

              <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed font-normal">
                Directly connect with the Tanzania Wildlife Management Authority national headquarters in Morogoro, access operational commanders across the 7 conservation zones, or report urgent wildlife incidents.
              </p>
            </motion.div>

            {/* 24/7 Toll-Free Emergency Hotline Card (Radiant Crimson Shine) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="shrink-0 relative overflow-hidden rounded-2xl border-2 border-rose-500/40 bg-gradient-to-br from-rose-950/40 via-card/90 to-card p-4 sm:p-5 shadow-[0_0_35px_rgba(225,29,72,0.18)] backdrop-blur-md group"
            >
              {/* Top radiant shine bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 to-transparent" />

              <div className="flex items-center gap-4 relative z-10">
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-11 w-11 rounded-full bg-rose-500/40 opacity-75"></span>
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 border border-rose-400/40">
                    <ShieldAlert className="w-6 h-6 animate-pulse" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400">
                      24/7 Anti-Poaching Hotline
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                      Toll-Free
                    </span>
                  </div>

                  <a
                    href={`tel:${TOLL_FREE_RAW}`}
                    className="block text-xl sm:text-2xl font-black tracking-tight text-foreground hover:text-rose-600 transition-colors mt-0.5"
                  >
                    {TOLL_FREE_NUMBER}
                  </a>

                  <p className="text-[11px] text-muted-foreground font-medium">
                    Free nationwide call for wildlife emergencies & poaching reports
                  </p>
                </div>

                <div className="ml-2 pl-3 border-l border-border/80 hidden sm:flex flex-col gap-1.5">
                  <a
                    href={`tel:${TOLL_FREE_RAW}`}
                    className="relative overflow-hidden group/btn px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-500 hover:to-rose-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-rose-600/30 hover:scale-[1.02]"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> Call Now
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
                  </a>
                  <button
                    onClick={() => handleCopy(TOLL_FREE_RAW, "Toll-Free Hotline")}
                    className="px-3.5 py-1.5 rounded-xl bg-secondary/80 hover:bg-secondary text-foreground text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-border/80"
                  >
                    {copiedText === TOLL_FREE_RAW ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    Copy
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* ── 1. NATIONAL HEADQUARTERS TOUCHPOINTS (SHINING CARDS) ────────────── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider mb-1">
                <Building2 className="w-3.5 h-3.5" />
                Central Administration
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-montserrat">
                National Headquarters
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Kingolwira, Morogoro — Central Directorate, conservation permits, and executive desks.
              </p>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              HQ Operations Open
            </span>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {/* Card 1: Physical Address (Emerald Glow) */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-emerald-500/60 rounded-2xl p-5 shadow-sm hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Top radiant shine bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              {/* Radial ambient glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-foreground mb-1">
                  Physical Address
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Kingolwira Area, P.O. Box 2658<br />
                  Morogoro, Tanzania
                </p>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground">HQ Campus</span>
                <button
                  onClick={() =>
                    handleCopy("Kingolwira Area, P.O. Box 2658, Morogoro, Tanzania", "HQ Address")
                  }
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <AnimatePresence mode="wait">
                    {copiedText === "Kingolwira Area, P.O. Box 2658, Morogoro, Tanzania" ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400"
                      >
                        <Check className="w-3.5 h-3.5" /> Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </motion.div>

            {/* Card 2: Direct Phones (Safari Gold Glow) */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-amber-500/60 rounded-2xl p-5 shadow-sm hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)] transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Top radiant shine bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              {/* Radial ambient glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-amber-500/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-foreground mb-1">
                  Telephone Lines
                </h3>
                <div className="space-y-1">
                  <a
                    href="tel:+255232934204"
                    className="block text-xs font-bold text-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    +255 23 293 4204
                  </a>
                  <a
                    href="tel:+255232934205"
                    className="block text-xs font-bold text-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    +255 23 293 4205
                  </a>
                </div>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground">Office Lines</span>
                <button
                  onClick={() => handleCopy("+255 23 293 4204", "Phone number")}
                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <AnimatePresence mode="wait">
                    {copiedText === "+255 23 293 4204" ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400"
                      >
                        <Check className="w-3.5 h-3.5" /> Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </motion.div>

            {/* Card 3: Official Emails (Azure Blue Glow) */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-blue-500/60 rounded-2xl p-5 shadow-sm hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Top radiant shine bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              {/* Radial ambient glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blue-500/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 text-blue-600 dark:text-blue-400 border border-blue-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-foreground mb-1">
                  Email Desks
                </h3>
                <div className="space-y-1">
                  <a
                    href="mailto:info@tawa.go.tz"
                    className="block text-xs font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
                  >
                    info@tawa.go.tz
                  </a>
                  <a
                    href="mailto:cc@tawa.go.tz"
                    className="block text-xs font-bold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
                  >
                    cc@tawa.go.tz
                  </a>
                </div>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground">Direct Desk</span>
                <a
                  href="mailto:info@tawa.go.tz"
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  Compose <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Card 4: Operating Hours (Vibrant Teal Glow) */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-teal-500/60 rounded-2xl p-5 shadow-sm hover:shadow-[0_10px_30px_rgba(20,184,166,0.15)] transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Top radiant shine bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              {/* Radial ambient glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-teal-500/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500/20 to-teal-500/5 text-teal-600 dark:text-teal-400 border border-teal-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-foreground mb-1">
                  Working Hours
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Monday – Friday<br />
                  08:00 AM – 03:30 PM (EAT)
                </p>
              </div>

              <div className="relative z-10 pt-4 mt-4 border-t border-border/70 flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground">Weekdays</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active Desk
                </span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ── 2. 7 OPERATIONAL ZONES DIRECTORY (RICH REGIONAL THEMES) ──────────── */}
        <section id="zones-directory" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-safari-gold uppercase tracking-wider mb-1">
                <Compass className="w-3.5 h-3.5" />
                Jurisdiction Directory
              </div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-montserrat">
                  7 Zonal Command Centers
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/15 text-primary border border-primary/25">
                  Nationwide
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Regional conservation command centers and territorial headquarters.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Search Bar */}
              <div className="relative flex-1 md:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter zone, city, commander..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-card/90 border border-border/80 rounded-xl text-xs sm:text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* View Toggle */}
              <div className="flex items-center p-1 bg-card border border-border/80 rounded-xl shrink-0">
                <button
                  onClick={() => setViewMode("grid")}
                  title="Grid View"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  title="Directory List"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "table"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Animated Filter Tabs with Shimmering Glow */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            <button
              onClick={() => setSelectedFilter("all")}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                selectedFilter === "all" ? "text-white" : "text-muted-foreground hover:text-foreground bg-card/60 border border-border/60"
              }`}
            >
              {selectedFilter === "all" && (
                <motion.div
                  layoutId="activeFilterPill"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-[#496e2c] rounded-xl shadow-md shadow-primary/20"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">All 7 Zones ({zonesList.length})</span>
            </button>

            {zonesList.map((z) => {
              const isActive = selectedFilter === z.slug;
              return (
                <button
                  key={z.slug}
                  onClick={() => setSelectedFilter(z.slug)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                    isActive ? "text-white" : "text-muted-foreground hover:text-foreground bg-card/60 border border-border/60"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterPill"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-[#496e2c] rounded-xl shadow-md shadow-primary/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{z.name.replace(" Zone", "")}</span>
                </button>
              );
            })}
          </div>

          {/* Zones Display */}
          {filteredZones.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-card/40 rounded-2xl border border-dashed border-border"
            >
              <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-sm font-bold text-foreground">No zone matched your query</p>
              <p className="text-xs text-muted-foreground mt-0.5">Try searching by headquarters city or commander name</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedFilter("all");
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold shadow-sm"
              >
                Reset Search
              </button>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredZones.map((zone) => {
                const theme = zone.theme || {
                  badgeClass: "bg-primary/15 text-primary border-primary/30",
                  glowClass: "from-primary/20 via-primary/5 to-transparent",
                  borderHoverClass: "hover:border-primary/60",
                  topBarClass: "from-transparent via-primary to-transparent",
                  iconBgClass: "bg-primary/15 text-primary",
                  iconColorClass: "text-primary"
                };

                return (
                  <motion.div
                    key={zone.id}
                    variants={itemVariants}
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    className={`group relative bg-card/85 backdrop-blur-md border border-border/80 ${theme.borderHoverClass} rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between overflow-hidden`}
                  >
                    {/* Top Radiant Colored Shine Bar */}
                    <div
                      className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${theme.topBarClass} opacity-80 group-hover:opacity-100 transition-opacity`}
                    />

                    {/* Regional Ambient Color Glow */}
                    <div
                      className={`absolute -top-14 -right-14 w-36 h-36 rounded-full bg-gradient-to-br ${theme.glowClass} blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500`}
                    />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-2 mb-3.5">
                        <div>
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border mb-1.5 ${theme.badgeClass}`}
                          >
                            {zone.hqCity} HQ
                          </span>
                          <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors font-montserrat">
                            {zone.name}
                          </h3>
                        </div>
                        <div
                          className={`w-9 h-9 rounded-xl ${theme.iconBgClass} flex items-center justify-center shrink-0 border border-white/10 shadow-sm`}
                        >
                          <Compass className={`w-4 h-4 ${theme.iconColorClass}`} />
                        </div>
                      </div>

                      {/* Commander Info */}
                      <div className="bg-background/80 border border-border/70 rounded-xl px-3 py-2.5 mb-3.5 flex items-center gap-2.5 shadow-inner">
                        <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                            Commander in Charge
                          </div>
                          <div className="text-xs font-bold text-foreground truncate">
                            {zone.commander.name}
                          </div>
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="space-y-2 text-xs">
                        {/* Phone */}
                        <div className="flex items-center justify-between text-muted-foreground">
                          <span className="flex items-center gap-2">
                            <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                            <a
                              href={`tel:${zone.phone.replace(/\s+/g, "")}`}
                              className="font-bold text-foreground hover:text-primary transition-colors"
                            >
                              {zone.phone}
                            </a>
                          </span>
                          <button
                            onClick={() => handleCopy(zone.phone, `${zone.name} Phone`)}
                            title="Copy phone"
                            className="hover:text-foreground p-1 text-muted-foreground"
                          >
                            {copiedText === zone.phone ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
                            )}
                          </button>
                        </div>

                        {/* Email */}
                        <div className="flex items-center justify-between text-muted-foreground">
                          <span className="flex items-center gap-2 truncate">
                            <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            <a
                              href={`mailto:${zone.email}`}
                              className="font-bold text-foreground hover:text-blue-500 transition-colors truncate"
                            >
                              {zone.email}
                            </a>
                          </span>
                          <button
                            onClick={() => handleCopy(zone.email, `${zone.name} Email`)}
                            title="Copy email"
                            className="hover:text-foreground p-1 text-muted-foreground shrink-0"
                          >
                            {copiedText === zone.email ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
                            )}
                          </button>
                        </div>

                        {/* Jurisdictions */}
                        <div className="pt-2 border-t border-border/60 text-[11px] text-muted-foreground">
                          <span className="font-bold text-foreground">Jurisdiction: </span>
                          {zone.regions}
                        </div>
                      </div>
                    </div>

                    {/* Card Bottom Links */}
                    <div className="relative z-10 pt-3.5 mt-4 border-t border-border/70 flex items-center justify-between">
                      <a
                        href={`tel:${zone.phone.replace(/\s+/g, "")}`}
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3" /> Call HQ
                      </a>
                      <Link
                        to={`/about/zones/${zone.slug}`}
                        className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors group/link"
                      >
                        Zone Profile{" "}
                        <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform text-primary" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* Directory Table View (Clean & Styled) */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card/85 backdrop-blur-md border border-border/80 rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-secondary/40 text-muted-foreground uppercase text-[10px] tracking-wider border-b border-border">
                    <tr>
                      <th className="py-3.5 px-4 font-bold">Zone & HQ</th>
                      <th className="py-3.5 px-4 font-bold">Commander</th>
                      <th className="py-3.5 px-4 font-bold">Direct Phone</th>
                      <th className="py-3.5 px-4 font-bold">Official Email</th>
                      <th className="py-3.5 px-4 font-bold">Regions</th>
                      <th className="py-3.5 px-4 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 font-medium">
                    {filteredZones.map((zone) => (
                      <tr key={zone.id} className="hover:bg-primary/5 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-foreground">
                          {zone.name}
                          <div className="text-[11px] font-semibold text-primary">{zone.hqCity} HQ</div>
                        </td>
                        <td className="py-3.5 px-4 text-foreground font-semibold">
                          {zone.commander.name}
                        </td>
                        <td className="py-3.5 px-4">
                          <a href={`tel:${zone.phone.replace(/\s+/g, "")}`} className="text-primary hover:underline font-bold">
                            {zone.phone}
                          </a>
                        </td>
                        <td className="py-3.5 px-4">
                          <a href={`mailto:${zone.email}`} className="text-blue-500 hover:underline font-semibold">
                            {zone.email}
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-muted-foreground">
                          {zone.regions}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Link
                            to={`/about/zones/${zone.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                          >
                            Profile <ChevronRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </section>

        {/* ── 3. INQUIRY FORM & LOCATION INFORMATION (SHINING FORM) ───────────── */}
        <section className="grid lg:grid-cols-12 gap-8 items-start border-t border-border/70 pt-12">
          {/* Left Guidance Cards */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider mb-2 border border-primary/25">
                <MessageSquare className="w-3.5 h-3.5" />
                Direct Communication
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-montserrat">
                Send an Official Message
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                Submit an inquiry regarding wildlife conservation, eco-tourism permits, hunting concessions, or community support. Your inquiry is automatically routed to the relevant zone commander or HQ desk.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <motion.div
                whileHover={{ x: 4 }}
                className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-primary/50 rounded-xl p-4 flex items-start gap-3 shadow-sm transition-all overflow-hidden"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Response Turnaround
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Official requests received during business hours are reviewed and processed within 24 to 48 business hours.
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 4 }}
                className="group relative bg-card/85 backdrop-blur-md border border-border/80 hover:border-safari-gold/50 rounded-xl p-4 flex items-start gap-3 shadow-sm transition-all overflow-hidden"
              >
                <div className="w-9 h-9 rounded-lg bg-safari-gold/15 text-safari-gold flex items-center justify-center shrink-0 border border-safari-gold/20">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Direct Zone Dispatch
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Select your target zone in the form to deliver your request straight to the designated Zone Conservation Commander.
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 4 }}
                className="group relative bg-card/85 backdrop-blur-md border-2 border-rose-500/35 hover:border-rose-500/60 rounded-xl p-4 flex items-start gap-3 shadow-sm transition-all overflow-hidden"
              >
                <div className="w-9 h-9 rounded-lg bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    Active Incidents & Poaching
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    For ongoing wildlife emergencies, human-wildlife conflicts, or poaching sightings, dial the 24/7 hotline directly:{" "}
                    <a href={`tel:${TOLL_FREE_RAW}`} className="font-extrabold text-rose-600 dark:text-rose-400 underline">
                      {TOLL_FREE_NUMBER}
                    </a>.
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Contact Form (Glossy Card with Specular Flare) */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 relative bg-card/90 backdrop-blur-xl border border-border/80 rounded-2xl p-6 sm:p-8 shadow-md overflow-hidden"
          >
            {/* Top radiant shine bar */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-primary via-safari-gold to-primary" />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="text-center py-12 px-4"
              >
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1 font-montserrat">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-6 leading-relaxed">
                  Thank you for reaching out to the Tanzania Wildlife Management Authority. Your inquiry has been routed to the designated TAWA division.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      targetZone: "headquarters",
                      category: "general",
                      subject: "",
                      message: ""
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-[#496e2c] text-white text-xs font-bold hover:brightness-110 transition-all shadow-md shadow-primary/20"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Baraka Juma"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+255 700 000 000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Target Office / Zone <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.targetZone}
                      onChange={(e) =>
                        setFormData({ ...formData, targetZone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary font-semibold shadow-sm transition-all"
                    >
                      <option value="headquarters">
                        TAWA Headquarters (Morogoro)
                      </option>
                      {zonesList.map((z) => (
                        <option key={z.slug} value={z.slug}>
                          {z.name} ({z.hqCity})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Inquiry Category <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary font-semibold shadow-sm transition-all"
                    >
                      <option value="general">General Inquiries</option>
                      <option value="permits">Wildlife & Safari Permits</option>
                      <option value="filming">Filming & Photography License</option>
                      <option value="investment">Tourism Investment Opportunities</option>
                      <option value="community">Community & Conservation Outreach</option>
                      <option value="emergency">Wildlife Incident / Conflict</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-foreground mb-1.5">
                      Subject <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Brief topic of inquiry"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-foreground mb-1.5">
                    Message Details <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details regarding your request or concern..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-background/80 border border-border/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-sm transition-all"
                  />
                </div>

                {/* Shimmering Specular Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={submitting}
                  className="relative overflow-hidden group w-full py-3.5 rounded-xl bg-gradient-to-r from-primary via-[#4d732e] to-safari-gold text-white font-bold text-xs sm:text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
                >
                  {/* Specular animated shine glare */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

                  {submitting ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">Submit Official Inquiry</span>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;



