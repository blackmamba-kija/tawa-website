import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  Lock,
  Mail,
  Phone,
  MapPin,
  Building2,
  Printer,
  Search,
  ChevronRight,
  UserCheck,
  CreditCard,
  ArrowRight,
  Scale,
  Globe,
  Server,
  CheckCircle2,
  Share2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const PrivacyPolicy: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState<string>("sec-1");

  const sections = useMemo(
    () => [
      { id: "sec-1", number: 1, title: "Introduction" },
      { id: "sec-2", number: 2, title: "Who We Are" },
      { id: "sec-3", number: 3, title: "Scope of This Privacy Policy" },
      { id: "sec-4", number: 4, title: "Personal Data We May Collect" },
      { id: "sec-5", number: 5, title: "Why We Collect Your Personal Data" },
      { id: "sec-6", number: 6, title: "Legal Basis for Processing Personal Data" },
      { id: "sec-7", number: 7, title: "Information Required to Provide Our Services" },
      { id: "sec-8", number: 8, title: "Billing, Payment and Permit Processing" },
      { id: "sec-9", number: 9, title: "Data Minimisation" },
      { id: "sec-10", number: 10, title: "How We Collect Personal Data" },
      { id: "sec-11", number: 11, title: "Sharing of Personal Data" },
      { id: "sec-12", number: 12, title: "Government Systems and Integrations" },
      { id: "sec-13", number: 13, title: "Data Retention" },
      { id: "sec-14", number: 14, title: "Security of Personal Data" },
      { id: "sec-15", number: 15, title: "Data Accuracy" },
      { id: "sec-16", number: 16, title: "Your Rights as a Data Subject" },
      { id: "sec-17", number: 17, title: "How to Exercise Your Rights" },
      { id: "sec-18", number: 18, title: "Children and Minors" },
      { id: "sec-19", number: 19, title: "Cookies and Similar Technologies" },
      { id: "sec-20", number: 20, title: "Location Information" },
      { id: "sec-21", number: 21, title: "Marketing and Communications" },
      { id: "sec-22", number: 22, title: "Cross-Border Data Transfers" },
      { id: "sec-23", number: 23, title: "Third-Party Services and Links" },
      { id: "sec-24", number: 24, title: "Data Breaches and Security Incidents" },
      { id: "sec-25", number: 25, title: "Automated Processing" },
      { id: "sec-26", number: 26, title: "Statistical and Reporting Use" },
      { id: "sec-27", number: 27, title: "Confidentiality" },
      { id: "sec-28", number: 28, title: "Complaints" },
      { id: "sec-29", number: 29, title: "Changes to This Privacy Policy" },
      { id: "sec-30", number: 30, title: "Governing Law" },
      { id: "sec-31", number: 31, title: "Contact Information" },
      { id: "sec-32", number: 32, title: "User Acknowledgement" },
    ],
    []
  );

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const query = searchQuery.toLowerCase();
    return sections.filter((s) => s.title.toLowerCase().includes(query) || s.number.toString().includes(query));
  }, [sections, searchQuery]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-safari-gold selection:text-black">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-gradient-to-b from-black via-card/70 to-background overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-safari-gold/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-6">
            <Link to="/" className="hover:text-safari-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Legal & Governance</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-safari-gold">Privacy Policy</span>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              {/* Institutional Badge */}
              <div className="flex items-center gap-3 mb-5">
                <img
                  src="/coat_of_arms_transparent.png"
                  alt="Coat of Arms of Tanzania"
                  className="w-12 h-12 object-contain drop-shadow-md"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
                <div>
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-safari-gold block">
                    Government of the United Republic of Tanzania
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-foreground/80 tracking-wide block">
                    Tanzania Wildlife Management Authority (TAWA)
                  </span>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight mb-4">
                Privacy <span className="text-safari-gold italic">Policy</span>
              </h1>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed font-medium max-w-2xl">
                Comprehensive data protection disclosure explaining how TAWA collects, processes, protects, and handles
                personal information under the{" "}
                <strong className="text-foreground font-semibold">Personal Data Protection Act, 2022 (Cap. 44)</strong>.
              </p>

              {/* Meta Tag Badges */}
              <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-safari-gold/15 text-safari-gold border border-safari-gold/30 font-bold uppercase tracking-wider text-[10px]">
                  <ShieldCheck className="w-3.5 h-3.5" /> PDPA 2022 (Cap. 44) Compliant
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 text-muted-foreground border border-white/10 font-medium text-[11px]">
                  <Building2 className="w-3.5 h-3.5 text-safari-gold" /> Data Controller: TAWA
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 text-muted-foreground border border-white/10 font-medium text-[11px]">
                  <Mail className="w-3.5 h-3.5 text-safari-gold" /> DPO: dpo@tawa.go.tz
                </span>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="w-full lg:w-auto flex flex-row lg:flex-col gap-3 shrink-0 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-foreground text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:border-safari-gold/40"
              >
                <Printer className="w-4 h-4 text-safari-gold" />
                <span>Print Policy</span>
              </button>
              <a
                href="mailto:dpo@tawa.go.tz?subject=Privacy%20Policy%20Inquiry"
                className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-safari-gold hover:bg-safari-gold/90 text-black text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-safari-gold/20"
              >
                <Mail className="w-4 h-4" />
                <span>Contact DPO</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="section-padding py-12 md:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Sidebar: Sticky Table of Contents */}
            <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 self-start space-y-4 print:hidden">
              <div className="bg-card rounded-3xl border border-white/10 p-5 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-foreground font-black uppercase tracking-wider text-xs font-montserrat">
                    <FileText className="w-4 h-4 text-safari-gold" />
                    <span>Table of Contents</span>
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground px-2 py-0.5 rounded-full bg-white/5">
                    32 Sections
                  </span>
                </div>

                {/* Search Box */}
                <div className="relative mb-3">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sections..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-safari-gold transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground hover:text-foreground"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Section Links */}
                <div className="max-h-[60vh] overflow-y-auto space-y-1 pr-1 custom-scrollbar text-xs">
                  {filteredSections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between group ${
                        activeSection === sec.id
                          ? "bg-safari-gold text-black font-black shadow-md"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5 font-medium"
                      }`}
                    >
                      <span className="truncate pr-2">
                        <span className="opacity-60 mr-1.5 font-mono">{sec.number}.</span>
                        {sec.title}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          activeSection === sec.id
                            ? "text-black"
                            : "text-white/20 group-hover:text-safari-gold group-hover:translate-x-0.5"
                        }`}
                      />
                    </button>
                  ))}
                  {filteredSections.length === 0 && (
                    <p className="text-[11px] text-muted-foreground text-center py-4">No sections match your search.</p>
                  )}
                </div>
              </div>

              {/* DPO Direct Contact Box */}
              <div className="bg-gradient-to-br from-safari-gold/10 via-card to-card rounded-3xl border border-safari-gold/20 p-5 shadow-lg hidden lg:block">
                <div className="flex items-center gap-2 text-safari-gold mb-2 font-black text-xs uppercase tracking-wider font-montserrat">
                  <ShieldCheck className="w-4 h-4" />
                  <span>DPO Assistance</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                  Have inquiries regarding your personal data rights or wish to exercise statutory recourse?
                </p>
                <div className="space-y-1.5 text-xs font-semibold">
                  <a
                    href="mailto:dpo@tawa.go.tz"
                    className="flex items-center gap-2 text-foreground hover:text-safari-gold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-safari-gold" /> dpo@tawa.go.tz
                  </a>
                  <a
                    href="tel:+255232934204"
                    className="flex items-center gap-2 text-foreground hover:text-safari-gold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-safari-gold" /> +255 23-2934204
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column: Full Official Policy Content */}
            <main className="lg:col-span-8 xl:col-span-9 space-y-12">
              {/* Section 1 */}
              <article
                id="sec-1"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    01
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    1. Introduction
                  </h2>
                </div>
                <div className="space-y-3.5 text-muted-foreground text-sm sm:text-base leading-relaxed font-normal">
                  <p>
                    <strong className="text-foreground font-semibold">
                      TANZANIA WILDLIFE MANAGEMENT AUTHORITY
                    </strong>{" "}
                    (“the Institution”, “we”, “our” or “us”) is a Government institution responsible for the conservation
                    and sustainable management of wildlife resources and the provision and promotion of tourism and
                    related services within areas under its mandate.
                  </p>
                  <p>
                    This Privacy Policy explains how the Institution collects, uses, processes, stores, protects and
                    discloses personal information when you use our mobile application (“the App”), website, online
                    services or other digital platforms through which our services are accessed.
                  </p>
                  <p>
                    The Institution is committed to protecting the privacy and personal data of visitors, tourists,
                    customers, service users and other individuals who interact with its digital services.
                  </p>
                  <p>
                    This Privacy Policy is intended to provide transparency regarding the handling of personal data and to
                    inform users of their rights in accordance with applicable laws of the United Republic of Tanzania,
                    including the{" "}
                    <span className="text-foreground font-semibold underline decoration-safari-gold decoration-2 underline-offset-4">
                      Personal Data Protection Act, 2022 (Cap. 44)
                    </span>{" "}
                    and applicable regulations and directives.
                  </p>
                  <p>
                    The Institution applies the principles of lawful, fair and transparent processing, purpose
                    limitation, data minimisation, accuracy, storage limitation, integrity, confidentiality and
                    accountability in the processing of personal data.
                  </p>
                </div>
              </article>

              {/* Section 2 */}
              <article
                id="sec-2"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    02
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    2. Who We Are
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-safari-gold block">
                      Data Controller
                    </span>
                    <h3 className="text-lg font-black text-foreground font-montserrat">
                      Tanzania Wildlife Management Authority
                    </h3>
                    <div className="space-y-1.5 text-xs text-muted-foreground pt-2">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-foreground">Physical Address:</strong> TAFORI Building, Dar es Salaam
                          Road, Kingolwira Area, Morogoro, Tanzania
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Building2 className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-foreground">Postal Address:</strong> P.O. BOX 2658 Morogoro
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-safari-gold block">
                      Official Communications & DPO
                    </span>
                    <div className="space-y-2.5 text-xs text-muted-foreground pt-1">
                      <p className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">Telephone:</strong>{" "}
                          <a href="tel:+255232934204" className="hover:text-safari-gold transition-colors">
                            +255 (0) 23-2934204-11
                          </a>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">General Email:</strong>{" "}
                          <a href="mailto:cc@tawa.go.tz" className="hover:text-safari-gold transition-colors">
                            cc@tawa.go.tz
                          </a>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">DPO Email:</strong>{" "}
                          <a
                            href="mailto:dpo@tawa.go.tz"
                            className="text-safari-gold font-bold hover:underline"
                          >
                            dpo@tawa.go.tz
                          </a>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <p>
                    The Institution may engage authorised third-party service providers to process personal data on its
                    behalf. Where such processing takes place, the Institution will require appropriate contractual,
                    technical and organisational safeguards.
                  </p>
                  <p>
                    Under Tanzania's data protection framework, a data controller is responsible for determining the
                    purposes and means of processing personal data, while a data processor processes personal data on
                    behalf of the controller and under the controller's instructions.
                  </p>
                </div>
              </article>

              {/* Section 3 */}
              <article
                id="sec-3"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    03
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    3. Scope of This Privacy Policy
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  This Privacy Policy applies to personal data collected through:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                  {[
                    "The Institution's mobile application;",
                    "The Institution's websites and online portals;",
                    "Online tourism and conservation service applications;",
                    "Electronic booking and permit services;",
                    "Electronic billing and payment processes;",
                    "Customer enquiries and communications;",
                    "Digital visitor registration processes; and",
                    "Other digital services operated or authorised by the Institution.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                      <CheckCircle2 className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed pt-2">
                  This Policy applies to users including: domestic visitors, international visitors, tourists,
                  customers, applicants for permits, tour operators and their representatives, researchers and other
                  authorised users, and other members of the public accessing the Institution's digital services.
                </p>
              </article>

              {/* Section 4 */}
              <article
                id="sec-4"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    04
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    4. Personal Data We May Collect
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Depending on the service you request, the Institution may collect only the information necessary to
                  provide that service. This may include:
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* 4.1 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-safari-gold font-black text-xs uppercase tracking-wider font-montserrat">
                      <UserCheck className="w-4 h-4" />
                      <span>4.1 Identification & Personal Information</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li>• Full name;</li>
                      <li>• Age or age group;</li>
                      <li>• Nationality, where required for determining applicable service charges;</li>
                      <li>• Identification information where legally or operationally required; and</li>
                      <li>• Other information necessary to identify or distinguish a service applicant.</li>
                    </ul>
                  </div>

                  {/* 4.2 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-safari-gold font-black text-xs uppercase tracking-wider font-montserrat">
                      <Mail className="w-4 h-4" />
                      <span>4.2 Contact Information</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li>• Mobile telephone number;</li>
                      <li>• Email address;</li>
                      <li>• Postal or other contact information where required.</li>
                    </ul>
                  </div>

                  {/* 4.3 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-safari-gold font-black text-xs uppercase tracking-wider font-montserrat">
                      <CreditCard className="w-4 h-4" />
                      <span>4.3 Service & Transaction Information</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li>• Attraction or conservation area to be visited;</li>
                      <li>• Date of visit & number of visitors;</li>
                      <li>• Type of service requested & permit/booking details;</li>
                      <li>• Bill or invoice information & payment status;</li>
                      <li>• Control number or transaction reference & permit number; and</li>
                      <li>• Other information required to provide or administer the requested service.</li>
                    </ul>
                  </div>

                  {/* 4.4 */}
                  <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center gap-2 text-safari-gold font-black text-xs uppercase tracking-wider font-montserrat">
                      <Server className="w-4 h-4" />
                      <span>4.4 Technical Information</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li>• Device type, operating system & application version;</li>
                      <li>• IP address & device identifiers;</li>
                      <li>• Date and time of access & system logs;</li>
                      <li>• Network information; and</li>
                      <li>• Application performance and security analytics.</li>
                    </ul>
                    <p className="text-[11px] text-muted-foreground/75 italic pt-1">
                      Used primarily for security, troubleshooting, system administration and service improvement.
                    </p>
                  </div>
                </div>
              </article>

              {/* Section 5 */}
              <article
                id="sec-5"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    05
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    5. Why We Collect Your Personal Data
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution collects and processes personal data for specific and legitimate purposes, including:
                </p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                  {[
                    "To provide conservation and tourism services requested by users;",
                    "To register visitors and customers;",
                    "To process bookings and applications;",
                    "To determine applicable fees and charges;",
                    "To generate bills, invoices and payment references;",
                    "To issue permits, tickets, entry documents or other authorisations;",
                    "To verify transactions and service eligibility;",
                    "To communicate with users concerning their applications or services;",
                    "To provide customer support;",
                    "To maintain accurate institutional records;",
                    "To administer and improve digital services;",
                    "To prevent fraud, misuse and unauthorised access;",
                    "To maintain the security and integrity of our systems;",
                    "To fulfil statutory, regulatory and public-service obligations;",
                    "To prepare official statistical and management reports;",
                    "To support conservation and tourism planning where legally permitted; and",
                    "To comply with lawful requests from competent Government authorities.",
                  ].map((why, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.01]">
                      <span className="text-safari-gold font-bold">✔</span>
                      <span>{why}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 font-medium pt-2 border-t border-white/5">
                  The Institution will not collect personal data for purposes that are incompatible with the purpose for
                  which the data was originally collected unless permitted or required by applicable law.
                </p>
              </article>

              {/* Section 6 */}
              <article
                id="sec-6"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    06
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    6. Legal Basis for Processing Personal Data
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Depending on the circumstances, personal data may be processed on one or more lawful grounds recognised
                  under applicable Tanzanian law. These may include:
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  {[
                    "Performance of a statutory or public function;",
                    "Compliance with a legal or regulatory obligation;",
                    "Provision of a service requested by the user;",
                    "Performance of an agreement or transaction;",
                    "Consent, where consent is legally required;",
                    "Protection of the rights, safety or security of individuals; and",
                    "Other lawful grounds provided under applicable legislation.",
                  ].map((basis, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5 font-medium">
                      <Scale className="w-4 h-4 text-safari-gold shrink-0" />
                      <span>{basis}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2">
                  Because the Institution is a Government institution, certain processing activities may be necessary
                  for the performance of statutory functions and public services and therefore may not depend solely on
                  user consent.
                </p>
              </article>

              {/* Section 7 */}
              <article
                id="sec-7"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    07
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    7. Information Required to Provide Our Services
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Some personal information is necessary for the Institution to provide particular services. For example,
                  where a visitor requests an electronic permit or entry authorisation, information such as the visitor's
                  name, age group, contact details and visit information may be required.
                </p>

                {/* Visual Workflow Diagram */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-black via-card to-black border border-safari-gold/20 space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-safari-gold block">
                    Institutional Processing Cycle
                  </span>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold text-foreground">
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">User Information</span>
                    <ArrowRight className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Service Request</span>
                    <ArrowRight className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Fee Calculation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Bill Generation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                    <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Payment Verification</span>
                    <ArrowRight className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                    <span className="px-3 py-1.5 rounded-lg bg-safari-gold text-black">Permit / Entry Document</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <p>
                    Where information required for a particular statutory or operational service is not provided, the
                    Institution may be unable to process the requested service.
                  </p>
                  <p>
                    Where information is optional, the App will indicate that it is optional where reasonably
                    practicable.
                  </p>
                </div>
              </article>

              {/* Section 8 */}
              <article
                id="sec-8"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    08
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    8. Billing, Payment and Permit Processing
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  When a user requests a service that attracts a fee, the personal information provided may be used to:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90">
                  {[
                    "Determine the applicable tariff;",
                    "Calculate the amount payable;",
                    "Generate a Government bill or control number;",
                    "Associate the payment with the requested service;",
                    "Verify payment status;",
                    "Generate a permit, ticket or entry authorisation; and",
                    "Maintain the official transaction record.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                      <span className="text-safari-gold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2">
                  Payment processing may involve authorised Government payment platforms, financial institutions,
                  payment service providers or other authorised service providers. The Institution will not use payment
                  information for purposes unrelated to the authorised transaction except where permitted or required by
                  law.
                </p>
              </article>

              {/* Section 9 */}
              <article
                id="sec-9"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    09
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    9. Data Minimisation
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution will seek to collect only personal data that is adequate, relevant and reasonably
                  necessary for the particular service or statutory purpose.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  For example, where an age group is sufficient to determine an applicable tourism tariff, the Institution
                  will seek to avoid collecting a full date of birth unless there is a legitimate operational, legal or
                  service requirement for doing so.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Similarly, the Institution will not require a user to provide information that is unrelated to the
                  service being requested.
                </p>
              </article>

              {/* Section 10 */}
              <article
                id="sec-10"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    10
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    10. How We Collect Personal Data
                  </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <h3 className="text-sm font-bold text-safari-gold font-montserrat uppercase">Directly from you</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      When you register on the App, submit a booking, apply for a permit, request a tourism service, enter
                      visitor information, contact support, or complete an online form.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <h3 className="text-sm font-bold text-safari-gold font-montserrat uppercase">Automatically</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Technical information collected automatically when accessing our digital platforms, primarily for
                      security, system administration and performance monitoring.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <h3 className="text-sm font-bold text-safari-gold font-montserrat uppercase">Authorised sources</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Where permitted by law, from Government institutions, authorised payment platforms, tourism
                      stakeholders, service providers, or regulatory authorities.
                    </p>
                  </div>
                </div>
              </article>

              {/* Section 11 */}
              <article
                id="sec-11"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    11
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    11. Sharing of Personal Data
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution may disclose or share personal data where such disclosure is lawful, necessary and
                  proportionate. This may include sharing information with:
                </p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90">
                  {[
                    "Authorised Government institutions;",
                    "Government payment and revenue systems;",
                    "Authorised service providers and technology partners;",
                    "Payment service providers;",
                    "Financial institutions involved in authorised transactions;",
                    "Auditors and authorised oversight bodies;",
                    "Law enforcement agencies where legally required;",
                    "Courts or other competent authorities; and",
                    "Other parties where disclosure is authorised or required by law.",
                  ].map((party, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                      <Share2 className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                      <span>{party}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>The Institution will NEVER sell users' personal data.</span>
                </div>
              </article>

              {/* Section 12 */}
              <article
                id="sec-12"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    12
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    12. Government Systems and Integrations
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The App may integrate with or exchange information with authorised Government or institutional systems
                  for purposes such as: revenue collection, payment verification, permit processing, visitor
                  management, service delivery, reporting, audit, compliance, and other legitimate Government functions.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Such integrations will be implemented subject to applicable laws, information security requirements,
                  data-sharing arrangements and institutional controls.
                </p>
              </article>

              {/* Section 13 */}
              <article
                id="sec-13"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    13
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    13. Data Retention
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution will retain personal data only for as long as necessary to fulfil the purpose for which
                  it was collected or as required by: applicable legislation, Government records-management requirements,
                  financial and audit requirements, conservation and tourism regulations, institutional
                  records-retention schedules, or other lawful obligations.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Different categories of information may therefore be retained for different periods. For example,
                  transaction, billing and permit records may need to be retained for longer periods than temporary
                  application or technical information because they form part of official Government records.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  When personal data is no longer required, it will be securely deleted, destroyed, anonymised or
                  otherwise disposed of in accordance with applicable requirements.
                </p>
              </article>

              {/* Section 14 */}
              <article
                id="sec-14"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    14
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    14. Security of Personal Data
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution implements appropriate technical and organisational measures designed to protect
                  personal data against unauthorised access, disclosure, loss, destruction, alteration, misuse, and
                  unauthorised processing.
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-xs">
                  {[
                    "User authentication & access controls",
                    "Role-based access protocols",
                    "Encryption where appropriate",
                    "Secure database architecture",
                    "Network security & firewalls",
                    "System monitoring & logging",
                    "Regular backup & recovery",
                    "Staff confidentiality obligations",
                    "Incident-response procedures",
                  ].map((sec, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 font-medium">
                      <Lock className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                      <span>{sec}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-2">
                  Access to personal data will be limited to authorised persons who require access for legitimate
                  institutional duties.
                </p>
              </article>

              {/* Section 15 */}
              <article
                id="sec-15"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    15
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    15. Data Accuracy
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution seeks to maintain accurate and up-to-date personal data. Users are encouraged to provide
                  accurate information and to notify the Institution where information used in providing a service is
                  incorrect.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where appropriate, users may request correction or updating of their personal information.
                </p>
              </article>

              {/* Section 16 */}
              <article
                id="sec-16"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    16
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    16. Your Rights as a Data Subject
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Subject to applicable law and any lawful limitations, individuals have rights concerning their personal
                  data under the Tanzanian data protection framework:
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { title: "Right to be Informed", desc: "Know how your personal data is collected and processed." },
                    { title: "Right of Access", desc: "Access the personal data held about you by the Institution." },
                    { title: "Right to Rectification", desc: "Request correction of inaccurate or incomplete data." },
                    { title: "Right to Erasure", desc: "Request deletion where legally permitted under statutory rules." },
                    { title: "Right to Restriction", desc: "Request restriction of processing in applicable scenarios." },
                    { title: "Right to Object", desc: "Object to certain types of processing on legitimate grounds." },
                    { title: "Data Portability", desc: "Request data in a structured, commonly used format where applicable." },
                    { title: "Withdraw Consent", desc: "Withdraw consent at any time where processing relies on consent." },
                    { title: "Automated Decision Concerns", desc: "Raise concerns regarding automated decision-making." },
                    { title: "Right to Lodge a Complaint", desc: "Lodge a complaint with TAWA DPO or the PDPC." },
                  ].map((r, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                      <h4 className="text-xs font-bold text-safari-gold font-montserrat uppercase">{r.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-safari-gold/10 border border-safari-gold/20 text-xs sm:text-sm text-foreground/90 space-y-1">
                  <p className="font-semibold text-safari-gold">Legal & Regulatory Limitations Notice:</p>
                  <p className="text-muted-foreground">
                    These rights are subject to legal and regulatory limitations. For example, a request to delete
                    information may not be granted where the Institution is legally required to retain the information as
                    part of an official Government record or for another lawful purpose.
                  </p>
                  <p className="text-muted-foreground pt-1">
                    The <strong>Personal Data Protection Commission (PDPC)</strong> currently identifies these rights
                    among the rights available to data subjects under Tanzania's data protection framework.
                  </p>
                </div>
              </article>

              {/* Section 17 */}
              <article
                id="sec-17"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    17
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    17. How to Exercise Your Rights
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  A user wishing to exercise a data protection right may contact the Institution's Data Protection Officer
                  using the contact details provided in this Privacy Policy:
                </p>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-foreground/90 font-medium space-y-1">
                  <p>• Identify the applicant;</p>
                  <p>• Understand the specific request;</p>
                  <p>• Locate the relevant personal data; and</p>
                  <p>• Respond appropriately within regulatory timeframes.</p>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  The Institution may take reasonable steps to verify the identity of the person making a request before
                  releasing or modifying personal information.
                </p>
              </article>

              {/* Section 18 */}
              <article
                id="sec-18"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    18
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    18. Children and Minors
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Certain tourism and conservation services may be accessed by families and persons below the age of 18.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where services involve children or minors, the Institution will process their personal data in accordance
                  with applicable legal requirements and appropriate safeguards.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where parental or guardian involvement or authorisation is required by law or by the particular
                  service, the Institution may require information or confirmation from the parent or lawful guardian.
                  The App should not request unnecessary personal information about children.
                </p>
              </article>

              {/* Section 19 */}
              <article
                id="sec-19"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    19
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    19. Cookies and Similar Technologies
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where the App or associated websites use cookies, analytics tools, device identifiers or similar
                  technologies, such technologies may be used for purposes such as: authentication, security, session
                  management, application functionality, performance monitoring, and improving digital services.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where required, additional information concerning cookies and similar technologies will be provided
                  through a separate Cookie Policy or appropriate notice.
                </p>
              </article>

              {/* Section 20 */}
              <article
                id="sec-20"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    20
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    20. Location Information
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Some conservation and tourism services may involve location-related functionality. Where location
                  information is required, the Institution will provide appropriate notice and will process such
                  information only for legitimate and authorised purposes.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where location information is not necessary for a particular service, the App should not require
                  continuous access to the user's location.
                </p>
              </article>

              {/* Section 21 */}
              <article
                id="sec-21"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    21
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    21. Marketing and Communications
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution may use contact information to communicate with users regarding: requested services,
                  bookings and permits, payment or billing matters, service interruptions, important operational
                  information, customer support, and other official communications.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where promotional or marketing communications are undertaken, the Institution will comply with
                  applicable legal requirements concerning such communications.
                </p>
              </article>

              {/* Section 22 */}
              <article
                id="sec-22"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    22
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    22. Cross-Border Data Transfers
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Personal data may only be transferred outside Tanzania where permitted by applicable law and subject
                  to appropriate safeguards and requirements.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where a service provider, cloud platform or other technology arrangement involves processing personal
                  data outside Tanzania, the Institution will assess and manage the arrangement in accordance with
                  applicable data protection requirements.
                </p>
              </article>

              {/* Section 23 */}
              <article
                id="sec-23"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    23
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    23. Third-Party Services and Links
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The App may contain links to or integrate with third-party services. These services may have their own
                  privacy policies and terms of use.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution is responsible for personal data processing under its control but may not be responsible
                  for the privacy practices of independent third-party services operating outside the Institution's control.
                  Users should review the privacy information provided by third-party services before submitting personal
                  information to them.
                </p>
              </article>

              {/* Section 24 */}
              <article
                id="sec-24"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    24
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    24. Data Breaches and Security Incidents
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution maintains procedures for identifying, assessing, managing and responding to personal data
                  breaches and other security incidents.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where required by applicable law, the Institution will notify the relevant regulatory authority and/or
                  affected data subjects within the applicable requirements.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Users who believe that their personal information may have been compromised should promptly contact the
                  Institution at <a href="mailto:dpo@tawa.go.tz" className="text-safari-gold underline">dpo@tawa.go.tz</a>.
                </p>
              </article>

              {/* Section 25 */}
              <article
                id="sec-25"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    25
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    25. Automated Processing
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution may use automated systems to perform administrative functions such as: calculating
                  applicable charges, generating bills, checking payment status, generating permits or tickets, processing
                  service applications, and producing operational reports.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where applicable, users will be provided with information concerning significant automated
                  decision-making and the rights available to them under applicable law.
                </p>
              </article>

              {/* Section 26 */}
              <article
                id="sec-26"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    26
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    26. Statistical and Reporting Use
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution may use personal data to produce official statistics, management reports, tourism
                  reports, conservation reports, financial reports and other institutional reports.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Where practical and appropriate, statistical reporting will use aggregated, anonymised or
                  de-identified information so that individual users are not unnecessarily identifiable. Personal data will
                  not be used for unrelated statistical purposes merely because it has already been collected.
                </p>
              </article>

              {/* Section 27 */}
              <article
                id="sec-27"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    27
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    27. Confidentiality
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution treats personal data as confidential information and requires personnel and authorised
                  service providers who have access to personal data to observe applicable confidentiality and data
                  protection obligations.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Unauthorised access, use or disclosure of personal data may result in administrative, contractual or
                  legal action as applicable.
                </p>
              </article>

              {/* Section 28 */}
              <article
                id="sec-28"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    28
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    28. Complaints
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  If you believe that your personal data has been handled in a manner inconsistent with this Privacy
                  Policy or applicable data protection law, you may first contact the Institution through its Data
                  Protection Officer.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution will receive, assess and respond to complaints in accordance with applicable procedures.
                </p>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-safari-gold font-black text-xs uppercase tracking-wider font-montserrat">
                    <Scale className="w-4 h-4" />
                    <span>Personal Data Protection Commission (PDPC)</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Where a data subject remains dissatisfied or where applicable law provides for direct regulatory
                    recourse, a complaint may also be submitted to the <strong>Personal Data Protection Commission (PDPC)</strong>.
                    The PDPC identifies complaint handling as part of its regulatory functions and provides mechanisms for
                    individuals to raise concerns regarding personal data protection.
                  </p>
                </div>
              </article>

              {/* Section 29 */}
              <article
                id="sec-29"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    29
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    29. Changes to This Privacy Policy
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  The Institution may periodically review and update this Privacy Policy to reflect: changes in
                  legislation, changes in Government policies, changes in digital services, changes in application
                  functionality, changes in data-processing arrangements, changes in security practices, or other
                  operational or regulatory requirements.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  When significant changes are made, the Institution will provide an appropriate notice through the App,
                  website or other suitable communication channel. The effective date and version of the Privacy Policy
                  will be updated accordingly.
                </p>
              </article>

              {/* Section 30 */}
              <article
                id="sec-30"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    30
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    30. Governing Law
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  This Privacy Policy shall be interpreted and implemented in accordance with the laws of the{" "}
                  <strong className="text-foreground">United Republic of Tanzania</strong>.
                </p>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Nothing in this Privacy Policy limits or excludes any rights, duties or obligations provided under
                  applicable legislation.
                </p>
              </article>

              {/* Section 31 */}
              <article
                id="sec-31"
                className="scroll-mt-32 bg-card rounded-3xl border border-safari-gold/40 p-6 sm:p-8 md:p-10 shadow-xl space-y-6 bg-gradient-to-br from-card via-card to-safari-gold/5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold text-black font-black text-sm flex items-center justify-center font-mono">
                    31
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    31. Contact Information
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  For questions, requests or concerns relating to personal data and privacy, please contact:
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-safari-gold block">
                        Designated Authority
                      </span>
                      <p className="font-bold text-foreground text-base">Data Protection Officer</p>
                      <p className="text-muted-foreground text-xs">Tanzania Wildlife Management Authority</p>
                    </div>

                    <div className="space-y-2 pt-2 text-muted-foreground">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-foreground">Physical Address:</strong> TAFORI Building, Dar es Salaam
                          Road, Kingolwira Area, Morogoro, Tanzania
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Building2 className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-foreground">Postal Address:</strong> P.O. Box 2658 Morogoro
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm sm:border-l sm:border-white/10 sm:pl-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-safari-gold block">
                        Channels of Communication
                      </span>
                    </div>

                    <div className="space-y-2.5 text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">Telephone:</strong>{" "}
                          <a href="tel:+255232934204" className="hover:text-safari-gold transition-colors font-medium">
                            +255 (0) 23-2934204-11
                          </a>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">DPO Email:</strong>{" "}
                          <a href="mailto:dpo@tawa.go.tz" className="text-safari-gold font-bold hover:underline">
                            dpo@tawa.go.tz
                          </a>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-safari-gold shrink-0" />
                        <span>
                          <strong className="text-foreground">Official Website:</strong>{" "}
                          <a
                            href="https://tawa.go.tz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-foreground hover:text-safari-gold transition-colors font-medium underline underline-offset-2"
                          >
                            https://tawa.go.tz
                          </a>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Section 32 */}
              <article
                id="sec-32"
                className="scroll-mt-32 bg-card rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-lg space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-safari-gold/15 text-safari-gold font-black text-sm flex items-center justify-center font-mono">
                    32
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">
                    32. User Acknowledgement
                  </h2>
                </div>
                <div className="space-y-3.5 text-muted-foreground text-sm sm:text-base leading-relaxed">
                  <p>
                    By using the Institution's digital services, you acknowledge that you have had an opportunity to
                    read this Privacy Policy and understand how your personal data may be collected and processed for
                    the purposes described herein.
                  </p>
                  <p>
                    Where processing requires consent under applicable law, the Institution will obtain consent through
                    an appropriate mechanism.
                  </p>
                  <p className="text-foreground font-semibold">
                    Your use of a service does not constitute consent where another lawful basis is applicable or where
                    consent is not legally required.
                  </p>
                </div>

                {/* Back to Top & Close Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="text-xs font-bold uppercase tracking-wider text-safari-gold hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    ↑ Back to Top of Policy
                  </button>
                  <Link
                    to="/"
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-foreground border border-white/10 transition-colors"
                  >
                    Return to Home
                  </Link>
                </div>
              </article>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
