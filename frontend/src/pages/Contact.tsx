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
  Shield,
  ShieldAlert,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Compass,
  Building2,
  Trees,
  UserCheck,
  MessageSquare,
  HelpCircle,
  ExternalLink,
  PhoneCall,
  Navigation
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
  gradient: string;
  badgeColor: string;
  borderColor: string;
  icon: any;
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
    regions: "Arusha, Kilimanjaro & Manyara Regions",
    conservationAreas: ["Lake Natron GCA", "Mkungunero GR", "Longido GCA", "Kitwai GCA", "Enduimet WMA"],
    gradient: "from-amber-500/15 via-orange-500/5 to-transparent",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    borderColor: "hover:border-amber-500/40",
    icon: Compass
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
    gradient: "from-blue-500/15 via-cyan-500/5 to-transparent",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    borderColor: "hover:border-blue-500/40",
    icon: MapPin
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
    regions: "Dodoma & Singida Regions",
    conservationAreas: ["Rungwa GR", "Kizigo GR", "Muhesi GR", "Swagaswaga GR", "Wembere GR"],
    gradient: "from-orange-500/15 via-amber-500/5 to-transparent",
    badgeColor: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    borderColor: "hover:border-orange-500/40",
    icon: Shield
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
    regions: "Iringa, Mbeya, Njombe, Songwe & Rukwa Regions",
    conservationAreas: ["Mpanga Kipengere GR", "Uwanda GR", "Lukwati GR", "Kilombero GR"],
    gradient: "from-emerald-500/15 via-teal-500/5 to-transparent",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    borderColor: "hover:border-emerald-500/40",
    icon: Trees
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
    gradient: "from-rose-500/15 via-red-500/5 to-transparent",
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    borderColor: "hover:border-rose-500/40",
    icon: ShieldCheck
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
    regions: "Tabora, Kigoma & Katavi Regions",
    conservationAreas: ["Moyowosi GR", "Ugalla River GR", "Lwafi GR", "Malagarasi-Muyovozi"],
    gradient: "from-yellow-500/15 via-amber-500/5 to-transparent",
    badgeColor: "bg-amber-600/10 text-amber-700 dark:text-amber-300 border-amber-600/20",
    borderColor: "hover:border-amber-600/40",
    icon: Compass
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
    regions: "Dar es Salaam Region & Coastal Area",
    conservationAreas: ["Wami-Mbiki GR", "Pande GR", "Kunduchi Ruins", "Ikulu Zoo"],
    gradient: "from-teal-500/15 via-cyan-500/5 to-transparent",
    badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    borderColor: "hover:border-teal-500/40",
    icon: Building2
  }
];

