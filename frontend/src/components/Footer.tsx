import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
import { api, getFileUrl } from "../api";

const Footer = () => {
  const [footerData, setFooterData] = useState<any>(null);

  useEffect(() => {
    api.getAboutPage().then(res => {
      if (res.data?.footer) setFooterData(res.data.footer);
    });
  }, []);

  const quickLinks = [
    { label: "About TAWA", href: "/about" },
    { label: "Destinations", href: "/destinations" },
    { label: "News & Events", href: "/news" },
    { label: "Gallery", href: "/gallery" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Contact Us", href: "/#contact" },
  ];

  const reserves = [
    "Selous Game Reserve",
    "Ikorongo & Grumeti",
    "Maswa Game Reserve",
    "Moyowosi Reserve",
    "Pande Game Reserve",
    "Lukwati & Piti",
  ];

  return (
    <footer id="contact" className="bg-gradient-to-br from-[#1e3a12] to-[#0a1f08] border-t border-white/10 relative overflow-hidden">
      {/* Faint Background Image Layer */}
      <div className="absolute inset-0 z-0 opacity-[0.15]">
        <img
          src={footerData?.footer_image_path ? getFileUrl(footerData.footer_image_path) : "/images/destinations/general/conservation-min.jpeg"}
          alt="Conservation Background"
          className="w-full h-full object-cover mix-blend-overlay scale-110"
          onError={(e) => { (e.target as HTMLImageElement).src = "/images/destinations/general/conservation-min.jpeg"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f08] via-transparent to-transparent opacity-90" />
      </div>

      {/* Subtle organic texture or glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#B8860B]/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="font-inter">
            <div className="flex items-center gap-4 mb-6 group">
              <div className="w-12 h-12 rounded-xl bg-green-700 flex items-center justify-center shadow-[0_0_25px_rgba(22,101,52,0.4)] transform hover:scale-110 transition-all duration-300 border border-[#EAB308]/30">
                <span className="text-white font-display font-black text-2xl">T</span>
              </div>
              <div>
                <p className="font-display font-black text-white text-2xl tracking-tighter drop-shadow-md">TAWA</p>
                <p className="text-[10px] text-[#EAB308] font-black uppercase tracking-widest leading-none mt-1 font-space">Wildlife Authority</p>
              </div>
            </div>
            <p className="text-white text-[15px] leading-relaxed mb-8 font-medium italic border-l-2 border-[#EAB308]/50 pl-4 font-inter">
              {footerData?.footer_text || "Conserving wildlife for the benefit of present and future generations."}
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, href: footerData?.facebook || "https://www.facebook.com/tawa.tanzania", color: "bg-[#1877F2]", hover: "hover:shadow-[#1877F2]/40" },
                { Icon: Twitter, href: footerData?.twitter || "https://twitter.com/tawa_tanzania", color: "bg-[#1DA1F2]", hover: "hover:shadow-[#1DA1F2]/40" },
                { Icon: Instagram, href: footerData?.instagram || "https://www.instagram.com/tawa_tanzania", color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]", hover: "hover:shadow-[#ee2a7b]/40" },
                { Icon: Youtube, href: footerData?.youtube || "https://www.youtube.com/@tawatanzania3492", color: "bg-[#FF0000]", hover: "hover:shadow-[#FF0000]/40" }
              ].map(({ Icon, href, color, hover }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 rounded-lg ${color} flex items-center justify-center text-white transition-all transform hover:scale-110 shadow-lg ${hover} border border-white/10`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="font-inter">
            <h4 className="text-[#EAB308] font-space font-black text-lg mb-8 tracking-tighter uppercase flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#EAB308]/40" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {(footerData?.quick_links && footerData.quick_links.length > 0) ? (
                [
                  ...footerData.quick_links.map((link: any, idx: number) => (
                    <li key={idx}>
                      <a href={link.url} className="text-white hover:text-[#EAB308] hover:translate-x-2 transition-all flex items-center gap-3 font-semibold group">
                        <ChevronRight className="w-3 h-3 text-[#EAB308] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                        {link.label}
                      </a>
                    </li>
                  )),
                  // Always include Privacy Policy regardless of API data
                  <li key="privacy-policy">
                    <Link to="/privacy-policy" className="text-white hover:text-[#EAB308] hover:translate-x-2 transition-all flex items-center gap-3 font-semibold group">
                      <ChevronRight className="w-3 h-3 text-[#EAB308] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                      Privacy Policy
                    </Link>
                  </li>,
                ]
              ) : (
                quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.href} className="text-white hover:text-[#EAB308] hover:translate-x-2 transition-all flex items-center gap-3 font-semibold group">
                      <ChevronRight className="w-3 h-3 text-[#EAB308] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                      {item.label}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Top Reserves */}
          <div className="font-inter">
            <h4 className="text-[#EAB308] font-space font-black text-lg mb-8 tracking-tighter uppercase flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#EAB308]/40" />
              Top Reserves
            </h4>
            <ul className="space-y-4">
              {(footerData?.top_reserves && footerData.top_reserves.length > 0) ? (
                footerData.top_reserves.map((reserve: any, idx: number) => (
                  <li key={idx}>
                    <a href={reserve.url} className="text-white hover:text-[#EAB308] hover:translate-x-2 transition-all flex items-center gap-3 font-semibold group">
                      <ChevronRight className="w-3 h-3 text-[#EAB308] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                      {reserve.label}
                    </a>
                  </li>
                ))
              ) : (
                ['Selous Game Reserve', 'Maswa Game Reserve', 'Pande Game Reserve', 'Liparamba Game Reserve', 'Kijereshi Game Reserve'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white hover:text-[#EAB308] hover:translate-x-2 transition-all flex items-center gap-3 font-semibold group">
                      <ChevronRight className="w-3 h-3 text-[#EAB308] group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
                      {item}
                    </a>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="font-inter">
            <h4 className="text-[#EAB308] font-space font-black text-lg mb-8 tracking-tighter uppercase flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#EAB308]/40" />
              Contact Us
            </h4>
            <div className="space-y-6 text-[15px] text-white font-semibold">
              <div className="flex gap-4 group/item">
                <MapPin className="w-6 h-6 text-[#EAB308] shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform duration-300" />
                <p className="leading-relaxed drop-shadow-sm">{footerData?.address || "TAWA Headquarters, TAFORI Building Kingolwira Area, Morogoro, Tanzania"}</p>
              </div>
              <div className="flex gap-4 group/item">
                <Phone className="w-6 h-6 text-[#EAB308] shrink-0 group-hover/item:scale-110 transition-transform duration-300" />
                <p className="drop-shadow-sm font-black tracking-tight">{footerData?.phone || "+255 23 293 4204"}</p>
              </div>
              <div className="flex gap-4 group/item">
                <Mail className="w-6 h-6 text-[#EAB308] shrink-0 group-hover/item:scale-110 transition-transform duration-300" />
                <p className="drop-shadow-sm decoration-[#EAB308]/40 underline-offset-4 hover:underline cursor-pointer transition-all font-black tracking-tight">{footerData?.email || "cc@tawa.go.tz"}</p>
              </div>
              <div className="mt-8 rounded-2xl overflow-hidden border border-[#B8860B]/20 h-40 w-full shadow-2xl group/map">
                <iframe
                  title="TAWA Headquarters Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) contrast(1.5) invert(1) opacity(0.8) sepia(1) hue-rotate(-15deg) brightness(1.2)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=Tanzania%20Wildlife%20Management%20Authority%20TAWA%20Morogoro&t=&z=13&ie=UTF8&iwloc=&output=embed"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 bg-[#051104]/80 font-inter relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row justify-between items-center gap-8 text-[13px] text-gray-100 font-bold uppercase tracking-widest">
          <p className="drop-shadow-md tracking-normal lowercase first-letter:uppercase italic font-medium">© {new Date().getFullYear()} Tanzania Wildlife Management Authority. All rights reserved.</p>
          <div className="flex gap-10 relative z-10 pointer-events-auto">
            <Link
              to="/privacy-policy"
              className="hover:text-[#EAB308] transition-all cursor-pointer underline-offset-4 hover:underline relative z-10"
              style={{ pointerEvents: 'auto' }}
            >
              Privacy Policy
            </Link>
            <a href="#" className="hover:text-[#EAB308] transition-all">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