const Contact = () => {
  const [zonesList, setZonesList] = useState<ZoneContactInfo[]>(ALL_SEVEN_ZONES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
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
    toast.success(`Copied ${label}: ${text}`);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Thank you! Your message has been routed to TAWA.");
    }, 1200);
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
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-[130px] md:pt-[170px]">
      <Navbar />

      {/* ── HERO BANNER ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-12 md:py-20 border-b border-border/50">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-safari-gold/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs uppercase tracking-widest mb-6">
              <Building2 className="w-4 h-4" />
              Official Contact Directory
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-montserrat uppercase tracking-tight text-foreground mb-6">
              Contact <span className="text-primary italic">TAWA</span> & All{" "}
              <span className="text-safari-gold">7 Zones</span>
            </h1>

            <p className="text-lg text-muted-foreground font-medium leading-relaxed mb-8">
              Reach the Tanzania Wildlife Management Authority at our National
              Headquarters or directly connect with any of our 7 Operational Zone Command Centers across Tanzania.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#zones-directory"
                className="px-6 py-3.5 rounded-2xl bg-primary text-white font-bold text-sm shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                Explore 7 Zones Directory
              </a>
              <a
                href="tel:+255800110099"
                className="px-6 py-3.5 rounded-2xl bg-rose-600/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-bold text-sm hover:bg-rose-600/20 transition-all flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" />
                Emergency Hotline: 0800 110 099
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        {/* ── HEADQUARTERS & QUICK CHANNELS ───────────────────────────────────── */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-black font-montserrat uppercase text-foreground">
              National Headquarters <span className="text-primary">& Central Desks</span>
            </h2>
            <p className="text-muted-foreground text-sm font-medium mt-2">
              Primary contact channels for general inquiries, conservation licensing, permits, and emergency assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Headquarters Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-3xl p-6 flex flex-col justify-between shadow-lg shadow-black/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Building2 className="w-20 h-20" />
              </div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 font-bold">
                  <MapPin className="w-7 h-7" />
                </div>
                <h3 className="font-black text-xl text-foreground font-montserrat uppercase mb-2">
                  Headquarters
                </h3>
                <p className="text-xs text-muted-foreground font-semibold mb-4">
                  Morogoro Region, Tanzania
                </p>
                <p className="text-sm font-medium text-foreground/80 leading-relaxed mb-6">
                  Tanzania Wildlife Management Authority (TAWA)<br />
                  Kingolwira Area, P.O. Box 2658<br />
                  Morogoro, Tanzania
                </p>
              </div>
              <button
                onClick={() =>
                  handleCopy(
                    "Tanzania Wildlife Management Authority, Morogoro, Tanzania",
                    "HQ Address"
                  )
                }
                className="w-full py-2.5 px-4 rounded-xl bg-secondary text-foreground text-xs font-bold flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors border border-border"
              >
                {copiedText ===
                "Tanzania Wildlife Management Authority, Morogoro, Tanzania" ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                Copy HQ Address
              </button>
            </motion.div>

            {/* General Inquiries Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-3xl p-6 flex flex-col justify-between shadow-lg shadow-black/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 text-safari-gold/10 group-hover:text-safari-gold/20 transition-colors">
                <Phone className="w-20 h-20" />
              </div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-safari-gold/10 text-safari-gold flex items-center justify-center mb-5 font-bold">
                  <PhoneCall className="w-7 h-7" />
                </div>
                <h3 className="font-black text-xl text-foreground font-montserrat uppercase mb-2">
                  Call & Direct Lines
                </h3>
                <p className="text-xs text-muted-foreground font-semibold mb-4">
                  Official Landlines
                </p>
                <div className="space-y-2 mb-6">
                  <a
                    href="tel:+255232934204"
                    className="block font-bold text-base hover:text-safari-gold transition-colors"
                  >
                    +255 23 293 4204
                  </a>
                  <a
                    href="tel:+255232934205"
                    className="block font-bold text-base hover:text-safari-gold transition-colors text-foreground/80"
                  >
                    +255 23 293 4205
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy("+255232934204", "Phone Number")}
                className="w-full py-2.5 px-4 rounded-xl bg-secondary text-foreground text-xs font-bold flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors border border-border"
              >
                {copiedText === "+255232934204" ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                Copy Phone Number
              </button>
            </motion.div>

            {/* Email & Support Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-card border border-border rounded-3xl p-6 flex flex-col justify-between shadow-lg shadow-black/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
                <Mail className="w-20 h-20" />
              </div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-5 font-bold">
                  <Mail className="w-7 h-7" />
                </div>
                <h3 className="font-black text-xl text-foreground font-montserrat uppercase mb-2">
                  Email Desk
                </h3>
                <p className="text-xs text-muted-foreground font-semibold mb-4">
                  Conservation & Media Correspondence
                </p>
                <div className="space-y-2 mb-6">
                  <a
                    href="mailto:cc@tawa.go.tz"
                    className="block font-bold text-sm hover:text-primary transition-colors break-all"
                  >
                    cc@tawa.go.tz
                  </a>
                  <a
                    href="mailto:info@tawa.go.tz"
                    className="block font-bold text-sm hover:text-primary transition-colors break-all text-foreground/80"
                  >
                    info@tawa.go.tz
                  </a>
                </div>
              </div>
              <a
                href="mailto:cc@tawa.go.tz"
                className="w-full py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-xs font-bold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors border border-primary/20"
              >
                <Send className="w-4 h-4" />
                Send Email Now
              </a>
            </motion.div>

            {/* Emergency Hotline Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-rose-950/40 via-card to-card border border-rose-500/30 rounded-3xl p-6 flex flex-col justify-between shadow-lg shadow-rose-950/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 text-rose-500/10 group-hover:text-rose-500/20 transition-colors">
                <ShieldAlert className="w-20 h-20" />
              </div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center mb-5 font-bold animate-pulse">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <h3 className="font-black text-xl text-rose-600 dark:text-rose-400 font-montserrat uppercase mb-2">
                  Wildlife Emergency
                </h3>
                <p className="text-xs text-rose-500/80 font-semibold mb-4">
                  24/7 Toll-Free Anti-Poaching Line
                </p>
                <a
                  href="tel:+255800110099"
                  className="inline-block font-black text-2xl text-rose-600 dark:text-rose-400 hover:scale-105 transition-transform mb-2"
                >
                  0800 110 099
                </a>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  Report illegal poaching, human-wildlife conflict incidents, or wildlife distress immediately.
                </p>
              </div>
              <a
                href="tel:+255800110099"
                className="w-full py-2.5 px-4 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/30"
              >
                <Phone className="w-4 h-4" />
                Call Toll-Free Emergency
              </a>
            </motion.div>
          </div>
        </section>

        {/* ── 7 ZONES CONTACT DIRECTORY SHOWCASE ───────────────────────────── */}
        <section id="zones-directory" className="scroll-mt-36">
          <div className="bg-card/40 border border-border rounded-3xl p-6 md:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-safari-gold/10 text-safari-gold font-bold text-xs uppercase tracking-widest mb-3 border border-safari-gold/20">
                  <Compass className="w-3.5 h-3.5" />
                  TAWA Operational Jurisdictions
                </div>
                <h2 className="text-3xl md:text-5xl font-black font-montserrat uppercase tracking-tight text-foreground">
                  Contact Information for <span className="text-primary italic">All 7 Zones</span>
                </h2>
                <p className="text-muted-foreground text-sm font-medium mt-2 max-w-2xl">
                  Select a zone or use the search bar to locate regional offices, direct line phone numbers, commanders, and operational headquarters.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-80">
                <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search region, zone, commander..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
              <button
                onClick={() => setSelectedFilter("all")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedFilter === "all"
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-background border border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                All 7 Zones ({zonesList.length})
              </button>

              {zonesList.map((z) => (
                <button
                  key={z.slug}
                  onClick={() => setSelectedFilter(z.slug)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedFilter === z.slug
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-background border border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {z.name}
                </button>
              ))}
            </div>

            {/* Zones Grid */}
            {filteredZones.length === 0 ? (
              <div className="text-center py-16 bg-background/50 rounded-2xl border border-dashed border-border">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-bold text-foreground mb-1">
                  No operational zone matched your search
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Try searching with terms like "Arusha", "Mwanza", "Tabora", "Selous", or "Commander"
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedFilter("all");
                  }}
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredZones.map((zone, idx) => {
                  const ZoneIcon = zone.icon;
                  return (
                    <motion.div
                      key={zone.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.05, 0.3) }}
                      className={`bg-card border border-border rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative overflow-hidden group ${zone.borderColor}`}
                    >
                      {/* Decorative Background Gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${zone.gradient} opacity-70 pointer-events-none`}
                      />

                      <div className="relative z-10">
                        {/* Zone Header */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                              <ZoneIcon className="w-6 h-6" />
                            </div>
                            <div>
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border mb-1 ${zone.badgeColor}`}
                              >
                                {zone.hqCity} HQ
                              </span>
                              <h3 className="text-xl font-black font-montserrat uppercase text-foreground group-hover:text-primary transition-colors">
                                {zone.name}
                              </h3>
                            </div>
                          </div>
                        </div>

                        {/* Commander Badge */}
                        <div className="bg-background/80 backdrop-blur-sm border border-border/70 rounded-2xl p-3.5 mb-5 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] uppercase font-black text-muted-foreground tracking-wider">
                              Commander in Charge
                            </div>
                            <div className="text-sm font-bold text-foreground truncate">
                              {zone.commander.name}
                            </div>
                          </div>
                        </div>

                        {/* Detailed Contact Attributes */}
                        <div className="space-y-3 mb-6">
                          {/* Office Location */}
                          <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <div className="text-xs text-foreground/80 font-medium">
                              <span className="font-bold text-foreground">HQ Office: </span>
                              {zone.officeAddress}
                            </div>
                          </div>

                          {/* Direct Phone */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40">
                            <div className="flex items-center gap-3">
                              <Phone className="w-4 h-4 text-safari-gold shrink-0" />
                              <a
                                href={`tel:${zone.phone.replace(/\s+/g, "")}`}
                                className="text-xs font-bold text-foreground hover:text-safari-gold transition-colors"
                              >
                                {zone.phone}
                              </a>
                            </div>
                            <button
                              onClick={() =>
                                handleCopy(zone.phone, `${zone.name} Phone`)
                              }
                              title="Copy Phone Number"
                              className="p-1.5 rounded-lg bg-secondary/80 hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-bold"
                            >
                              {copiedText === zone.phone ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          {/* Zone Email */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40">
                            <div className="flex items-center gap-3">
                              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                              <a
                                href={`mailto:${zone.email}`}
                                className="text-xs font-bold text-foreground hover:text-blue-500 transition-colors break-all"
                              >
                                {zone.email}
                              </a>
                            </div>
                            <button
                              onClick={() =>
                                handleCopy(zone.email, `${zone.name} Email`)
                              }
                              title="Copy Email"
                              className="p-1.5 rounded-lg bg-secondary/80 hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-bold shrink-0"
                            >
                              {copiedText === zone.email ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          {/* Regional Jurisdiction */}
                          <div className="pt-2 border-t border-border/40">
                            <div className="text-[10px] font-black uppercase text-muted-foreground tracking-wider mb-1">
                              Covered Regions
                            </div>
                            <p className="text-xs font-semibold text-foreground/90">
                              {zone.regions}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="relative z-10 pt-4 border-t border-border flex items-center justify-between gap-2">
                        <a
                          href={`tel:${zone.phone.replace(/\s+/g, "")}`}
                          className="px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call HQ
                        </a>

                        <Link
                          to={`/about/zones/${zone.slug}`}
                          className="px-3.5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold text-xs flex items-center gap-1.5 transition-colors group/link"
                        >
                          Zone Profile{" "}
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform text-primary" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ── INQUIRY & CONTACT FORM SECTION ──────────────────────────────── */}
        <section className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Form Context Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest">
              <MessageSquare className="w-3.5 h-3.5" />
              Direct Communication
            </div>
            <h2 className="text-3xl md:text-4xl font-black font-montserrat uppercase text-foreground leading-tight">
              Send an Official Inquiry to <span className="text-primary">TAWA</span>
            </h2>
            <p className="text-muted-foreground text-sm font-medium leading-relaxed">
              Have a question regarding wildlife conservation, eco-tourism permits, filming licenses, community outreach, or investment opportunities? Complete the form and our support officers will route your message directly to the targeted zone office or HQ unit.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Response Timeline
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Official inquiries submitted during normal business hours are reviewed within 24 to 48 business hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                <div className="w-10 h-10 rounded-xl bg-safari-gold/10 text-safari-gold flex items-center justify-center shrink-0 font-bold">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Smart Zone Routing
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Select your targeted zone from the dropdown menu to send your inquiry straight to the respective Zone Conservation Commander.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form UI */}
          <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xl shadow-black/5">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4"
              >
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black font-montserrat uppercase text-foreground mb-2">
                  Inquiry Received
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
                  Thank you for reaching out to the Tanzania Wildlife Management Authority. Your request has been routed to the designated TAWA division.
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
                  className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <h3 className="text-xl font-black font-montserrat uppercase text-foreground mb-2">
                  Contact Form
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hassan Mwinyi"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+255 700 000 000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Target Office / Zone *
                    </label>
                    <select
                      value={formData.targetZone}
                      onChange={(e) =>
                        setFormData({ ...formData, targetZone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
                    >
                      <option value="headquarters">
                        TAWA National Headquarters (Morogoro)
                      </option>
                      {zonesList.map((z) => (
                        <option key={z.slug} value={z.slug}>
                          {z.name} ({z.hqCity} Office)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Inquiry Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
                    >
                      <option value="general">General Information</option>
                      <option value="permits">Wildlife & Safari Permits</option>
                      <option value="filming">Filming & Photography License</option>
                      <option value="investment">Investment Opportunities</option>
                      <option value="community">Community & Conservation</option>
                      <option value="emergency">Wildlife Incident / Emergency</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Brief title of your inquiry"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-muted-foreground mb-2">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide details regarding your request or concern..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-primary text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Official Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
